/**
 * Unidad 4, clase 2. Lo que se puede decir: indicaciones aprobadas, preguntas
 * frecuentes y límites.
 *
 * Leídos en CIMA: las dos fichas europeas de la liraglutida, secciones 4.1 a
 * 4.4. En PMC: Jindia y otros, 2022, resumen y resultados con su figura 3;
 * Albano y otros, 2022, resumen y definición de la pregunta; Theron y otros,
 * 2021, parte de solicitudes no pedidas; Gorgojo-Martínez y otros, 2022,
 * secciones 1 a 4 con su figura 1; Makuc y Janić, 2026, resumen e
 * introducción; Ren y otros, 2025, resumen y métodos. La parte sobre el peso
 * que se recupera viene de Budini y otros, 2026, leído para la unidad 3.
 *
 * El Decreto 334 de 2022, artículos 11 y 16, y la Resolución 1896 de 2023 se
 * citan por la lectura que hizo la clase 1 de este curso. La duda sobre los
 * canales digitales sigue abierta y la clase la remite al área regulatoria.
 *
 * No se consultó el registro colombiano de ninguna liraglutida: la clase dice
 * que las indicaciones son las de la ficha europea.
 *
 * Esteban y los médicos son ficticios.
 */
import { JINDIA, THERON, ALBANO, FICHA_DIABETES, FICHA_PESO, GORGOJO, REN, MAKUC, BUDINI, DEC334, RES1896 } from './fuentes.mjs';

export default {
  titulo: 'Lo que se puede decir: indicaciones aprobadas, preguntas frecuentes y límites',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la undécima clase del Curso de liraglutida para visitadores médicos. Ya conoces la molécula, sus dosis y su evidencia. Hoy vas a practicar lo más difícil: responder bien cuando el médico pregunta. Vas a separar lo que puedes contestar, lo que debes remitir y lo que no se puede decir.',
  },
  objetivo: 'Al terminar vas a poder responder las preguntas frecuentes de un médico sin salirte de la indicación aprobada y sin prometer de más.',
  gancho: {
    titulo: 'Cinco preguntas en el pasillo',
    texto: 'Esteban acompaña a una endocrinóloga entre dos consultas en Bucaramanga. Ella dispara: ¿sirve para ovario poliquístico? ¿Qué hago si olvidan una dosis? ¿Es mejor que la semaglutida? ¿Y en falla renal? ¿Me mandas eso por WhatsApp? Esteban sabe algo de todo. Pero dos de esas preguntas no le toca responderlas a él, y una esconde una prohibición.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/motivos-para-pedir-informacion-medica.webp', ancho: 709, alto: 378,
      credito: { fuente: 'Jindia L, Keane S, Wnorowski S, et al. Ther Innov Regul Sci. 2022;56(3):483–91, figura 3', url: 'https://doi.org/10.1007/s43441-022-00385-1', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Barras horizontales con los motivos para pedir información: ampliar conocimientos, 110 respuestas; durante la atención de un paciente, 60; para un paciente específico en otro momento, 60; reflexionar sobre una decisión, 59; una emergencia, 18; el costo, 17; y otros, 39.',
      pie: 'Por qué 228 profesionales de la salud pidieron información a ocho empresas. La barra más larga es ampliar conocimientos, con el 48 %. Uno de cada cuatro preguntaba durante la atención de un paciente [1].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/glp1-habitos-para-reducir-molestias-digestivas.webp', ancho: 724, alto: 832,
      credito: { fuente: 'Gorgojo-Martínez JJ, Mezquita-Raya P, Carretero-Gómez J, et al. J Clin Med. 2022;12(1):145, figura 1', url: 'https://doi.org/10.3390/jcm12010145', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Infografía en inglés con tres grupos de consejos. Hábitos al comer: despacio, solo con hambre, porciones pequeñas, no acostarse después, parar al sentirse lleno. Composición de la comida: poca grasa, cocción simple, líquidos claros a sorbos. Estilo de vida: aire fresco, ejercicio suave y diario de comidas.',
      pie: 'Consejos de un consenso de expertos para reducir las molestias digestivas: comer despacio, en porciones pequeñas, con poca grasa y sin acostarse enseguida. El trabajo lo financió un fabricante de estos medicamentos [6].',
    },
  ],
  activacion: [
    { pregunta: 'Un médico te pregunta algo que no está en la ficha del producto. ¿Qué haces primero?', respuesta: 'Decirle que ese uso no está aprobado y ofrecerle el canal de información médica de tu empresa.' },
    { pregunta: '¿Qué pierde un visitador que responde todo de memoria?', respuesta: 'La confianza del médico, la primera vez que un dato resulte equivocado.' },
  ],
  objetivos: [
    'Decir con precisión las indicaciones aprobadas y reconocer lo que queda por fuera.',
    'Responder las preguntas frecuentes con la ficha técnica.',
    'Remitir al área médica las preguntas sobre usos no aprobados.',
    'Aplicar los límites de la norma colombiana a lo que se dice y a lo que se envía.',
  ],
  conceptos: [
    { icono: 'Target', termino: 'Indicación aprobada', definicion: 'El uso que la autoridad autorizó, con su población, su dosis y sus condiciones. En Colombia es la que figura en el registro sanitario.' },
    { icono: 'AlertTriangle', termino: 'Uso fuera de indicación', definicion: 'Uso para una enfermedad, una edad o una dosis que no está en el registro. El médico puede considerarlo; la empresa no lo puede promover [2].' },
    { icono: 'BookOpen', termino: 'Información médica', definicion: 'Área de la empresa que responde las preguntas científicas de los profesionales con información equilibrada y no promocional [3].' },
    { icono: 'Search', termino: 'Solicitud espontánea', definicion: 'Pregunta que el profesional hace por su cuenta, sin que nadie la haya sugerido.' },
  ],
  mapa: {
    centro: 'Responder bien',
    ramas: [
      { titulo: 'Respondo', icono: 'ClipboardCheck', nodos: ['Indicación aprobada', 'Dosis y titulación', 'Advertencias', 'Conservación'] },
      { titulo: 'Remito', icono: 'Route', nodos: ['Usos no aprobados', 'Un paciente específico', 'Datos que no tengo'] },
      { titulo: 'No digo', icono: 'AlertTriangle', nodos: ['Promesas', 'Comparaciones sin prueba', 'Ataques a otro producto'] },
      { titulo: 'No envío', icono: 'ShieldCheck', nodos: ['Publicidad por mensajería', 'Piezas en redes sociales', 'Material sin aprobar'] },
    ],
  },
  secciones: [
    {
      titulo: 'La indicación, completa',
      parrafos: [
        'Una indicación tiene más de una palabra. Decir «sirve para la diabetes» deja por fuera lo que el médico necesita. La ficha europea dice que es para la diabetes tipo 2 mal controlada, en adultos y en menores desde los 10 años. Siempre acompaña a la dieta y al ejercicio [4].',
        'También dice cómo se usa. Puede ir sola cuando la metformina no se tolera o está contraindicada. O puede añadirse a otros medicamentos para la diabetes [4].',
        'La otra ficha es para el manejo del peso. En adultos exige un índice de masa corporal de 30 o más. Entre 27 y 30, pide además una enfermedad relacionada con el peso, como hipertensión o apnea del sueño [5]. Va junto con una dieta baja en calorías y más actividad física.',
        'Esa ficha trae una regla de salida. Si después de 12 semanas con 3 mg el adulto no perdió al menos el 5 % de su peso, el tratamiento se interrumpe [5]. Decirlo no debilita tu mensaje. Lo vuelve creíble.',
        'Una advertencia importante: estas son las fichas europeas. En tu visita manda el registro sanitario colombiano del producto que representas. Puede no tener las dos indicaciones, ni las mismas edades. Verifícalo antes de salir.',
      ],
    },
    {
      titulo: 'Las preguntas que sí puedes responder',
      parrafos: [
        '¿Qué pasa si se olvida una dosis? La ficha de manejo del peso es clara. Si han pasado menos de 12 horas, se aplica lo antes posible. Si faltan menos de 12 horas para la siguiente, se salta la olvidada. Nunca se duplica [5].',
        '¿Se ajusta en la enfermedad renal? Aquí las dos fichas no dicen lo mismo. En diabetes no se ajusta la dosis en la insuficiencia leve, moderada o grave. No se recomienda en la etapa terminal [4]. En el manejo del peso no se recomienda desde la insuficiencia grave [5].',
        'Ese contraste enseña una costumbre útil. Antes de responder, pregunta para qué indicación. Es la misma molécula, pero no es la misma respuesta.',
        '¿Se puede combinar con insulina o con una sulfonilurea? Sí, en diabetes, pero aumenta el riesgo de hipoglucemia. La ficha pide considerar una dosis menor de esos medicamentos y controlar la glucemia [4]. Y no se combina con otro agonista del receptor de GLP-1 [5].',
        '¿Y si el paciente va a cirugía? Se han notificado casos de aspiración pulmonar con anestesia general o sedación profunda. El equipo debe saber que el estómago puede conservar contenido [5].',
        '¿Y si la paciente está embarazada o quiere estarlo? No se administra durante el embarazo, y se suspende si la paciente desea embarazarse [4]. Es una respuesta corta que conviene tener lista, porque muchas personas tratadas están en edad fértil.',
        '¿Y el páncreas? Se ha observado pancreatitis aguda con esta clase de medicamentos. Ante la sospecha se suspende el tratamiento, y si se confirma, no se reanuda [4]. No agregues «pero es muy raro» para tranquilizar. Da el dato y muestra dónde está escrito.',
      ],
    },
    {
      titulo: 'La pregunta de las náuseas',
      parrafos: [
        'Es la que más vas a oír. Entre el 40 % y el 70 % de los pacientes tratados con esta clase de medicamentos tiene molestias digestivas. Suelen ser leves o moderadas y aparecen mientras se sube la dosis [6].',
        'Un consenso de expertos españoles propone medidas sencillas. El paciente come despacio, en porciones pequeñas y con poca grasa. Se detiene al sentirse lleno y no se acuesta enseguida [6].',
        'El médico también tiene opciones. Puede alargar la escalada, no subir mientras persistan las molestias o volver unos días a la dosis anterior [6]. Son decisiones suyas. Tú informas que existen y dejas la fuente.',
        'Al dejarla, di quién la pagó. Ese consenso lo financió un fabricante de estos medicamentos [6]. El dato no lo invalida. Ocultarlo sí te quita credibilidad cuando el médico lo descubre.',
      ],
    },
    {
      titulo: 'La comparación con otras moléculas',
      parrafos: [
        '¿Es mejor que la semaglutida o la tirzepatida? La respuesta honesta empieza por un dato que no favorece a la liraglutida. Un metaanálisis en red de 2025 comparó estos medicamentos en diabetes tipo 2.',
        'Frente a placebo, la tirzepatida bajó la hemoglobina glicosilada 2,3 puntos. La semaglutida la bajó 1,5, y la liraglutida, 1,2 [7]. En el peso, el orden fue el mismo [7]. Un metaanálisis en red combina comparaciones directas e indirectas, y por eso se lee con cautela.',
        'Eso no cierra la conversación. El médico también considera la experiencia de uso, el esquema diario o semanal, el acceso y lo que ya probó el paciente. Lo que no puedes hacer es callar la diferencia.',
        '¿Y cómo se cambia de una a otra? Ocurre en uno de cada tres o cuatro pacientes, y no hay un protocolo estándar. Tampoco existe una tabla oficial de dosis equivalentes [8]. Si te piden una, la respuesta es que no la hay.',
        '¿Qué pasa al suspenderla? Se recupera buena parte del peso perdido, como viste en la unidad 3 [9]. No lo suavices. El paciente tiene derecho a saberlo antes de empezar.',
      ],
    },
    {
      titulo: 'Las preguntas que se remiten',
      parrafos: [
        'El ovario poliquístico no está en ninguna de las dos fichas. La diabetes tipo 1 tampoco: la ficha dice que no se use [4]. Bajar unos kilos sin cumplir los criterios, tampoco. Son usos por fuera de lo aprobado.',
        'Hay estudios sobre varios de esos usos, y el médico puede preguntarte por ellos. Las asociaciones internacionales de asuntos médicos lo resumen así: ninguna persona de la industria puede promover un uso no aprobado. A una solicitud espontánea sí se responde, con información objetiva, equilibrada y documentada [2].',
        'Esa respuesta la da el área de información médica, no la visita. Allí trabajan en cinco pasos: definir la pregunta, buscar, evaluar la evidencia, sintetizar y compartir [3]. Tu parte es anotar bien la pregunta. Escribe lo que el médico dijo, sin mejorarlo.',
        'Tampoco provoques la pregunta. Decir «doctora, ¿ya vio lo que hace en el ovario poliquístico?» deja de ser una solicitud espontánea. Es promoción disfrazada.',
        'Un paciente concreto también se remite. Puedes decir qué dice la ficha. No puedes decir qué hacer con la señora de la cama 12.',
      ],
    },
    {
      titulo: 'Los límites que pone la norma',
      parrafos: [
        'El Decreto 334 de 2022 prohíbe divulgar información que no esté aprobada en el registro sanitario. También prohíbe las frases que crean falsas expectativas y desprestigiar a otros productos [10]. Con esas tres reglas puedes revisar casi cualquier frase, también las que dices de pie en un pasillo.',
        'La información debe incluir indicaciones, contraindicaciones, efectos adversos y advertencias [11]. Por eso una visita corta también habla de riesgos.',
        'Queda la última pregunta del pasillo. El decreto prohíbe la publicidad de los medicamentos con fórmula en mensajería instantánea y en redes sociales [10]. La respuesta a «mándamelo por WhatsApp» es no. Ofrece el impreso aprobado o el canal que autorice tu empresa.',
        'La Resolución 1896 admite algunas formas digitales, como un mensaje individual o una plataforma con clave [11]. Cómo se concilia con el decreto es una consulta para el área regulatoria. No la resuelvas en un pasillo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'La misma pregunta, dos respuestas',
      alt: 'Tabla que compara las respuestas de las dos fichas europeas de la liraglutida sobre dosis máxima, enfermedad renal, enfermedad hepática y criterio de suspensión.',
      columnas: ['Pregunta', 'Ficha de diabetes', 'Ficha de manejo del peso'],
      filas: [
        ['Dosis máxima al día', '1,8 mg', '3,0 mg'],
        ['Insuficiencia renal grave', 'Sin ajuste de dosis', 'No se recomienda'],
        ['Enfermedad renal terminal', 'No se recomienda', 'No se recomienda'],
        ['Insuficiencia hepática grave', 'No se recomienda', 'No se recomienda'],
        ['Regla para suspender en adultos', 'No la trae en la posología', 'Menos del 5 % de pérdida tras 12 semanas con 3 mg'],
      ],
      fuente: 'Fichas técnicas europeas de la liraglutida para diabetes [4] y para manejo del peso [5].',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Hemoglobina glicosilada frente a placebo',
      alt: 'Tres barras con la reducción de la hemoglobina glicosilada frente a placebo: tirzepatida 2,3 puntos, semaglutida 1,5 y liraglutida 1,2.',
      eje: 'Reducción en puntos porcentuales',
      barras: [
        { etiqueta: 'Tirzepatida', valor: 2.3, rotulo: '2,3', tono: 'normal' },
        { etiqueta: 'Semaglutida', valor: 1.5, rotulo: '1,5', tono: 'normal' },
        { etiqueta: 'Liraglutida', valor: 1.2, rotulo: '1,2', tono: 'normal' },
      ],
      nota: 'Es un metaanálisis en red en diabetes tipo 2. No reúne solo ensayos que las compararon entre sí.',
      fuente: 'Ren y otros, 2025 [7].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Antes de responder',
      alt: 'Flujo de tres preguntas para decidir si se responde, se remite o se corrige: si el uso está en el registro, si es sobre un paciente específico y si hay una fuente a la mano.',
      preguntas: [
        {
          pregunta: '¿La pregunta es sobre un uso que está en el registro?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Sigue con la próxima pregunta.', tono: 'bien', sigue: true },
            { cuando: 'No', hacer: 'Di que no está aprobado y remite la solicitud al área médica.', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Pide una conducta para un paciente específico?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Comparte lo que dice la ficha. La decisión es del médico.', tono: 'alerta' },
            { cuando: 'No', hacer: 'Sigue con la próxima pregunta.', tono: 'bien', sigue: true },
          ],
        },
        {
          pregunta: '¿Tienes la fuente a la mano?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Responde, con el beneficio y el riesgo, y muestra la fuente.', tono: 'bien' },
            { cuando: 'No', hacer: 'Di «no lo sé, lo averiguo» y fija una fecha para responder.', tono: 'normal' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'alerta',
      titulo: 'Tres filtros para cada frase',
      texto: '¿Está en el registro sanitario? ¿Promete más de lo que muestra la evidencia? ¿Desacredita a otro producto? Si falla uno, la frase no sale.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Un adulto tiene un índice de masa corporal de 28 y ninguna otra enfermedad. ¿Cumple la indicación de manejo del peso de la ficha europea?',
      opciones: [
        { texto: 'Sí, porque cualquier sobrepeso está incluido.', correcta: false, retro: 'Entre 27 y 30 se exige una enfermedad relacionada con el peso.' },
        { texto: 'No, le falta una enfermedad relacionada con el peso.', correcta: true, retro: 'Correcto. La ficha la exige entre 27 y 30 [5].' },
        { texto: 'Sí, pero solo si usa la dosis máxima de diabetes.', correcta: false, retro: 'Las dosis de una indicación no se usan para justificar la otra.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Te preguntan por la dosis en insuficiencia renal grave. ¿Qué necesitas saber antes de responder?',
      opciones: [
        { texto: 'Para cuál de las dos indicaciones se piensa usar.', correcta: true, retro: 'Correcto. Las dos fichas dan respuestas distintas.' },
        { texto: 'Cuántos pacientes atiende ese médico cada mes.', correcta: false, retro: 'Ese dato no cambia lo que dice la ficha.' },
        { texto: 'Qué otra marca de liraglutida ha formulado antes.', correcta: false, retro: 'La respuesta depende de la indicación, no de la marca previa.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'La endocrinóloga pregunta por el ovario poliquístico. ¿Qué respondes?',
      opciones: [
        { texto: 'Que funciona muy bien y que muchos colegas ya lo usan así.', correcta: false, retro: 'Eso promueve un uso no aprobado.' },
        { texto: 'Que no es un uso aprobado y que información médica le responderá.', correcta: true, retro: 'Correcto. La solicitud fue espontánea y se documenta [2].' },
        { texto: 'Que de ese tema está prohibido hablar con cualquier persona.', correcta: false, retro: 'A una solicitud espontánea se responde por el canal adecuado.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Compara antes de responder', texto: 'Abre la ficha de la semaglutida en el Vademécum. Anota dos diferencias con la liraglutida que un médico te podría preguntar.', boton: 'Ver la ficha', ruta: '/vademecum/semaglutida' },
    { titulo: 'Ensaya con un caso', texto: 'Resuelve el caso clínico de diabetes tipo 2. En cada decisión pregúntate qué podrías decir tú y qué le corresponde al médico.', boton: 'Ir al caso', ruta: '/casos-clinicos/diabetes-tipo-2' },
  ],
  ejemploResuelto: {
    titulo: 'Esteban ordena las cinco preguntas',
    enunciado: 'Esteban anota las preguntas de la endocrinóloga y decide qué hacer con cada una.',
    pasos: [
      { titulo: 'Ovario poliquístico', accion: 'Dice que no es un uso aprobado y registra la solicitud.', porque: 'La respuesta la da información médica, con evidencia equilibrada [2].' },
      { titulo: 'Dosis olvidada', accion: 'Responde con la regla de las 12 horas y muestra la ficha.', porque: 'Está en la posología de la ficha de manejo del peso [5].' },
      { titulo: 'Semaglutida', accion: 'Muestra las tres cifras del metaanálisis, incluida la que no lo favorece.', porque: 'Una comparación honesta trae el dato completo [7].' },
      { titulo: 'Falla renal', accion: 'Pregunta para qué indicación antes de contestar.', porque: 'Las dos fichas dan respuestas distintas [4,5].' },
      { titulo: 'WhatsApp', accion: 'Dice que no puede y ofrece el impreso aprobado.', porque: 'El decreto prohíbe esa publicidad en mensajería instantánea [10].' },
    ],
    conclusion: 'Respondió tres, remitió una y negó una. La endocrinóloga le dio cita para revisar la respuesta del área médica.',
  },
  practica: {
    titulo: 'Reescribe la frase',
    objetivo: [1, 4],
    enunciado: 'Encuentras esta frase en un borrador: «La liraglutida es la solución definitiva para bajar de peso, sin los riesgos de las nuevas moléculas».',
    preguntas: [
      '¿Qué falla en «solución definitiva»?',
      '¿Qué falla en «sin los riesgos de las nuevas moléculas»?',
      'Escribe una versión que sí podrías defender.',
    ],
    pistas: [
      'Recuerda qué pasa al suspender el tratamiento.',
      'Piensa en las advertencias de la propia ficha y en la regla sobre otros productos.',
      'Incluye a quién va dirigida, con qué se acompaña y un riesgo.',
    ],
    solucion: [
      'Crea una falsa expectativa. Al suspenderla se recupera buena parte del peso [9].',
      'Desacredita a otros sin prueba y oculta que la liraglutida también tiene advertencias [10].',
      'Por ejemplo: «En adultos que cumplen la indicación, junto con dieta y ejercicio, ayuda a perder peso. Las molestias digestivas son frecuentes, sobre todo al subir la dosis».',
    ],
  },
  caso: {
    titulo: 'El médico con prisa',
    objetivo: [3, 4],
    contexto: 'Un médico general te dice: «Tengo una paciente de 24 años, con peso normal, que quiere bajar cuatro kilos para su matrimonio. Dime la dosis y se la formulo ya».',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le das la dosis de inicio, porque él es quien firma la fórmula.', correcta: false, retro: 'Estarías facilitando un uso por fuera de la indicación.' },
      { texto: 'Le explicas que ese uso no está aprobado y le muestras los criterios de la indicación.', correcta: true, retro: 'Correcto. Informas el límite con la ficha en la mano y no opinas sobre la paciente [5].' },
      { texto: 'Le pides que lo consulte con otro visitador que tenga más experiencia.', correcta: false, retro: 'El límite no depende de quién responda.' },
    ],
  },
  errores: [
    { error: 'Responder una pregunta sin aclarar la indicación.', correccion: 'Pregunta si es para diabetes o para manejo del peso. Las fichas difieren.' },
    { error: 'Inventar una tabla de dosis equivalentes entre moléculas.', correccion: 'No existe una tabla oficial. Dilo así [8].' },
    { error: 'Sugerir un uso no aprobado para que el médico pregunte.', correccion: 'Eso es promoción. Solo se responde a solicitudes espontáneas [2].' },
    { error: 'Enviar una pieza por mensajería porque el médico la pidió.', correccion: 'La prohibición no depende de quién lo pida [10].' },
    { error: 'Decir «no sé» y no volver.', correccion: 'Fija una fecha y cumple. La respuesta pendiente es parte de la visita.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué exige la ficha europea de manejo del peso entre 27 y 30 de índice de masa corporal?', respuesta: 'Al menos una enfermedad relacionada con el peso.' },
    { objetivo: 2, pregunta: '¿Qué se hace si faltan menos de 12 horas para la próxima dosis?', respuesta: 'Se salta la dosis olvidada y se sigue con la siguiente, sin duplicar.' },
    { objetivo: 2, pregunta: '¿Se recomienda la liraglutida para manejo del peso en insuficiencia renal grave?', respuesta: 'No, según la ficha europea de esa indicación.' },
    { objetivo: 3, pregunta: '¿Quién responde una solicitud sobre un uso no aprobado?', respuesta: 'El área de información médica, con una respuesta equilibrada y documentada.' },
    { objetivo: 4, pregunta: '¿Se puede enviar publicidad de un medicamento con fórmula por mensajería instantánea?', respuesta: 'No. El Decreto 334 de 2022 lo prohíbe.' },
  ],
  resumen: [
    'La indicación se dice completa: enfermedad, población, condiciones y acompañamiento [4,5].',
    'Antes de responder, aclara para qué indicación es la pregunta.',
    'Un uso no aprobado no se promueve. La solicitud espontánea se remite al área médica [2].',
    'Lo que no está en el registro, lo que promete de más y lo que desacredita a otro no se dice [10].',
  ],
  referencias: [JINDIA, THERON, ALBANO, FICHA_DIABETES, FICHA_PESO, GORGOJO, REN, MAKUC, BUDINI, DEC334, RES1896],
  keywords: ['liraglutida', 'indicaciones aprobadas', 'uso fuera de indicación', 'información médica', 'Decreto 334 de 2022', 'preguntas frecuentes'],
};
