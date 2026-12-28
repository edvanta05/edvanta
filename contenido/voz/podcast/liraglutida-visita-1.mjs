/**
 * Guion de podcast de las clases de liraglutida-visita-1.
 *
 * No es la lectura en voz alta: es la misma clase contada. Solo usa datos que
 * ya están en la lectura (contenido/experiencias/liraglutida-visita-1), sin
 * agregar afirmaciones clínicas ni normativas.
 *
 * Cada parte lleva el `id` de la lectura que cuenta (partes-de-clase.js) y, en
 * `cubre`, las partes que resume. Así «Leer desde aquí» y «Escuchar» siguen en
 * el mismo punto aunque las palabras sean otras.
 *
 *   voz      quién habla: 'andrea' conduce, 'doctora' es el personaje
 *   texto    lo que se dice; entre [corchetes], la intención, que no se oye
 *   consultorio (en VOCES)  un eco leve, para distinguir al personaje
 *   pausa    segundos de silencio de voz después de la línea (sube la música)
 *   pista    música que entra con esa parte y sigue hasta la próxima
 *
 * `lectura` es la huella del texto escrito con el que se revisó el guion. Si
 * la clase cambia, el podcast no se publica hasta releerlo y poner la nueva.
 */
export const VOCES = {
  andrea: { nombre: 'Andrea', id: 'qHkrJuifPpn95wK3rm2A', estabilidad: 0.4 },
  doctora: { nombre: 'Laura', id: 'Pl8gaBI339vz0ZMPYu2b', estabilidad: 0.45, consultorio: true },
};

const A = (texto, pausa) => ({ voz: 'andrea', texto, ...(pausa ? { pausa } : {}) });
const D = (texto, pausa) => ({ voz: 'doctora', texto, ...(pausa ? { pausa } : {}) });

export const PODCAST = {
  'Introducción al curso: por qué la liraglutida exige un visitador bien formado': {
    lectura: 'c35bff3d2bd59a45',
    partes: [
      {
        id: 'bienvenida',
        lineas: [
          D('[interrupting] Perdón… [skeptical] ¿esta es la de diabetes, o la de bajar de peso?', 1.5),
          A('[softly] Silencio. [short pause] Esa pregunta, así de sencilla, dejó muda a una visitadora médica en pleno consultorio. [warm] Y hoy vamos a hacer que a vos no te pase.', 3.2),
          A('[cheerful] ¿Qué más, pues? Te doy la bienvenida al Curso de liraglutida para visitadores médicos, de Edvanta. [warm] Servite un tintico, ponete los audífonos… y vení te cuento.', 0.9),
        ],
        pista: 'calida',
        cortina: 1,
      },
      {
        id: 'objetivo', cubre: ['objetivos'],
        lineas: [
          A('[playful] Te propongo un trato. Vos me regalás unos minutos, y al final vas a poder responder tres preguntas que un médico te puede hacer cualquier día. [confident] Qué es la liraglutida, y por qué dura lo que dura. Cuáles son sus dos usos, que no llevan la misma dosis. Y qué podés decir, y qué no, según la norma colombiana. [mischievously] Y en el camino, yo también te voy a preguntar a vos. Así que… ¡pilas!', 1),
        ],
      },
      {
        id: 'situacion',
        lineas: [
          A('[storytelling] Te presento a Daniela, la protagonista de nuestro caso. Lleva dos semanas como visitadora en Bogotá. Llega donde una endocrinóloga con su folleto de liraglutida en la mano y el discurso bien aprendido. La doctora la escucha un minuto. [short pause] Uno. [dramatic] Y arranca.', 0.35),
          D('[direct] ¿Es la de diabetes, o la de bajar de peso?', 0.3),
          A('[tense] Primera.', 0.3),
          D('[concerned] Una paciente me dijo que la consigue más barata por internet. ¿Eso es seguro?', 0.3),
          A('[tense] Segunda.', 0.3),
          D('[firm] Y si me va a hablar de eficacia… ¿me trae el estudio completo?', 0.4),
          A('[exhales] Tercera. ¿Y Daniela? Nada. Ni una sola. [compassionate] Y no es que sea mala para su trabajo. Es que ella se aprendió un folleto… y la doctora le preguntó por la ciencia. [determined] Vamos a arreglar eso, pregunta por pregunta.', 2.4),
        ],
      },
      {
        id: 's1.0',
        lineas: [
          A('[curious] Arranquemos por una hormona que vos ya tenés en el cuerpo. Se llama GLP-1. La producen, entre otras, unas células del intestino, y sale cuando comés. [dramatic] ¿El problema? Que no dura nada. Uno o dos minutos. Lo que se demora un semáforo en cambiar. Llega una enzima, la DPP-4, la degrada… [playful] y chao efecto.', 0.5),
        ],
      },
      {
        id: 's1.1',
        lineas: [
          A('[intrigued] Entonces la ciencia se hizo una muy buena pregunta: ¿y si hacemos una versión que esa enzima no dañe tan fácil? [excited] De ahí nacieron los agonistas del receptor de GLP-1. Y la liraglutida es uno de ellos. Es casi igual a la hormona original, pero con un añadido: una cadena de ácido graso. [warm] Pensá en esa cadena como un gancho. Con ese gancho, la molécula se cuelga de la albúmina, una proteína que viaja por la sangre.', 0.5),
        ],
      },
      {
        id: 's1.2',
        lineas: [
          A('[curious] ¿Y eso para qué sirve? [short pause] Para durar. De cada cien partes de liraglutida, apenas una o dos andan sueltas: esas son las que trabajan. Las demás van agarradas de la albúmina, que funciona como una bodega. [impressed] ¿Resultado? Pasamos de una hormona que actúa uno o dos minutos… a un medicamento con una vida media de unas trece horas. Por eso basta una inyección al día. [emphatic] Guardá esta frase, que en una visita vale oro: el gancho la pega a la albúmina, y la albúmina la hace durar.', 0.7),
        ],
      },
      {
        id: 's1.3', cubre: ['i1'],
        lineas: [
          A('[curious] ¿Y qué hace en el cuerpo? Tres cosas para bajar la glucosa. Una: estimula la insulina, pero solo cuando la glucosa está alta. Dos: frena el glucagón cuando está de más. Y tres: hace que el estómago se vacíe más despacio. [intrigued] Pero ojo, que su receptor no está solo en el páncreas. También está en el cerebro, en el corazón, en los riñones. [warm] Así que no te sorprendás si un médico te pregunta por el apetito o por el pulso, y no solo por el azúcar.', 2.6),
        ],
      },
      {
        id: 's2.0',
        lineas: [
          A('[engaged] Listo. Ya sabemos qué es. Ahora sí, la primera pregunta de la doctora.', 0.3),
          D('[direct] ¿Es la de diabetes, o la de bajar de peso?', 0.4),
          A('[confident] Son dos usos… con dos esquemas de dosis. [slowly] En diabetes tipo 2 se empieza con 0,6 mg, una vez al día. Después de una semana se sube a 1,2 mg. Y si la glucosa no se controla, se puede llegar a 1,8 mg. Ese es el tope en diabetes: uno coma ocho.', 0.5),
        ],
      },
      {
        id: 's2.1', cubre: ['f0', 'f1'],
        lineas: [
          A('[confident] En el manejo del peso se empieza igual, con 0,6 mg. Pero se suben 0,6 mg cada semana, hasta llegar a 3 mg al día. Y si la persona no tolera los tres, el tratamiento se suspende. [playful] Decilo conmigo: diabetes, uno coma ocho… peso, tres. [warm] Un detalle más: esa dosis de tres se aprobó en Estados Unidos en 2014 y en Europa en 2015. En Colombia, lo que podés afirmar de cada producto depende de su registro sanitario. Eso lo vemos en la unidad dos.', 0.5),
        ],
      },
      {
        id: 's2.2',
        lineas: [
          A('[curious] ¿Y por qué no arrancar de una con la dosis completa? [wincing] Porque el estómago pasa la cuenta de cobro. Las náuseas y el vómito son frecuentes, sobre todo al empezar o al subir la dosis. Por eso se va pasito a pasito, para que el cuerpo se acostumbre. Eso se llama titulación.', 0.7),
        ],
      },
      {
        id: 's2.3',
        lineas: [
          A('[thoughtful] Ahora, la doctora también pidió el estudio completo. Vamos con uno. [confident] 564 adultos con obesidad. Todos con dieta y más actividad física. Con 3 mg perdieron, en promedio, 7,2 kilos. Con placebo, 2,8 kilos. [confidential] ¿Notaste lo que hice? Te di el resultado del medicamento, el del placebo, y te conté que todos hicieron dieta y se movieron más. [firm] Así se cuenta un estudio. Si solo decís «siete kilos»… estás contando media película.', 0.9),
        ],
      },
      {
        id: 's2.4',
        lineas: [
          A('[mischievously] Y ahora te pregunto yo. ¿Cuál es la dosis máxima de liraglutida en diabetes tipo 2? [short pause] Te doy tres segundos.', 3.6),
          A('[cheerful] 1,8 mg al día. Si dijiste tres, tranquilidad: ese es el esquema del peso. [serious] Pero mirá por qué importa: confundir los dos esquemas es un error de medicación. Cada vez que hablés de una dosis, decí para qué uso es.', 2.6),
        ],
      },
      {
        id: 's3.0', pista: 'curiosa',
        lineas: [
          A('[serious] Segunda pregunta. Y esta es delicada.', 0.4),
          D('[concerned] Una paciente me dijo que la consigue más barata por internet. ¿Eso es seguro?', 0.6),
          A('[thoughtful] Para responderla, primero hay que entender por qué tanta gente la está buscando. En diciembre de 2025, la Organización Mundial de la Salud publicó su primera guía sobre estas terapias para la obesidad: una enfermedad crónica que afecta a más de mil millones de personas. Y ahí está la liraglutida, al lado de la semaglutida y la tirzepatida.', 0.5),
        ],
      },
      {
        id: 's3.1',
        lineas: [
          A('[measured] Eso sí: es una recomendación condicional. Uso a largo plazo, en adultos, y no en mujeres embarazadas. ¿Y por qué condicional? Porque todavía faltan datos a largo plazo, porque cuesta, y porque no le llega a todo el mundo por igual. Además, la guía propone acompañarla con un programa de alimentación saludable y actividad física.', 0.5),
        ],
      },
      {
        id: 's3.2',
        lineas: [
          A('[emphatic] El medicamento solo no resuelve la obesidad. Y tampoco alcanza para todos: según la OMS, en 2030 estas terapias llegarían a menos del 10 % de quienes podrían beneficiarse.', 0.6),
        ],
      },
      {
        id: 's3.3',
        lineas: [
          A('[serious] Y cuando mucha gente busca algo que no alcanza… aparecen los falsificadores. En junio de 2024, la OMS alertó sobre tres lotes falsificados de semaglutida, un medicamento del mismo grupo. Aparecieron en Brasil, en el Reino Unido y en Estados Unidos. [whispers] ¿Y qué puede haber dentro de una pluma falsa? [short pause] [serious] Puede no traer el medicamento. O puede traer otro que nadie declaró… como insulina.', 1.1),
        ],
      },
      {
        id: 's3.4', cubre: ['f2'],
        lineas: [
          A('[confident] Entonces, ¿qué le respondés a la doctora? Que la OMS aconseja comprar estos medicamentos solo con fórmula médica y en sitios autorizados, revisar el empaque y la fecha de vencimiento, y guardar las plumas en la nevera. [serious] Y si un médico te cuenta que una paciente se puso una pluma comprada por internet, y está temblorosa y sudando, nunca digás «eso es normal». Mencioná la alerta, sugerí que valoren a la paciente cuanto antes, y reportá el caso.', 2.6),
        ],
      },
      {
        id: 's4.0', pista: 'calida',
        lineas: [
          A('[exhales] Respirá, que lo más duro ya pasó. [warm] Ya tenemos la ciencia. Ahora viene lo que te cuida a vos: la norma. [confident] La liraglutida se vende con fórmula médica. Y en Colombia, su publicidad va solo para los profesionales que la pueden formular. [firm] Ni redes sociales, ni mensajería instantánea, ni medios masivos.', 0.6),
        ],
      },
      {
        id: 's4.1',
        lineas: [
          A('[storytelling] Imaginate esto. El gerente regional, emocionado, propone mandarles a todos los médicos una imagen por WhatsApp que dice: [exaggerated announcer voice] «¡Liraglutida! ¡Baja de peso sin esfuerzo! ¡Pídala ya!». [amused] ¿Qué le ves de malo? Pensalo un momentico.', 3.4),
          A('[confident] Uno, el canal: esa publicidad está prohibida por mensajería instantánea. Dos, el contenido: no trae contraindicaciones, ni efectos adversos, ni advertencias. Y tres, la promesa: eso de «sin esfuerzo» crea falsas expectativas. [chuckles] Tres faltas en una sola imagen. No es poquito.', 0.7),
        ],
      },
      {
        id: 's4.2',
        lineas: [
          A('[helpful] ¿Y entonces, qué sí se puede? La Resolución 1896 de 2023 señala tres caminos. Algo digital e individual, como un correo. Una plataforma con clave y validación del acceso. O un impreso, entregado solo a quienes pueden formular. [warm] Y si un canal te deja con la duda, no decidás por tu cuenta: preguntale al área regulatoria de tu empresa.', 0.7),
        ],
      },
      {
        id: 's4.3', cubre: ['f3'],
        lineas: [
          A('[engaged] Antes de usar cualquier material, hacete tres preguntas. ¿Va solo para quien puede formular? ¿Trae la información completa, con lo bueno, con los riesgos y con bibliografía? ¿Y todo está aprobado en el registro sanitario? [firm] Si una sola respuesta es no… ese material no sale del maletín.', 0.8),
        ],
      },
      {
        id: 's4.4',
        lineas: [
          A('[thoughtful] ¿Y por qué tanta exigencia? Porque lo que vos decís, pesa. Una revisión Cochrane de 2026 reunió 93 estudios. Encontró que la publicidad y la educación de la industria probablemente aumentan las prescripciones, y que quizá las vuelven menos adecuadas y más costosas. [warm] Detrás de cada fórmula hay una persona. Por eso hay que ser exactos.', 2.8),
        ],
      },
      {
        id: 's5.2', cubre: ['s5.0', 's5.1'],
        lineas: [
          A('[storytelling] Una semana después, Daniela vuelve al consultorio. Saluda, respira hondo… y la doctora no perdona.', 0.4),
          D('[testing] A ver, Daniela. ¿La de diabetes, o la de bajar de peso?', 0.4),
          A('[warm] Y Daniela le contesta: [confident] «Son dos usos, doctora, con dos esquemas. Hasta 1,8 mg en diabetes tipo 2, y 3 mg en manejo del peso. Los dos empiezan en 0,6 mg y suben poco a poco».', 0.4),
          D('[curious] ¿Y la que venden por internet?', 0.4),
          A('[confident] «Solo con fórmula y en sitios autorizados, doctora. La OMS ya alertó sobre plumas falsificadas. Y aquí le dejo la información completa: indicaciones, riesgos y bibliografía».', 0.7),
          D('[pleasantly surprised] Muy bien… [warm] Siéntese, Daniela. Cuénteme más.', 0.9),
          A('[warm] Eso vale más que una firma en la planilla. [short pause] Se llama credibilidad. ¿Y sabés por qué funcionó? Porque Daniela no sonó a venta. Sonó a medicina.', 2.4),
        ],
      },
      {
        id: 'resumen',
        lineas: [
          A('[upbeat] Llevate cuatro ideas. Uno: la liraglutida actúa como el GLP-1, pero va colgada de la albúmina. Por eso basta una inyección al día. Dos: tiene dos esquemas. En diabetes tipo 2, hasta 1,8 mg al día. En manejo del peso, 3 mg al día. Y siempre subiendo poco a poco. Tres: con fórmula y en sitios autorizados, porque hay falsificaciones. Y cuatro: su publicidad va solo para quien puede formular, completa y dentro del registro sanitario.', 0.7),
          A('[playful] Y te dejo un reto para hoy. Contale a alguien, en un minuto y con tus palabras, la historia del gancho y la albúmina. Si te entiende… es que ya te la sabés. [confident] Las tablas y las fuentes están en la lectura de esta clase. [intrigued] Y en la próxima, vamos a mirar la diabetes y la obesidad con los ojos del médico: qué es lo que llega a su consulta, todos los días. [cheerful] Allá nos encontramos. ¡Hágale, pues!', 0.6),
        ],
        cierre: true,
      },
    ],
  },
};
