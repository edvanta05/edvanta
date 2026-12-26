/**
 * Unidad 4, clase 3. Proyecto final: plan de visita basado en evidencia para la
 * liraglutida.
 *
 * Leídos en PMC: Rome y otros, 2025, resumen, definición y financiación; Almås
 * y otros, 2025, métodos y tabla 2; Ghosh y otros, 2025, resumen, resultados y
 * límites, con su figura 3; Jindia y otros, 2022, resumen y resultados con su
 * figura 2. En CIMA: las dos fichas europeas de la liraglutida. La parte sobre
 * el peso que se recupera viene de Budini y otros, 2026, leído para la unidad 3.
 *
 * El Decreto 334 de 2022, la Resolución 1896 de 2023 y la Resolución
 * 2024015321 se citan por las lecturas hechas para otras clases del repositorio.
 *
 * La lista de revisión de esta clase es una propuesta didáctica de Edvanta. No
 * reemplaza el procedimiento de aprobación de ninguna empresa.
 *
 * Mariana y los médicos son ficticios.
 */
import { JINDIA, ROME, FICHA_DIABETES, FICHA_PESO, ALMAS, GHOSH, BUDINI, DEC334, RES1896, RES15321 } from './fuentes.mjs';

export default {
  titulo: 'Proyecto final: plan de visita basado en evidencia para la liraglutida',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la última clase del Curso de liraglutida para visitadores médicos. Hoy no vas a estudiar un tema nuevo. Vas a unir todo lo anterior en un plan de visita completo, listo para que lo revise tu área regulatoria. Al terminar tendrás una hoja que puedes usar de verdad.',
  },
  objetivo: 'Al terminar vas a poder preparar una visita completa sobre la liraglutida, con mensajes sostenidos en evidencia y revisados antes de usarlos.',
  gancho: {
    titulo: 'Seis minutos con el doctor Peña',
    texto: 'Mariana consiguió por fin una cita con un médico internista de Pereira. Tiene seis minutos. En su maletín hay catorce artículos, dos folletos y mucha emoción. La última visitadora que pasó por ahí mostró una gráfica llamativa y él encontró el truco en diez segundos. No la volvió a recibir. Mariana necesita un plan, y tú lo vas a construir con ella.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/calidad-de-las-respuestas-de-informacion-medica.webp', ancho: 709, alto: 495,
      credito: { fuente: 'Jindia L, Keane S, Wnorowski S, et al. Ther Innov Regul Sci. 2022;56(3):483–91, figura 2', url: 'https://doi.org/10.1007/s43441-022-00385-1', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Barras apiladas con la calificación de 1 a 5 de las respuestas de información médica. Porcentaje con 4 o 5: completa 78 %, relevante 80 %, clara 81 %, concisa 84 %, confiable 86 % y oportuna 87 %.',
      pie: 'Cómo calificaron los profesionales la información que recibieron de ocho empresas. La cifra de cada barra es el porcentaje que dio 4 o 5 sobre 5. Lo más débil fue que estuviera completa [1].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/biosimilar-liraglutida-peso-eje-recortado.webp', ancho: 732, alto: 431,
      credito: { fuente: 'Ghosh S, Sethi B, Kalra S, et al. Cardiovasc Diabetol Endocrinol Rep. 2025;11:6, figura 3', url: 'https://doi.org/10.1186/s40842-025-00219-7', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Gráfico de barras con el peso medio al inicio y a la semana 24. Con el biosimilar pasa de 76,48 a 70,89 kilos. Con la referencia pasa de 79,17 a 72,08 kilos. El valor P menor de 0,001 compara cada grupo consigo mismo.',
      pie: 'Peso medio al inicio y a la semana 24 en un análisis posterior de un ensayo de la India. El valor P compara el antes y el después de cada grupo, no un producto con el otro [6].',
    },
  ],
  activacion: [
    { pregunta: '¿Qué recuerdas de la última persona que intentó convencerte de algo en cinco minutos?', respuesta: 'Seguramente una idea, no catorce. Tu plan debe caber en esa memoria.' },
    { pregunta: '¿Cuál fue el dato del curso que más te sorprendió? Dilo con su fuente.', respuesta: 'Si puedes nombrar la fuente, ya tienes el inicio de un mensaje. Si no, vuelve a la clase y búscala.' },
  ],
  objetivos: [
    'Elegir un médico, un problema y un objetivo que se pueda observar.',
    'Redactar tres mensajes con su fuente, su cifra y su límite.',
    'Detectar una gráfica o una frase que exagera antes de usarla.',
    'Preparar la revisión regulatoria y el seguimiento de la visita.',
  ],
  conceptos: [
    { icono: 'Target', termino: 'Objetivo observable', definicion: 'Lo que el médico podría hacer o decir al final de la visita y que tú puedes comprobar.' },
    { icono: 'FileText', termino: 'Mensaje sostenido', definicion: 'Frase corta que trae su fuente, su cifra y su límite. Si le falta uno, todavía es un borrador.' },
    { icono: 'LineChart', termino: 'Análisis posterior', definicion: 'Análisis que se decide después de terminar el ensayo. Sirve para plantear preguntas, no para cerrarlas.' },
    { icono: 'ShieldCheck', termino: 'Revisión previa', definicion: 'Aprobación interna, médica y regulatoria, que recibe una pieza antes de salir a la calle.' },
  ],
  mapa: {
    centro: 'Plan de visita',
    ramas: [
      { titulo: 'Antes', icono: 'Target', nodos: ['Médico y problema', 'Objetivo observable', 'Tres mensajes', 'Revisión previa'] },
      { titulo: 'Durante', icono: 'Users', nodos: ['Preguntar primero', 'Un mensaje a la vez', 'Decir el riesgo', 'Responder o remitir'] },
      { titulo: 'Después', icono: 'ClipboardCheck', nodos: ['Preguntas pendientes', 'Eventos adversos', 'Compromiso cumplido'] },
    ],
  },
  secciones: [
    {
      titulo: 'Paso 1: a quién y para qué',
      parrafos: [
        'Empieza por la persona, no por el producto. El doctor Peña es internista y atiende muchos pacientes con diabetes tipo 2 y riesgo cardiovascular. Un médico de atención primaria tendría otras preguntas. El plan cambia con el consultorio.',
        'Luego escribe el problema en una línea. Por ejemplo: «Tiene pacientes con diabetes mal controlada a pesar de la metformina, y no sabe en cuáles considerar un agonista de GLP-1». Si no puedes escribirlo, tu primera visita sirve para preguntarlo.',
        'El objetivo va después, y tiene que poder observarse. «Que conozca la liraglutida» no sirve. «Que diga en qué tipo de paciente la consideraría y qué riesgo vigilaría» sí sirve, porque lo puedes escuchar.',
        'Fíjate en lo que ese objetivo no dice. No pide que formule más. La visita informa, y la decisión es del médico con su paciente.',
        '¿Funciona visitar así? Hay una pista. Una revisión de 2025 estudió las visitas educativas con evidencia, hechas de forma interactiva a uno o pocos médicos. Entre los 36 estudios con menor riesgo de sesgo, 25 mejoraron al menos una conducta de prescripción [2].',
        'El cambio típico fue pequeño: 4 puntos porcentuales [2]. Y eran programas educativos, no la visita comercial de un laboratorio. Tómalo como una lección de método: escuchar, conversar y llevar evidencia. No lo uses como una promesa de ventas.',
      ],
    },
    {
      titulo: 'Paso 2: tres mensajes, no catorce',
      parrafos: [
        'Tres mensajes caben en seis minutos. Cada uno lleva cuatro partes: qué se afirma, en quién, con qué cifra y con qué límite. Mira cómo quedan los de Mariana.',
        'El primero es sobre el corazón. En adultos con diabetes tipo 2 y riesgo cardiovascular alto, los eventos mayores ocurrieron en el 13,0 % con liraglutida. Con placebo fueron el 14,9 % [3]. El límite: no describe a una persona joven sin ese riesgo.',
        'El segundo es sobre la dosis. Se empieza con 0,6 mg al día y se sube después de al menos una semana. La dosis no pasa de 1,8 mg en diabetes [3]. El límite: el esquema para manejo del peso es otro y llega hasta 3 mg [4].',
        'El tercero es sobre seguridad. Las náuseas y la diarrea son muy frecuentes, sobre todo al inicio. Con una sulfonilurea o insulina aumenta el riesgo de hipoglucemia [3]. Este mensaje no es un anexo. Va con los otros dos, en la misma conversación.',
        'Guarda el resto para las preguntas. Lo que no cabe en tres mensajes se convierte en tu lista de respuestas preparadas.',
      ],
    },
    {
      titulo: 'Paso 3: busca el truco antes que el médico',
      parrafos: [
        'Un grupo noruego revisó durante dos décadas las piezas que la industria envía a médicos generales. En 2004, solo el 48 % de las afirmaciones eran correctas y útiles para la clínica. En 2023 y 2024 fueron el 78 % [5]. Mejoró, pero una de cada cinco todavía fallaba.',
        'Los errores se repiten. Unas frases eran ciertas, pero sin importancia clínica. Otras iban más allá de lo que decía el estudio. Otras no aparecían en la referencia citada. Y algunas no decían nada comprobable [5].',
        'Ahora ponte a prueba con una gráfica real. Un análisis de la India comparó el peso de 179 pacientes con diabetes tipo 2 y exceso de peso. A las 24 semanas, el grupo del biosimilar bajó 5,5 kilos y el de la referencia, 7,1 [6].',
        'Los autores informan que la diferencia no fue significativa y concluyen que el biosimilar no es inferior [6]. Pero fue un análisis posterior al ensayo, y varios autores trabajan en una empresa farmacéutica [6]. Que no se detecte una diferencia no demuestra que no exista. Para afirmar que uno no es peor, hace falta un margen fijado antes, como viste en la clase de biosimilares.',
        'Mira también el valor P de la gráfica. Dice que cada grupo bajó de peso frente a su propio inicio. Quien pase rápido puede creer que compara los dos productos. Ese es el tipo de detalle que el doctor Peña ve en diez segundos.',
      ],
    },
    {
      titulo: 'Paso 4: prepara las preguntas difíciles',
      parrafos: [
        'Escribe las cinco preguntas que no quisieras recibir. Para la liraglutida casi siempre son las mismas: otras moléculas, el peso que vuelve, el páncreas, la tiroides y el precio.',
        'Prepara una respuesta de dos frases para cada una. La primera dice el dato. La segunda dice el límite o a quién consultas. Por ejemplo: «Al año de suspender se recupera cerca del 60 % del peso perdido [7]. Por eso conviene hablarlo antes de empezar».',
        'Marca con otro color las que no te corresponden. Un uso no aprobado va al área de información médica. El manejo de un paciente específico lo decide el médico. El precio y el acceso se responden con datos vigentes, nunca de memoria.',
        'Practica en voz alta con un compañero. Pídele que te interrumpa, porque así ocurre en la consulta. Si una respuesta pasa de treinta segundos, recórtala.',
      ],
    },
    {
      titulo: 'Paso 5: la revisión antes de salir',
      parrafos: [
        'Nada de lo que escribiste sale sin aprobación. El área regulatoria y la médica revisan cada mensaje y cada pieza. Tu trabajo es entregarles el plan fácil de revisar: cada frase con su fuente al lado y la página exacta.',
        'Antes de entregarlo, haz tu propia revisión contra la norma. La pieza debe corresponder al registro sanitario. Debe traer las indicaciones, las contraindicaciones, los efectos adversos y las advertencias. También la bibliografía y el nombre genérico [8,9].',
        'Comprueba además dónde se va a usar. La publicidad de un medicamento con fórmula no va en medios masivos, redes sociales ni mensajería instantánea [8]. Si tu empresa quiere usar un canal digital, esa consulta se hace por escrito al área regulatoria.',
        'Recuerda la advertencia que acompaña todo el curso. Las cifras de seguridad y las dosis vienen de fichas europeas. El plan definitivo debe usar el registro colombiano del producto que representas. Si no coinciden, manda el colombiano.',
      ],
    },
    {
      titulo: 'Paso 6: lo que pasa después de la visita',
      parrafos: [
        'La visita no termina en la puerta. Antes de manejar o tomar el bus, anota tres cosas: qué dijo el médico, qué quedó pendiente y qué evento adverso mencionó.',
        'El evento adverso va primero. Si el médico contó que un paciente se hospitalizó por vómito, eso es un reporte aunque nadie haya usado esa palabra. Avísalo el mismo día al área de farmacovigilancia de tu empresa. Los eventos serios llegan al Invima en un máximo de 15 días calendario [10].',
        'Después van las respuestas pendientes. En la encuesta que abre esta clase, lo que menos convenció a los profesionales fue que la información estuviera completa [1]. Una respuesta tardía y a medias cuesta la siguiente cita.',
        'Mide con honestidad. Cuenta si el médico pudo decir en qué paciente la consideraría y qué vigilaría. Cuenta las respuestas entregadas a tiempo. El número de visitas dice cuánto caminaste, no cuánto ayudaste.',
        'Y vuelve al plan. Tacha el mensaje que no le importó a nadie y escribe la pregunta que no esperabas. La segunda versión siempre es mejor que la primera.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Los tres mensajes de Mariana',
      alt: 'Tabla con tres mensajes sobre la liraglutida en diabetes tipo 2: corazón, dosis y seguridad, cada uno con la población, la cifra y el límite.',
      columnas: ['Mensaje', 'En quién', 'Cifra o dato', 'Límite'],
      filas: [
        ['Corazón', 'Adultos con diabetes tipo 2 y riesgo cardiovascular alto', 'Eventos mayores: 13,0 % frente a 14,9 % con placebo', 'No describe a quien no tiene ese riesgo'],
        ['Dosis', 'Personas con diabetes tipo 2', 'De 0,6 a 1,8 mg al día, por pasos', 'El esquema para manejo del peso es otro'],
        ['Seguridad', 'Todos los tratados', 'Náuseas y diarrea muy frecuentes', 'Más hipoglucemia con sulfonilurea o insulina'],
      ],
      fuente: 'Ficha técnica europea de la liraglutida para diabetes [3].',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Afirmaciones correctas y útiles en las piezas enviadas a médicos',
      alt: 'Tres barras con el porcentaje de afirmaciones correctas y clínicamente relevantes en Noruega: 48 % en 2004, 56 % en 2012 y 78 % en 2023 y 2024.',
      eje: 'Porcentaje de afirmaciones',
      barras: [
        { etiqueta: '2004', valor: 48, rotulo: '48 %', tono: 'alto' },
        { etiqueta: '2012', valor: 56, rotulo: '56 %', tono: 'alerta' },
        { etiqueta: '2023 y 2024', valor: 78, rotulo: '78 %', tono: 'bien' },
      ],
      nota: 'Se revisaron 261, 156 y 78 afirmaciones. Son datos de Noruega: no describen lo que ocurre en Colombia.',
      fuente: 'Almås y otros, 2025 [5].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4, titulo: 'Seis minutos bien usados',
      alt: 'Línea de tiempo de una visita de seis minutos: preguntar, primer mensaje, dosis y seguridad, preguntas del médico y cierre con compromiso.',
      hitos: [
        { cuando: 'Minuto 1', titulo: 'Preguntar', texto: 'Qué paciente le está costando manejar.', tono: 'normal' },
        { cuando: 'Minuto 2', titulo: 'Un mensaje', texto: 'El que responde a esa necesidad, con su límite.', tono: 'normal' },
        { cuando: 'Minuto 3', titulo: 'Dosis y seguridad', texto: 'Van juntas y no se dejan para el final.', tono: 'alerta' },
        { cuando: 'Minutos 4 y 5', titulo: 'Escuchar', texto: 'Responder con la fuente o remitir.', tono: 'normal' },
        { cuando: 'Minuto 6', titulo: 'Cerrar', texto: 'Una pregunta de comprobación y un compromiso con fecha.', tono: 'bien' },
      ],
      nota: 'Es una guía para practicar. Si el médico quiere hablar de otra cosa, el plan se adapta.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Sin aprobación no hay visita',
      texto: 'Tu plan es un borrador hasta que las áreas médica y regulatoria lo aprueben por escrito. Tampoco se ensaya con un médico real.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Cuál de estos objetivos se puede observar al final de la visita?',
      opciones: [
        { texto: 'Que el médico quede muy motivado con la molécula.', correcta: false, retro: 'La motivación no se puede comprobar en la conversación.' },
        { texto: 'Que el médico diga qué riesgo vigilaría y en quién.', correcta: true, retro: 'Correcto. Lo puedes escuchar antes de despedirte.' },
        { texto: 'Que el médico conozca todo sobre el medicamento.', correcta: false, retro: 'Es demasiado amplio y no se puede verificar en seis minutos.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Qué le falta a esta frase? «La liraglutida redujo los eventos cardiovasculares mayores».',
      opciones: [
        { texto: 'Nada, porque es cierta y cabe en una sola línea.', correcta: false, retro: 'Es cierta, pero no dice en quién ni cuánto.' },
        { texto: 'La población, la cifra y el límite de ese dato.', correcta: true, retro: 'Correcto. Sin ellos, el médico puede aplicarla a quien no corresponde.' },
        { texto: 'Un adjetivo que muestre la importancia del dato.', correcta: false, retro: 'Los adjetivos no agregan evidencia.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'En la gráfica del peso, ¿qué compara el valor P menor de 0,001?',
      opciones: [
        { texto: 'El biosimilar contra la referencia.', correcta: false, retro: 'Es la confusión más fácil. Mira de dónde a dónde va cada línea.' },
        { texto: 'Cada grupo contra su propio inicio.', correcta: true, retro: 'Correcto. No dice nada sobre un producto frente al otro [6].' },
        { texto: 'Los hombres contra las mujeres.', correcta: false, retro: 'La gráfica no separa por sexo.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Repasa lo que te van a preguntar', texto: 'Resuelve el examen de diabetes tipo 2. Anota las preguntas que fallaste y súmalas a tu lista de respuestas preparadas.', boton: 'Ir al examen', ruta: '/examenes/examen-de-diabetes-tipo-2' },
    { titulo: 'Verifica tus tres mensajes', texto: 'Abre la ficha de la liraglutida en el Vademécum y compara cada mensaje de tu plan. Corrige el que no puedas sostener.', boton: 'Ver la ficha', ruta: '/vademecum/liraglutida' },
  ],
  ejemploResuelto: {
    titulo: 'El plan de Mariana en una hoja',
    enunciado: 'Mariana llena su plan para el doctor Peña. Lee cómo decide cada parte.',
    pasos: [
      { titulo: 'Problema', accion: 'Escribe: pacientes con diabetes tipo 2 mal controlada y riesgo cardiovascular alto.', porque: 'Es lo que ve ese internista y lo que cubre la evidencia.' },
      { titulo: 'Objetivo', accion: 'Que él diga en qué paciente la consideraría y qué vigilaría.', porque: 'Se puede escuchar al final de la visita.' },
      { titulo: 'Mensajes', accion: 'Elige corazón, dosis y seguridad, cada uno con su fuente.', porque: 'La información debe traer beneficios y riesgos [9].' },
      { titulo: 'Material', accion: 'Descarta la gráfica del peso y deja la tabla de la ficha.', porque: 'La gráfica viene de un análisis posterior y se presta a confusión [6].' },
      { titulo: 'Revisión', accion: 'Envía el plan con las fuentes marcadas y espera la aprobación.', porque: 'Sin ella, el plan sigue siendo un borrador.' },
      { titulo: 'Seguimiento', accion: 'Deja espacio para eventos adversos y preguntas pendientes.', porque: 'Es lo primero que se olvida al salir.' },
    ],
    conclusion: 'El plan cabe en una hoja. Los catorce artículos se quedan en la oficina.',
  },
  practica: {
    titulo: 'Tu proyecto final',
    objetivo: [1, 2, 3, 4],
    enunciado: 'Prepara tu propio plan de visita en una hoja. Elige un médico imaginario distinto al doctor Peña: por ejemplo, una médica general de un municipio o un endocrinólogo que atiende obesidad.',
    preguntas: [
      '¿Quién es, qué problema tiene y qué podrá decir al final de la visita?',
      '¿Cuáles son tus tres mensajes, con población, cifra, fuente y límite?',
      '¿Qué frase o gráfica descartaste, y por qué?',
      '¿Qué preguntas remitirás y a quién?',
      '¿Quién revisa el plan y qué harás el día después de la visita?',
    ],
    pistas: [
      'Si el médico atiende obesidad, cambian la dosis, la población y la regla para suspender.',
      'Uno de los tres mensajes debe ser de seguridad.',
      'Busca una frase que no puedas sostener con su fuente.',
      'Piensa en los usos no aprobados, en los eventos adversos y en los compromisos con fecha.',
    ],
    solucion: [
      'Ejemplo: endocrinóloga que atiende obesidad. Al final podrá decir a quién se la ofrecería y cuándo la suspendería.',
      'Ejemplo: en adultos con la indicación de peso, se interrumpe si tras 12 semanas con 3 mg no se perdió al menos el 5 % del peso [4]. Agrega un mensaje de eficacia y uno de seguridad.',
      'Ejemplo: «la más segura de su clase», porque compara sin prueba y desacredita a otras [8].',
      'Los usos no aprobados van a información médica. Un paciente específico lo decide la endocrinóloga.',
      'Lo revisan las áreas médica y regulatoria. Al día siguiente ya están reportados los eventos y programadas las respuestas.',
    ],
  },
  caso: {
    titulo: 'El doctor Peña saca una hoja',
    objetivo: [3, 4],
    contexto: 'A mitad de la visita, el doctor Peña le muestra a Mariana una gráfica de otra empresa. Dice que su liraglutida «demostró ser igual en pérdida de peso». Mariana reconoce el análisis de la India. Él le pregunta qué piensa.',
    pregunta: '¿Qué debería responder?',
    opciones: [
      { texto: 'Que esa empresa engaña a los médicos y que no confíe en ella.', correcta: false, retro: 'Desacreditar a otro no es permitido ni ayuda al médico [8].' },
      { texto: 'Que fue un análisis posterior y que no hallar diferencia no prueba igualdad.', correcta: true, retro: 'Correcto. Habla del diseño, no de la empresa, y le ofrece el artículo [6].' },
      { texto: 'Que prefiere no opinar y que mejor hablen del precio del suyo.', correcta: false, retro: 'Evadir una pregunta científica le quita valor a la visita.' },
    ],
  },
  errores: [
    { error: 'Llevar catorce artículos a una visita de seis minutos.', correccion: 'Lleva tres mensajes y deja el resto como respuestas preparadas.' },
    { error: 'Dejar la seguridad para el final, si alcanza el tiempo.', correccion: 'Va junto con el beneficio, en la misma conversación [9].' },
    { error: 'Citar un artículo que no has leído.', correccion: 'Abre la fuente y ubica la página. Si no está ahí, la frase se borra.' },
    { error: 'Medir la visita solo por la cantidad de médicos vistos.', correccion: 'Mide lo que el médico pudo decir y las respuestas entregadas a tiempo.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuándo es observable el objetivo de una visita?', respuesta: 'Cuando puedes escuchar o ver, antes de salir, si el médico lo logró.' },
    { objetivo: 2, pregunta: '¿Qué cuatro partes tiene un mensaje sostenido?', respuesta: 'Qué se afirma, en quién, con qué cifra y con qué límite, siempre con su fuente.' },
    { objetivo: 3, pregunta: '¿Por qué «no hubo diferencia significativa» no significa «son iguales»?', respuesta: 'Porque el estudio pudo no tener cómo detectarla. Para probar no inferioridad hace falta un margen fijado antes.' },
    { objetivo: 4, pregunta: '¿Qué se reporta primero después de una visita?', respuesta: 'Cualquier evento adverso que el médico haya mencionado, el mismo día.' },
    { objetivo: 4, pregunta: '¿Quién debe aprobar el plan antes de usarlo?', respuesta: 'Las áreas médica y regulatoria de la empresa.' },
  ],
  resumen: [
    'El plan empieza por el médico y su problema, con un objetivo que se puede observar.',
    'Tres mensajes bastan. Cada uno lleva población, cifra, fuente y límite.',
    'Revisa tus frases y gráficas con más dureza que el médico [5].',
    'El plan se aprueba antes de usarse, y la visita termina con el reporte y las respuestas pendientes [10].',
  ],
  referencias: [JINDIA, ROME, FICHA_DIABETES, FICHA_PESO, ALMAS, GHOSH, BUDINI, DEC334, RES1896, RES15321],
  keywords: ['liraglutida', 'plan de visita médica', 'mensajes basados en evidencia', 'revisión regulatoria', 'visita médica', 'proyecto final'],
};
