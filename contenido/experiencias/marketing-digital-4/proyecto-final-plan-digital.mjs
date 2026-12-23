/**
 * Unidad 4, clase 3. Proyecto final: plan digital para un programa de
 * educación en salud.
 *
 * Fuentes leídas en esta tarea: Resolución 1896 de 2023, artículos 3, 19, 20,
 * 21 y 22; Decreto 334 de 2022, artículo 13; Pang y otros, 2023, rediseño
 * participativo del sitio Stem Cells Australia, con su figura 4; Belete y
 * otros, 2023, metaanálisis de recordatorios por mensaje de texto en diabetes
 * tipo 2, con su figura 4; Cheung y otros, 2023, ensayo SupportMe con 902
 * pacientes; Chan y otros, 2020, escalera de métricas; Seifi y Seyfi, 2026,
 * referencias inventadas; Ley 1581 de 2012, artículos 4, 5, 8, 9 y 12.
 *
 * Muñoz, el laboratorio, la IPS y el plan son ficticios.
 */
import { PANG, RES1896, LEY1581, DEC334, BELETE, CHEUNG, SEIFI, CHAN } from './fuentes.mjs';

export default {
  titulo: 'Proyecto final: plan digital para un programa de educación en salud',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la última clase de la unidad 4 del Curso de Marketing Digital Farmacéutico. Es el proyecto final del curso. Vas a reunir lo aprendido en un plan digital completo para una campaña educativa: objetivo, canales, contenidos, métricas, datos personales y norma sanitaria. Lo vas a construir con un caso y a revisarlo como lo haría un comité.',
  },
  objetivo: 'Al terminar vas a poder presentar un plan digital completo, con revisión de datos personales y de norma sanitaria.',
  gancho: {
    titulo: 'Un borrador con prisa',
    texto: 'Muñoz trabaja en un laboratorio que fabrica metformina. Con una IPS de Leticia, quiere lanzar una campaña educativa en diabetes tipo 2. El primer borrador trae un sitio con el logo del producto, mensajes diarios por WhatsApp a una lista comprada y un concurso con premios. El comité lo devolvió en una hora.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/flujo-de-navegacion-de-un-sitio-redisenado-con-usuarios.webp', ancho: 800, alto: 411,
      credito: { fuente: 'Pang PCI, Munsie M, Chang S, et al. J Med Internet Res. 2023;25:e44733, figura 4', url: 'https://doi.org/10.2196/44733', licencia: 'CC BY 4.0' },
      alt: 'Dos diagramas de flujo en inglés que muestran a qué secciones pasan los usuarios desde la página de inicio, antes y después de rediseñar un sitio de salud con sus usuarios.',
      pie: 'A la izquierda, el sitio original; a la derecha, el rediseñado. Desde home, la página de inicio, la gente pasa a cada sección. Tras el rediseño, conditions, las páginas sobre enfermedades, subió del 14,6 % al 29,5 % de los recorridos. Clinical trials son ensayos clínicos [1].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/recordatorios-por-mensaje-de-texto-y-adherencia.webp', ancho: 777, alto: 562,
      credito: { fuente: 'Belete AM, Gemeda BN, Akalu TY, et al. BMC Endocr Disord. 2023;23:18, figura 4', url: 'https://doi.org/10.1186/s12902-023-01268-8', licencia: 'CC BY 4.0' },
      alt: 'Diagrama de bosque en inglés con el efecto de los recordatorios por mensaje de texto sobre la adherencia en nueve ensayos con pacientes con diabetes tipo 2.',
      pie: 'Cada línea es un ensayo; el rombo, el resultado combinado. SMD es la diferencia de medias estandarizada: 0,36 a favor de los mensajes. Weight es el peso de cada estudio. I-squared del 68 % indica que los ensayos variaron bastante entre sí [5].',
    },
  ],
  activacion: [
    { pregunta: 'Si los pacientes dicen que los mensajes de un programa son útiles y fáciles de entender, ¿crees que su presión arterial mejorará?', respuesta: 'No necesariamente. En un ensayo con 902 pacientes, el 86,6 % dijo que los mensajes eran útiles, pero la presión no cambió frente al grupo control.' },
  ],
  objetivos: [
    'Ubicar una campaña educativa dentro de la información no publicitaria y sus reglas.',
    'Elegir canales y contenidos con base en la evidencia y en las necesidades de los usuarios.',
    'Revisar un plan digital frente a la protección de datos personales.',
    'Integrar objetivo, métricas y verificación en un plan digital completo.',
  ],
  conceptos: [
    { icono: 'FileText', termino: 'Información no publicitaria', definicion: 'Información técnica y científica del medicamento aprobada por la autoridad sanitaria y consignada en el registro sanitario [2].' },
    { icono: 'BookOpen', termino: 'Campaña educativa', definicion: 'Tipo de información no publicitaria dirigida a pacientes, cuidadores y talento humano en salud, en el marco de la educación sanitaria [2].' },
    { icono: 'Users', termino: 'Diseño participativo', definicion: 'Diseñar un sitio a partir de las necesidades que expresan sus propios usuarios en grupos focales y entrevistas [1].' },
    { icono: 'ClipboardCheck', termino: 'Deber de informar', definicion: 'Obligación de explicar al titular, al pedir su autorización, la finalidad del tratamiento y sus derechos [3].' },
  ],
  mapa: {
    centro: 'Plan digital de educación en salud',
    ramas: [
      { titulo: 'Marco sanitario', icono: 'Landmark', nodos: ['Información no publicitaria', 'Sitio com.co notificado', 'Sin mensajes promocionales'] },
      { titulo: 'Canales', icono: 'Route', nodos: ['Diseño participativo', 'Mensajes de texto', 'Canal de doble vía'] },
      { titulo: 'Datos personales', icono: 'ShieldCheck', nodos: ['Autorización previa', 'Deber de informar', 'Datos sensibles'] },
      { titulo: 'Medición', icono: 'Gauge', nodos: ['Objetivo de conducta', 'Escalera de métricas', 'Verificación humana'] },
    ],
  },
  secciones: [
    {
      titulo: 'Qué es una campaña educativa y qué no',
      parrafos: [
        'La Resolución 1896 define la información no publicitaria como la información técnica y científica del medicamento aprobada en su registro sanitario [2]. Una campaña educativa para pacientes, cuidadores y talento humano en salud es uno de sus tipos [2]. El otro son los programas de apoyo a pacientes, que realizan los prestadores de salud con acompañamiento del titular del registro [2]. La alianza entre el laboratorio y la IPS cabe en ese marco.',
        'Sus finalidades posibles están escritas: fomentar el uso racional, mejorar la adherencia, dar información veraz y soportada en la evidencia, y orientar sobre almacenamiento, administración y disposición final [2]. Y hay un límite tajante: bajo ninguna premisa puede incluir mensajes promocionales o publicitarios [2].',
        'El canal también tiene reglas. El titular puede dar esta información en sitios web oficiales con dominio com.co o en otros medios digitales que use de forma oficial [2]. Debe informar antes al Invima el sitio por el que la difundirá [2]. La información puede ser impresa o digital, pero debe ajustarse a las necesidades de información de quien la recibe [2].',
        'El Decreto 334 agrega el contenido mínimo. La información debe precisar la importancia de la prescripción, el seguimiento médico, la adherencia y el uso seguro [4]. Y no puede convertirse en un medio para comercializar o inducir la compra [4].',
        'Con eso, el borrador de Muñoz cae por tres lados. El logo del producto y el concurso con premios son elementos promocionales. Y un sitio sin notificar al Invima no cumple la regla del canal.',
      ],
    },
    {
      titulo: 'Diseñar con quienes lo van a usar',
      parrafos: [
        'En Australia, un equipo rediseñó un sitio sobre células madre para dar información confiable y contrarrestar la desinformación [1]. Empezó escuchando a 12 usuarios en un grupo focal y en entrevistas individuales [1]. Ese paso responde a lo que pide la norma colombiana: ajustarse a las necesidades del destinatario [2].',
        'Las opiniones se agruparon en tres temas: qué información necesitaban y cuál no, dónde y cómo buscarla, y sus preferencias [1]. El equipo convirtió esos temas en requisitos del nuevo sitio [1].',
        'Luego comparó 90 días de analítica de cada versión [1]. Los usuarios diarios bajaron un 61,2 %, pero el rebote diario cayó un 97,2 % [1]. Las páginas leídas por sesión subieron un 110,8 % y la duración de la sesión, un 22,9 % [1]. La navegación se movió hacia las páginas sobre enfermedades [1]. Y el sitio nuevo llegó a usuarios de otros continentes [1].',
        'Menos visitantes, pero mejor usados. Para una campaña educativa, ese cambio vale más que el tráfico. Muñoz no tiene que adivinar qué preguntan los pacientes de Leticia: puede reunirse con ellos antes de escribir una sola página.',
      ],
    },
    {
      titulo: 'Mensajes de texto: lo que dice la evidencia',
      parrafos: [
        'Un metaanálisis reunió 9 ensayos con 1121 pacientes con diabetes tipo 2 [5]. Comparó recordatorios por mensaje de texto con la atención usual [5]. Los ensayos venían de países como Estados Unidos, Egipto, Francia y Sudáfrica [5]. Sus mensajes iban desde recordatorios de la toma hasta motivación y consejos de estilo de vida [5].',
        'Los mensajes mejoraron la adherencia a los medicamentos, con una diferencia de medias estandarizada de 0,36 [5]. La certeza de la evidencia fue moderada, y los ensayos variaron bastante entre sí [5].',
        'Los autores concluyen que los mensajes pueden mejorar la adherencia cuando se suman a la atención usual [5]. La palabra clave es sumar: el mensaje acompaña al médico y al farmacéutico, no los reemplaza. Eso coincide con lo que exige la norma: promover la consulta al profesional de la salud [2].',
      ],
    },
    {
      titulo: 'Cuando el canal gusta y el resultado no cambia',
      parrafos: [
        'El ensayo SupportMe asignó al azar a 902 pacientes con diabetes tipo 2, enfermedad coronaria o ambas [6]. Un grupo recibió cuatro mensajes semipersonalizados por semana durante seis meses, además de su atención usual [6]. Un sistema automático ajustaba el contenido a las características de cada paciente y enviaba los mensajes a horas y en orden aleatorios [6]. El grupo control solo recibió mensajes administrativos [6].',
        'El desenlace principal se midió en el 89,5 % de los participantes [6]. A los seis meses, la presión sistólica no fue distinta entre los grupos [6]. Entre los 642 pacientes con diabetes, la hemoglobina glicada tampoco cambió [6]. La adherencia declarada por los pacientes sí fue mejor con los mensajes [6].',
        'La aceptación fue alta. El 86,6 % dijo que los mensajes eran útiles, el 97,7 % que eran fáciles de entender y el 63,1 % que lo motivaron a cambiar [6]. El 92,4 % leyó al menos tres cuartas partes de los mensajes [6]. Los participantes señalaron una barrera: no podían responder los mensajes [6].',
        'Los autores proponen una posible explicación: un programa de atención crónica muy comprometido y pacientes con cifras favorables al inicio [6]. La lección para el plan es doble. Un canal bien recibido no garantiza un resultado clínico, y un canal de una sola vía deja preguntas sin respuesta.',
      ],
    },
    {
      titulo: 'La revisión de datos y de contenidos',
      parrafos: [
        'Una campaña de diabetes maneja datos de salud, que la ley trata como sensibles [3]. Su tratamiento exige autorización previa e informada, obtenida por un medio que se pueda consultar después [3]. Además, la finalidad del tratamiento debe ser legítima e informarse al titular [3]. Una lista comprada no tiene esa autorización.',
        'Al pedirla, el responsable debe informar la finalidad, que responder preguntas sobre datos sensibles es facultativo, los derechos del titular y sus propios datos de contacto [3]. Además debe conservar la prueba [3]. El titular puede conocer, actualizar y rectificar sus datos, y pedir prueba de su autorización [3].',
        'Los contenidos también se revisan. La norma pide promover la consulta al profesional y la lectura del inserto, y evitar sugerir que su uso retrase o evite acudir a un profesional [2]. Si un texto se redactó con inteligencia artificial, cada referencia se abre antes de publicarlo, porque una referencia inventada puede verse completa y creíble [7].',
        'Si el Invima encuentra información que no se ajusta, requiere actualizarla de inmediato [2]. El interesado tiene cinco días calendario para enviar el soporte del cambio [2].',
      ],
    },
    {
      titulo: 'El plan que vuelve al comité',
      parrafos: [
        'Muñoz rehace el plan en seis piezas. La primera es un objetivo de conducta: que los pacientes inscritos tomen su medicamento como fue formulado y asistan a sus controles. Las demás salen de lo aprendido en el curso.',
        'El canal principal es un sitio com.co sin marcas, notificado al Invima antes de publicarse [2]. Se diseña con un grupo de pacientes y cuidadores de la IPS [1]. Los recordatorios por mensaje de texto se envían solo a quien lo autorizó, como complemento de la atención usual [3,5]. Un químico farmacéutico responde las preguntas, para que el canal sea de doble vía [6].',
        'Las métricas suben por la escalera: mensajes entregados, lectura, conocimiento y, al final, adherencia y asistencia a controles [8]. El concurso desaparece y el logo también. Cada texto nuevo pasa por la verificación humana antes de publicarse, y cada referencia se abre [7]. Los datos se reportan agregados, sin nombres.',
        'Antes de enviarlo, Muñoz pasa el plan por dos filtros: la lista de la norma sanitaria y la de datos personales. El comité ya no pregunta qué falta. Pregunta cuándo empieza.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 1, titulo: '¿Esta pieza puede ir en la campaña educativa?',
      alt: 'Flujo de decisión con tres preguntas para saber si una pieza cabe en una campaña educativa: si tiene elementos promocionales, si corresponde al registro sanitario y si el canal fue notificado al Invima.',
      preguntas: [
        {
          pregunta: '¿Tiene marca, premios o algo que induzca la compra?',
          respuestas: [
            { cuando: 'Sí', hacer: 'No va: la información no publicitaria no admite mensajes promocionales [2].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', tono: 'bien', sigue: 1 },
          ],
        },
        {
          pregunta: '¿Corresponde a lo aprobado en el registro sanitario?',
          respuestas: [
            { cuando: 'No', hacer: 'Corrígela con la información aprobada [4].', tono: 'alerta' },
            { cuando: 'Sí', hacer: 'Pasa a la siguiente pregunta.', tono: 'bien', sigue: 2 },
          ],
        },
        {
          pregunta: '¿El sitio com.co fue informado antes al Invima?',
          respuestas: [
            { cuando: 'No', hacer: 'Notifícalo antes de publicar [2].', tono: 'alerta' },
            { cuando: 'Sí', hacer: 'La pieza puede publicarse y queda sujeta a control posterior.', tono: 'bien' },
          ],
        },
      ],
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Lo que dijeron los pacientes de los mensajes de SupportMe',
      alt: 'Barras con la opinión de 344 participantes sobre los mensajes de texto: fáciles de entender 97,7 %, leyó al menos tres cuartas partes 92,4 %, útiles 86,6 % y lo motivaron a cambiar 63,1 %.',
      eje: 'Participantes que respondieron, en %',
      barras: [
        { etiqueta: 'Fáciles de entender', valor: 97.7, rotulo: '97,7 %', tono: 'bien' },
        { etiqueta: 'Leyó al menos tres cuartas partes', valor: 92.4, rotulo: '92,4 %', tono: 'bien' },
        { etiqueta: 'Útiles', valor: 86.6, rotulo: '86,6 %', tono: 'bien' },
        { etiqueta: 'Lo motivaron a cambiar', valor: 63.1, rotulo: '63,1 %', tono: 'normal' },
      ],
      nota: 'Respondió el 76,8 % del grupo de intervención. Aun así, la presión sistólica a los seis meses no fue distinta de la del grupo control.',
      fuente: 'Cheung y otros, 2023 [6].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Una lista comprada no es una lista autorizada',
      texto: 'Los datos de salud son sensibles. Cada número de teléfono de la campaña debe venir con la autorización previa e informada de su titular, y con la prueba guardada.',
    },
    {
      tipo: 'tabla', despuesDe: 6, titulo: 'El plan digital de Muñoz',
      alt: 'Tabla con seis componentes del plan digital, la decisión tomada y la razón de cada una.',
      columnas: ['Componente', 'Decisión', 'Por qué'],
      filas: [
        ['Objetivo', 'Adherencia y asistencia a controles', 'Las métricas deben responder al objetivo [8]'],
        ['Marco sanitario', 'Campaña educativa sin marcas ni premios', 'No admite mensajes promocionales [2]'],
        ['Sitio', 'Dominio com.co notificado al Invima', 'Lo exige la norma del canal [4]'],
        ['Diseño', 'Grupo de pacientes y cuidadores', 'El diseño participativo mejoró el uso [1]'],
        ['Mensajes', 'Recordatorios con respuesta de un químico farmacéutico', 'Mejoran la adherencia; la sola vía fue una barrera [5,6]'],
        ['Datos', 'Autorización previa, informada y con prueba', 'Los datos de salud son sensibles [3]'],
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Qué no puede incluir una campaña educativa de un laboratorio?',
      opciones: [
        { texto: 'Pautas sobre almacenamiento y disposición final.', correcta: false, retro: 'Es una de sus finalidades permitidas.' },
        { texto: 'Mensajes de carácter promocional o publicitario.', correcta: true, retro: 'Correcto: bajo ninguna premisa [2].' },
        { texto: 'Información sobre la importancia de la adherencia.', correcta: false, retro: 'El Decreto 334 la pide de forma expresa.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: '¿Qué enseña el ensayo SupportMe para el plan de Muñoz?',
      opciones: [
        { texto: 'Que los mensajes de texto no sirven para nada.', correcta: false, retro: 'Mejoraron la adherencia declarada y fueron muy bien recibidos.' },
        { texto: 'Que un canal bien recibido no garantiza un resultado clínico.', correcta: true, retro: 'Correcto [6].' },
        { texto: 'Que basta con medir cuántos pacientes leen cada mensaje.', correcta: false, retro: 'La lectura es un peldaño bajo de la escalera.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'Al pedir la autorización para enviar mensajes, ¿qué debe informarse al titular?',
      opciones: [
        { texto: 'Solo el nombre del laboratorio que envía los mensajes.', correcta: false, retro: 'Falta la finalidad y los derechos.' },
        { texto: 'La finalidad, sus derechos y los datos de contacto.', correcta: true, retro: 'Correcto [3].' },
        { texto: 'Nada, si el número viene de una lista comprada.', correcta: false, retro: 'Una lista comprada no tiene autorización.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Escribe un recordatorio', texto: 'Abre la ficha de la metformina y redacta un mensaje de texto de una línea sobre cómo tomarla, sin marca y fiel a la ficha.', boton: 'Ver la metformina', ruta: '/vademecum/metformina' },
    { titulo: 'Repasa la norma', texto: 'Antes de presentar tu plan, el examen de asuntos regulatorios te ayuda a repasar la diferencia entre información no publicitaria y publicidad.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Muñoz revisa su propio plan',
    enunciado: 'Antes de volver al comité, Muñoz pasa el plan corregido por los filtros del curso.',
    pasos: [
      { titulo: 'Tipo de comunicación', accion: 'Confirma que es una campaña educativa y quita el logo y el concurso.', porque: 'La información no publicitaria no admite mensajes promocionales [2].' },
      { titulo: 'Canal', accion: 'Registra el sitio com.co y lo informa al Invima antes de publicar.', porque: 'Así lo exigen la resolución y el decreto [2,4].' },
      { titulo: 'Usuarios', accion: 'Hace un grupo focal con pacientes y cuidadores de la IPS.', porque: 'El diseño participativo llevó la navegación a lo que la gente necesitaba [1].' },
      { titulo: 'Datos', accion: 'Reemplaza la lista comprada por inscripciones con autorización informada y guardada.', porque: 'Los datos de salud son sensibles y la ley exige autorización previa [3].' },
      { titulo: 'Medición', accion: 'Define métricas desde la entrega hasta la adherencia.', porque: 'El plan debe subir la escalera hasta la conducta [8].' },
    ],
    conclusion: 'El plan corregido educa sin vender, protege los datos y puede demostrar si funcionó.',
  },
  practica: {
    titulo: 'Tu propio plan',
    objetivo: [2, 4],
    enunciado: 'Elige un tema de educación en salud que conozcas, como hipertensión, asma o uso de antibióticos. Prepara un plan digital de una página.',
    preguntas: [
      '¿Cuál es el objetivo de conducta?',
      '¿Qué canal usarías primero y por qué?',
      '¿Qué métrica de resultado pondrías en el tablero?',
    ],
    pistas: [
      'Piensa en lo que el paciente debe hacer distinto.',
      'Recuerda la evidencia de los mensajes de texto y del diseño participativo.',
      'Sube por la escalera de métricas.',
    ],
    solucion: [
      'Una conducta medible, como tomar el medicamento como fue formulado o asistir a controles.',
      'Un canal probado y diseñado con usuarios, que complemente la atención usual [1,5].',
      'Una métrica del nivel de conducta, no solo de entrega o de compromiso [8].',
    ],
  },
  caso: {
    titulo: 'El grupo de WhatsApp',
    objetivo: [1, 3],
    contexto: 'La IPS propone crear un grupo de WhatsApp con todos los pacientes con diabetes. El laboratorio enviaría allí contenidos educativos y el nombre de su producto.',
    pregunta: '¿Qué responde Muñoz?',
    opciones: [
      { texto: 'Lo acepta, porque es un canal que todos usan.', correcta: false, retro: 'Mencionar el producto lo vuelve promocional [2].' },
      { texto: 'Pide un canal autorizado, sin marca y sin exponer a nadie.', correcta: true, retro: 'Correcto: información no publicitaria y datos protegidos [2,3].' },
      { texto: 'Lo acepta si cada mensaje aclara que es publicidad.', correcta: false, retro: 'Declararlo no lo vuelve una campaña educativa.' },
    ],
  },
  errores: [
    { error: 'Poner el logo del producto en una campaña educativa.', correccion: 'La información no publicitaria no admite elementos promocionales [2].' },
    { error: 'Usar una lista de contactos comprada.', correccion: 'Los datos de salud exigen autorización previa e informada [3].' },
    { error: 'Dar por exitoso el programa porque a los pacientes les gustan los mensajes.', correccion: 'En SupportMe, la aceptación fue alta y la presión no cambió [6].' },
    { error: 'Publicar el sitio antes de informarlo al Invima.', correccion: 'El sitio com.co debe informarse de forma previa [2,4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué debe precisar la información no publicitaria según el Decreto 334?', respuesta: 'La importancia de la prescripción, el seguimiento médico, la adherencia y el uso seguro.' },
    { objetivo: 1, pregunta: '¿Cuánto tiempo hay para enviar al Invima el soporte de una corrección?', respuesta: 'No más de cinco días calendario.' },
    { objetivo: 2, pregunta: '¿Qué pasó con el rebote y las páginas por sesión tras el rediseño participativo?', respuesta: 'El rebote diario cayó un 97,2 % y las páginas leídas por sesión subieron un 110,8 %.' },
    { objetivo: 2, pregunta: '¿Cuál fue el efecto combinado de los recordatorios por mensaje de texto?', respuesta: 'Una diferencia de medias estandarizada de 0,36 a favor de la adherencia, con certeza moderada.' },
    { objetivo: 3, pregunta: '¿Qué debe conservar el responsable después de pedir la autorización?', respuesta: 'La prueba de que informó y obtuvo la autorización.' },
    { objetivo: 4, pregunta: '¿Qué métricas incluye el plan de Muñoz?', respuesta: 'Mensajes entregados, lectura, conocimiento, adherencia y asistencia a controles.' },
  ],
  resumen: [
    'Una campaña educativa es información no publicitaria: sin mensajes promocionales y en un sitio com.co informado al Invima [2,4].',
    'Diseñar con los usuarios mejora el uso del sitio, aunque lleguen menos visitantes [1].',
    'Los mensajes de texto mejoran la adherencia cuando complementan la atención usual, pero no garantizan un resultado clínico [5,6].',
    'Un plan completo tiene objetivo de conducta, datos autorizados, contenidos verificados y métricas que suben hasta el resultado [3,8].',
  ],
  referencias: [PANG, RES1896, LEY1581, DEC334, BELETE, CHEUNG, SEIFI, CHAN],
  keywords: ['plan digital', 'campaña educativa', 'información no publicitaria', 'mensajes de texto', 'protección de datos', 'marketing digital farmacéutico'],
};
