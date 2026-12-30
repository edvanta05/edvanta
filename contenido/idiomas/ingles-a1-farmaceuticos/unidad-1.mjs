/**
 * Inglés A1 para químicos farmacéuticos · Unidad 1: Nice to meet you.
 *
 * Cada clase sigue la metodología de docs/aula/METODOLOGIA-INGLES.md:
 * ocho momentos, 45 minutos, y tres repasos cortos después. Este archivo es
 * la fuente única: de aquí salen el documento de revisión, las grabaciones,
 * el video y la práctica del aula.
 *
 * Inglés de Estados Unidos. Las guías de sonido son una ayuda para quien
 * habla español, no una transcripción fonética; siempre van con el audio.
 */

/** Los ocho momentos de toda clase. `parte`: la de Nation a la que suma. */
export const MOMENTOS = [
  { id: 'recuerda', nombre: 'Recuerda y prueba', min: 3, parte: 'fluidez' },
  { id: 'escucha', nombre: 'Escucha para entender', min: 8, parte: 'escuchar' },
  { id: 'frases', nombre: 'Mira las frases', min: 5, parte: 'lengua' },
  { id: 'sonido', nombre: 'Afina el oído y la voz', min: 6, parte: 'lengua' },
  { id: 'guiada', nombre: 'Practica con ayuda', min: 4, parte: 'hablar' },
  { id: 'conversa', nombre: 'Conversa con la tutora', min: 8, parte: 'hablar' },
  { id: 'vueltas', nombre: 'Tres vueltas', min: 8, parte: 'fluidez' },
  { id: 'otra', nombre: 'Otra escena', min: 3, parte: 'escuchar' },
];

export const UNIDAD = {
  numero: 1,
  titulo: 'Nice to meet you',
  meta: 'Al terminar la unidad recibes a una persona de otro país en tu trabajo: te presentas, presentas a un colega, confirmas nombres y números y la acompañas a entrar.',
};

export const CLASES = [
  {
    n: 1, titulo: "Hi, I'm a pharmacist", es: 'Preséntate en tu trabajo',
    puedo: ['Decir mi nombre, mi profesión, mi área y mi país.', "Entender y responder: What's your name?, What do you do?, Where are you from?"],
    recuerda: 'Es la primera clase: graba 30 segundos presentándote en inglés como te salga. No se califica. En la clase 6 lo vuelves a grabar y comparas.',
    escena: 'Laura llega a una reunión y conoce a Daniel, un gerente de calidad que viene de Estados Unidos.',
    dialogo: [
      ['Daniel', "Good morning! I'm Daniel. What's your name?", '¡Buenos días! Soy Daniel. ¿Cómo te llamas?'],
      ['Laura', "Hi, Daniel. I'm Laura. Nice to meet you.", 'Hola, Daniel. Soy Laura. Mucho gusto.'],
      ['Daniel', 'Nice to meet you too, Laura. What do you do?', 'Igualmente, Laura. ¿A qué te dedicas?'],
      ['Laura', "I'm a pharmacist. I work in quality control.", 'Soy química farmacéutica. Trabajo en control de calidad.'],
      ['Daniel', 'Great! Where are you from?', '¡Qué bien! ¿De dónde eres?'],
      ['Laura', "I'm from Colombia.", 'Soy de Colombia.'],
    ],
    preguntas: [['¿En qué área trabaja Laura?', 'En control de calidad.'], ['¿Qué quiere saber Daniel con «What do you do?»', 'A qué se dedica.'], ['¿De dónde es Laura?', 'De Colombia.']],
    frases: [
      ["Hi, I'm Laura.", 'Hola, soy Laura.', 'aim LÓ-ra'],
      ["I'm a pharmacist.", 'Soy químico farmacéutico.', 'aim a FÁR-ma-sist'],
      ['I work in quality control.', 'Trabajo en control de calidad.', 'ai uérk in KUÁ-li-ti con-TRÓUL'],
      ["I'm from Colombia.", 'Soy de Colombia.', 'aim from co-LÁM-bia'],
      ['Nice to meet you.', 'Mucho gusto.', 'nais tu MÍIT iu'],
    ],
    cambia: ['quality assurance: aseguramiento de la calidad', 'regulatory affairs: asuntos regulatorios', 'production: producción', 'a hospital: un hospital', 'a pharmacy: una farmacia'],
    fijate: { regla: 'La profesión lleva a.', mal: "I'm pharmacist.", bien: "I'm a pharmacist.", porque: 'En español decimos «soy farmacéutica», sin «una». En inglés esa palabra no puede faltar.' },
    sonido: {
      oido: 'Oyes una de las dos y dices cuál fue.',
      pares: [['work', 'walk', 'trabajar / caminar'], ["I'm", 'I', 'soy / yo'], ['from', 'form', 'de / formulario']],
      voz: 'La fuerza de la palabra: PHAR-ma-cist, QUA-li-ty, con-TROL. PH suena como F.',
    },
    guiada: [
      ['Completa: I’m ___ pharmacist.', 'a'], ['Completa: I work ___ production.', 'in'], ['Completa: I’m ___ Colombia.', 'from'],
      ['Ordena: do / What / do / you / ?', 'What do you do?'], ['Te dicen: Nice to meet you. Respondes:', 'Nice to meet you too.'],
    ],
    conversa: [
      ["Hi! I'm Megan. What's your name?", "I'm …"], ['Nice to meet you! What do you do?', "I'm a …"], ['Great! Where do you work?', 'I work in …'],
      ['And where are you from?', "I'm from …"], ['Thank you! Nice to meet you.', 'Nice to meet you too.'],
    ],
    vueltas: ['Te presentas a Daniel, con las frases a la vista.', 'Te presentas a una auditora, solo con cuatro dibujos: nombre, profesión, área y país.', 'Te presentas en una reunión en línea, sin ayuda y en menos de 20 segundos.'],
    otra: {
      escena: 'Dos personas se conocen en un congreso.',
      dialogo: [['Tom', "Hi! I'm Tom. I'm from Canada."], ['Ana', "Hi, Tom. I'm Ana. I'm from Peru."], ['Tom', 'What do you do, Ana?'], ['Ana', "I'm a pharmacist. I work in a hospital."]],
      pregunta: ['¿Dónde trabaja Ana?', 'En un hospital.'],
    },
    tarea: 'Escribe tu presentación en cinco frases y grábala leyéndola una vez y diciéndola de memoria otra.',
    repaso: [['¿Cómo te llamas?', "What's your name?"], ['Soy química farmacéutica.', "I'm a pharmacist."], ['Trabajo en control de calidad.', 'I work in quality control.'], ['¿De dónde eres?', 'Where are you from?'], ['Mucho gusto.', 'Nice to meet you.']],
  },
  {
    n: 2, titulo: 'How do you spell that?', es: 'Deletrea tu nombre y pide que repitan',
    puedo: ['Deletrear mi nombre, mi apellido y mi correo.', 'Pedir que repitan o hablen más despacio cuando no entiendo.'],
    recuerda: 'Sin mirar: preséntate con las cinco frases de la clase 1. Después intenta deletrear tu apellido en inglés.',
    escena: 'Laura llega a la recepción de una planta. Emma le hace la escarapela de visitante.',
    dialogo: [
      ['Emma', "Good morning. What's your name, please?", 'Buenos días. ¿Su nombre, por favor?'],
      ['Laura', "I'm Laura Gómez.", 'Soy Laura Gómez.'],
      ['Emma', 'Sorry, can you repeat that, please?', 'Disculpe, ¿puede repetirlo, por favor?'],
      ['Laura', 'Laura Gómez.', 'Laura Gómez.'],
      ['Emma', 'How do you spell your last name?', '¿Cómo se deletrea su apellido?'],
      ['Laura', 'G-O-M-E-Z.', 'G-O-M-E-Z.'],
      ['Emma', "Thank you. What's your email?", 'Gracias. ¿Cuál es su correo?'],
      ['Laura', "It's laura at example dot com.", 'Es laura@example.com.'],
      ['Emma', "Great. Here's your badge.", 'Perfecto. Aquí tiene su escarapela.'],
    ],
    preguntas: [['¿Qué pide Emma que Laura repita?', 'Su nombre.'], ['¿Qué deletrea Laura?', 'Su apellido.'], ['¿Qué recibe al final?', 'Su escarapela (badge).']],
    frases: [
      ['Can you repeat that, please?', '¿Puede repetirlo, por favor?', 'can iu ri-PÍIT dat, plíis'],
      ['How do you spell that?', '¿Cómo se deletrea?', 'jau du iu SPÉL dat'],
      ['My last name is Gómez.', 'Mi apellido es Gómez.', 'mai LAST neim is GÓU-mes'],
      ["What's your email?", '¿Cuál es tu correo?', 'uáts ior ÍI-meil'],
      ['Can you speak slowly, please?', '¿Puede hablar despacio, por favor?', 'can iu spíik SLÓU-li, plíis'],
    ],
    cambia: ['first name: nombre', 'last name: apellido', 'at: arroba', 'dot: punto', 'company: empresa'],
    fijate: { regla: 'my es «mi»; your es «tu» o «su».', mal: "What's you name?", bien: "What's your name?", porque: 'you es la persona; your es lo que le pertenece. Your sirve para tutear y para tratar de usted.' },
    sonido: {
      oido: 'Oyes una letra y dices cuál fue. Son las que más se confunden al venir del español.',
      pares: [['A «ei»', 'E «i»', ''], ['E «i»', 'I «ai»', ''], ['G «yi»', 'J «yei»', '']],
      voz: 'Deletrea despacio, con una pausa entre letras. Si dudan, da un ejemplo: G, as in glucose.',
    },
    guiada: [
      ['Deletrea en voz alta: QUALITY', 'Q-U-A-L-I-T-Y'], ['Escribe el correo que oyes: ana at example dot com', 'ana@example.com'],
      ['Completa: How do you ___ your last name?', 'spell'], ['No entendiste. ¿Qué dices?', 'Can you repeat that, please?'], ['Corrige: What’s you email?', "What's your email?"],
    ],
    conversa: [
      ["Good morning! What's your name, please?", "I'm …"], ['Sorry, can you repeat that, please?', 'Repites tu nombre completo.'], ['How do you spell your last name?', 'Deletreas tu apellido.'],
      ["Thank you. What's your email?", "It's … at … dot com."], ["Great. Here's your badge.", 'Thank you.'],
    ],
    vueltas: ['Das tus datos a Emma, con el abecedario a la vista.', 'Los das por teléfono: ella no te ve y pide que repitas.', 'Cambian los papeles: tú preguntas y anotas los datos de un visitante.'],
    otra: {
      escena: 'Una llamada para inscribirse a un curso.',
      dialogo: [['Mark', 'How do you spell your first name?'], ['Jairo', 'J-A-I-R-O.'], ['Mark', 'Can you speak slowly, please?'], ['Jairo', 'Of course. J, A, I, R, O.']],
      pregunta: ['¿Qué le piden a Jairo la segunda vez?', 'Que hable despacio.'],
    },
    tarea: 'Graba tu nombre, tu apellido y un correo inventado, deletreados. Escúchate y escribe lo que oyes: ¿coincide?',
    repaso: [['¿Puede repetirlo, por favor?', 'Can you repeat that, please?'], ['¿Cómo se deletrea?', 'How do you spell that?'], ['Mi apellido es…', 'My last name is…'], ['¿Cuál es tu correo?', "What's your email?"], ['De la clase 1: ¿A qué te dedicas?', 'What do you do?']],
  },
  {
    n: 3, titulo: 'This is my colleague', es: 'Presenta a otra persona',
    puedo: ['Presentar a un colega: su nombre, su profesión y su área.', 'Hacer una pregunta para seguir la conversación.'],
    recuerda: 'Sin mirar: pide que repitan, deletrea tu apellido y di tu área. Después intenta presentar a un compañero.',
    escena: 'Daniel presenta a Grace. Laura viene con Andrés, un químico del laboratorio.',
    dialogo: [
      ['Daniel', "Laura, this is Grace. She's a pharmacist too.", 'Laura, ella es Grace. También es química farmacéutica.'],
      ['Laura', 'Hi, Grace. Nice to meet you. Where do you work?', 'Hola, Grace. Mucho gusto. ¿Dónde trabajas?'],
      ['Grace', 'I work in regulatory affairs.', 'Trabajo en asuntos regulatorios.'],
      ['Laura', "This is my colleague, Andrés. He's a chemist. He works in the lab.", 'Él es mi colega, Andrés. Es químico. Trabaja en el laboratorio.'],
      ['Grace', 'Hi, Andrés. Where are you from?', 'Hola, Andrés. ¿De dónde eres?'],
      ['Andrés', "I'm from Colombia too.", 'Yo también soy de Colombia.'],
    ],
    preguntas: [['¿En qué área trabaja Grace?', 'En asuntos regulatorios.'], ['¿Qué hace Andrés?', 'Es químico; trabaja en el laboratorio.'], ['¿Quiénes son de Colombia?', 'Laura y Andrés.']],
    frases: [
      ['This is my colleague, Andrés.', 'Él es mi colega, Andrés.', 'dis is mai CÓ-lig'],
      ["She's a pharmacist.", 'Ella es química farmacéutica.', 'shíis a FÁR-ma-sist'],
      ["He's a chemist.", 'Él es químico.', 'jíis a KÉ-mist'],
      ['He works in the lab.', 'Trabaja en el laboratorio.', 'ji uérks in de LAB'],
      ['Where do you work?', '¿Dónde trabajas?', 'uér du iu uérk'],
    ],
    cambia: ['a chemist: un químico', 'a lab technician: un técnico de laboratorio', 'a supervisor: un supervisor', 'a nurse: una enfermera', 'my manager: mi jefe'],
    fijate: { regla: 'he o she siempre va, y el verbo lleva s.', mal: 'Is a chemist. Work in the lab.', bien: "He's a chemist. He works in the lab.", porque: 'En español podemos callar «él» o «ella». En inglés no se puede, y con he y she se dice works.' },
    sonido: {
      oido: 'Oyes una de las dos y dices cuál fue.',
      pares: [["he's", "she's", 'él es / ella es'], ['work', 'works', 'trabajo / trabaja'], ['his', 'is', 'su (de él) / es']],
      voz: 'La s final se oye: works. La h de he es suave, como un suspiro, no como nuestra j.',
    },
    guiada: [
      ['Completa (Grace): ___ a pharmacist.', "She's"], ['Completa (Andrés): He ___ in the lab.', 'works'], ['Completa: This is ___ colleague.', 'my'],
      ['Corrige: Is a nurse.', "She's a nurse. / He's a nurse."], ['Pregunta a Grace dónde trabaja.', 'Where do you work, Grace?'],
    ],
    conversa: [
      ["Hi again! Who's this?", 'This is my colleague, …'], ['Nice! What does he do? / What does she do?', "He's a … / She's a …"], ['Where does he work? / Where does she work?', 'He works in … / She works in …'],
      ['And you? Where do you work?', 'I work in …'], ['Thank you! It was nice to meet you both.', 'Nice to meet you too.'],
    ],
    vueltas: ['Presentas a Andrés, con sus datos a la vista.', 'Presentas a una compañera real (o inventada), solo con tres palabras clave.', 'Presentas a dos personas seguidas, sin ayuda y en menos de 30 segundos.'],
    otra: {
      escena: 'Un recorrido por la planta.',
      dialogo: [['Guide', "This is Marta. She's a supervisor."], ['Guide', 'She works in production.'], ['Guide', "And this is Leo. He's a technician."], ['Guide', 'He works in quality assurance.']],
      pregunta: ['¿Quién trabaja en producción?', 'Marta.'],
    },
    tarea: 'Graba la presentación de dos compañeros (con nombres inventados si prefieres): quién es, qué hace y en qué área trabaja.',
    repaso: [['Él es mi colega.', 'This is my colleague.'], ['Ella es química farmacéutica.', "She's a pharmacist."], ['Él trabaja en el laboratorio.', 'He works in the lab.'], ['¿Dónde trabajas?', 'Where do you work?'], ['De la clase 2: ¿Puede repetirlo?', 'Can you repeat that, please?']],
  },
  {
    n: 4, titulo: 'Fifteen or fifty?', es: 'Di y confirma números',
    puedo: ['Entender y decir números de 0 a 100, extensiones y números de lote.', 'Confirmar un número cifra por cifra para no equivocarme.'],
    recuerda: 'Sin mirar: presenta a un compañero y deletrea su apellido. Después cuenta en inglés hasta donde llegues.',
    escena: 'Daniel llama a Laura para confirmar un despacho.',
    dialogo: [
      ['Daniel', "Hi, Laura. What's the lot number?", 'Hola, Laura. ¿Cuál es el número de lote?'],
      ['Laura', "It's B, four, zero, seven.", 'Es B, cuatro, cero, siete.'],
      ['Daniel', 'B, four, one, seven?', '¿B, cuatro, uno, siete?'],
      ['Laura', 'No. B, four, zero, seven.', 'No. B, cuatro, cero, siete.'],
      ['Daniel', 'Thank you. How many boxes?', 'Gracias. ¿Cuántas cajas?'],
      ['Laura', 'Fifteen boxes.', 'Quince cajas.'],
      ['Daniel', 'Fifty?', '¿Cincuenta?'],
      ['Laura', 'No, fifteen. One, five.', 'No, quince. Uno, cinco.'],
      ['Daniel', "Fifteen. Great. What's your extension?", 'Quince. Perfecto. ¿Cuál es tu extensión?'],
      ['Laura', "It's three, zero.", 'Es tres, cero.'],
    ],
    preguntas: [['¿Cuál es el número de lote?', 'B407.'], ['¿Cuántas cajas son?', 'Quince.'], ['¿Qué hace Laura cuando Daniel entiende cincuenta?', 'Corrige y dice las cifras: one, five.']],
    frases: [
      ["What's the lot number?", '¿Cuál es el número de lote?', 'uáts de LÁT nám-ber'],
      ["It's B, four, zero, seven.", 'Es B, cuatro, cero, siete.', 'its bíi, for, SÍ-rou, SÉ-ven'],
      ['How many boxes?', '¿Cuántas cajas?', 'jau mé-ni BÁC-ses'],
      ['Fifteen. One, five.', 'Quince. Uno, cinco.', 'fif-TÍIN. uán, faiv'],
      ["What's your extension?", '¿Cuál es tu extensión?', 'uáts ior ex-TÉN-shon'],
    ],
    cambia: ['batch number: también es número de lote', 'units: unidades', 'bottles: frascos', 'tablets: tabletas', 'samples: muestras'],
    fijate: { regla: 'De dos en adelante, el objeto lleva s o es.', mal: 'Fifteen box.', bien: 'Fifteen boxes.', porque: 'Es como en español, pero al oído es fácil perder la terminación: one box, two boxes.' },
    sonido: {
      oido: 'Oyes un número y dices cuál fue. Confundirlos cambia un despacho.',
      pares: [['thirteen', 'thirty', '13 / 30'], ['fifteen', 'fifty', '15 / 50'], ['eighteen', 'eighty', '18 / 80']],
      voz: 'En los que terminan en -teen la fuerza va al final: fif-TEEN. En los que terminan en -ty va al principio: FIF-ty. Ante la duda, di las cifras.',
    },
    guiada: [
      ['Di en voz alta: 13, 30, 16, 60', 'thirteen, thirty, sixteen, sixty'], ['Escribe el lote que oyes: C, nine, zero, two', 'C902'], ['Completa: How ___ boxes?', 'many'],
      ['Corrige: Twenty tablet.', 'Twenty tablets.'], ['Oyen «ninety», pero son diecinueve. ¿Qué dices?', 'No, nineteen. One, nine.'],
    ],
    conversa: [
      ["Hi! What's the lot number, please?", "It's …"], ['Can you repeat that, please?', 'Lo repites cifra por cifra.'], ['Thank you. How many boxes?', 'Fourteen boxes.'],
      ['Forty?', 'No, fourteen. One, four.'], ["Great. What's your extension?", "It's …"],
    ],
    vueltas: ['Dictas tres números de lote, con el texto a la vista.', 'Dictas otros tres mientras la tutora entiende mal uno: tú corriges.', 'Cambian los papeles: tú preguntas, anotas y confirmas.'],
    otra: {
      escena: 'Un mensaje de voz del almacén.',
      dialogo: [['Voice', 'Hello. This is Sam.'], ['Voice', 'The lot number is D, one, eight, five.'], ['Voice', 'Sixteen bottles. One, six.'], ['Voice', 'My extension is two, four. Thank you.']],
      pregunta: ['¿Cuántos frascos son?', 'Dieciséis.'],
    },
    tarea: 'Graba un mensaje de voz con un lote inventado, una cantidad y tu extensión. Di la cantidad y luego sus cifras.',
    repaso: [['¿Cuál es el número de lote?', "What's the lot number?"], ['¿Cuántas cajas?', 'How many boxes?'], ['Quince. Uno, cinco.', 'Fifteen. One, five.'], ['¿Cuál es tu extensión?', "What's your extension?"], ['De la clase 3: Ella trabaja en producción.', 'She works in production.']],
  },
  {
    n: 5, titulo: 'Welcome to our lab', es: 'Recibe a una visita',
    puedo: ['Recibir a una visita, pedirle que firme y guiarla.', 'Usar please, Ms., Mr. y Dr. para ser cortés.'],
    recuerda: 'Sin mirar: di un número de lote y confírmalo por cifras. Después intenta decirle a alguien que entre y firme.',
    escena: 'Susan Carter, auditora, llega al laboratorio. Laura la recibe.',
    dialogo: [
      ['Laura', 'Good morning! Welcome to our lab.', '¡Buenos días! Bienvenida a nuestro laboratorio.'],
      ['Susan', "Good morning. I'm Susan Carter. I'm an auditor.", 'Buenos días. Soy Susan Carter. Soy auditora.'],
      ['Laura', "Nice to meet you, Ms. Carter. I'm Laura Gómez. I'm a pharmacist here.", 'Mucho gusto, señora Carter. Soy Laura Gómez. Soy química farmacéutica aquí.'],
      ['Susan', 'Nice to meet you too.', 'Igualmente.'],
      ['Laura', 'Please sign here.', 'Por favor, firme aquí.'],
      ['Susan', 'Of course.', 'Claro.'],
      ['Laura', "Thank you. Here's your badge. This way, please.", 'Gracias. Aquí tiene su escarapela. Por aquí, por favor.'],
      ['Susan', 'Thank you, Laura.', 'Gracias, Laura.'],
    ],
    preguntas: [['¿Qué hace Susan?', 'Es auditora.'], ['¿Qué le pide Laura?', 'Que firme.'], ['¿Qué significa «This way, please»?', 'Por aquí, por favor.']],
    frases: [
      ['Welcome to our lab.', 'Bienvenida a nuestro laboratorio.', 'UÉL-com tu áu-ar LAB'],
      ['Please sign here.', 'Por favor, firme aquí.', 'plíis SÁIN jíir'],
      ["Here's your badge.", 'Aquí tiene su escarapela.', 'jíirs ior BADCH'],
      ['This way, please.', 'Por aquí, por favor.', 'dis UÉI, plíis'],
      ['Have a good day.', 'Que tenga un buen día.', 'jav a gud DÉI'],
    ],
    cambia: ['Please wait here: por favor, espere aquí', 'Please wear a lab coat: por favor, use bata', 'the warehouse: el almacén', 'the office: la oficina', 'the restroom: el baño'],
    fijate: { regla: 'an antes de sonido de vocal; a en los demás.', mal: "I'm a auditor.", bien: "I'm an auditor.", porque: 'Es para que suene fluido: an auditor, an analyst; a pharmacist, a chemist.' },
    sonido: {
      oido: 'Oyes una de las dos y dices cuál fue.',
      pares: [['here', 'ear', 'aquí / oreja'], ['a', 'an', 'un / un'], ['way', 'day', 'camino / día']],
      voz: 'Una orden con voz que baja suena seca. Empieza con please y sonríe: Please sign here.',
    },
    guiada: [
      ['Completa: Welcome ___ our lab.', 'to'], ['Completa: I’m ___ analyst.', 'an'], ['Pídele que espere aquí.', 'Please wait here.'],
      ['La visita es el señor Brooks. Salúdalo.', 'Good morning, Mr. Brooks.'], ['Se va. ¿Cómo te despides?', 'Thank you. Have a good day.'],
    ],
    conversa: [
      ["Good morning! I'm Megan Collins. I'm a visitor.", 'Good morning! Welcome to …'], ['Thank you. And who are you?', "I'm … I'm a …"], ['Nice to meet you. Where do I sign?', 'Please sign here.'],
      ['OK. And now?', "Here's your badge. This way, please."], ['Thank you! Goodbye.', 'Goodbye. Have a good day.'],
    ],
    vueltas: ['Recibes a la señora Carter, con las frases a la vista.', 'Recibes al señor Brooks, solo con cuatro dibujos: saludo, firma, escarapela y camino.', 'Recibes a una visita que habla rápido: le pides que repita y la guías, sin ayuda.'],
    otra: {
      escena: 'La entrada de otra empresa.',
      dialogo: [['Host', 'Good afternoon. Welcome!'], ['Visitor', "Hello. I'm an analyst. I'm from Mexico."], ['Host', 'Please wait here.'], ['Visitor', 'Thank you.']],
      pregunta: ['¿Qué debe hacer la visitante?', 'Esperar.'],
    },
    tarea: 'Graba cómo recibirías a una visita en tu trabajo, desde el saludo hasta «This way, please».',
    repaso: [['Bienvenida a nuestro laboratorio.', 'Welcome to our lab.'], ['Por favor, firme aquí.', 'Please sign here.'], ['Por aquí, por favor.', 'This way, please.'], ['Soy auditora.', "I'm an auditor."], ['De la clase 4: Quince. Uno, cinco.', 'Fifteen. One, five.']],
  },
];

/** Clase 6: repaso, prueba y comparación con el primer día. */
export const CIERRE = {
  n: 6, titulo: 'Three visitors', es: 'Repaso y prueba de la unidad',
  partes: [
    { nombre: 'Calienta', min: 5, que: 'Diez frases de la unidad, de español a inglés y sin mirar.' },
    { nombre: 'Escucha', min: 8, que: 'Una conversación nueva con las frases de la unidad: cinco preguntas, dos escuchas.' },
    { nombre: 'La misión', min: 15, que: 'Llegan tres visitas, una tras otra. Recibes a cada una, te presentas, presentas a un colega y confirmas un número. Una de ellas entiende mal y tienes que aclarar.' },
    { nombre: 'Compara', min: 5, que: 'Grabas otra vez los 30 segundos del primer día y oyes las dos grabaciones.' },
    { nombre: 'Tu plan', min: 7, que: 'Ves qué lograste y qué repasar. Si falta algo, haces solo esa parte y repites la misión con otras visitas.' },
  ],
  escucha: {
    dialogo: [
      ['Host', "Good morning. Welcome to our lab. What's your name, please?"], ['Visitor', "I'm Peter Lang. L-A-N-G."],
      ['Host', "Nice to meet you, Mr. Lang. This is Sara. She's an analyst."], ['Visitor', 'Hi, Sara. Where do you work?'],
      ['Sara', 'I work in quality control. My extension is one, three.'], ['Host', 'Please sign here. This way, please.'],
    ],
    preguntas: [['¿Cuál es el apellido del visitante?', 'Lang.'], ['¿Qué hace Sara?', 'Es analista.'], ['¿En qué área trabaja Sara?', 'En control de calidad.'], ['¿Cuál es su extensión?', 'Trece: one, three.'], ['¿Qué debe hacer el visitante?', 'Firmar.']],
  },
  criterios: [
    ['Se entiende', 'Una persona que no te conoce entiende cada frase, aunque tengas acento.'],
    ['Está completa', 'Recibes, te presentas, presentas a un colega y confirmas un número.'],
    ['Usa las formas', "I'm a…, he's o she's, works, a o an, y el plural."],
    ['Conversa', 'Respondes sin leer y pides que repitan cuando no entiendes.'],
  ],
  pasa: 'Pasas a la Unidad 2 con 8 de 10 frases, 4 de 5 respuestas de escucha y los cuatro criterios logrados en la misión.',
};
