/**
 * La metodología de los cursos de inglés de Edvanta y sus fuentes.
 * De aquí salen docs/aula/METODOLOGIA-INGLES.md y el documento de revisión
 * (scripts/documento-de-ingles.mjs). Las fuentes se citan con [n].
 */
export const IDEA = 'La persona aprende a hacer algo de su trabajo en inglés. Lo escucha, entiende cómo se dice, lo practica con corrección, lo repite hasta que le sale sin leer y lo recupera de memoria días después. No avanza por haber visto la clase: avanza cuando lo puede hacer.';

export const PRINCIPIOS = [
  { titulo: 'Tiempo parejo para cuatro cosas', dice: 'Un curso equilibrado reparte el tiempo por igual entre escuchar y leer, hablar y escribir, estudiar la lengua y ganar fluidez [1].', hacemos: 'Cada clase de 45 minutos da 11 o 12 a cada una. La gramática nunca ocupa más de la cuarta parte.' },
  { titulo: 'Explicar lo justo y con claridad', dice: 'La enseñanza explícita dio mejores resultados que la implícita en dos síntesis, también en el uso espontáneo [2,3].', hacemos: 'Una sola regla por clase, comparada con el español, en tres líneas.' },
  { titulo: 'Frases completas, no palabras sueltas', dice: 'En un estudio pequeño (19 personas, 5 semanas), quienes aprendieron frases hechas ganaron más fluidez [4].', hacemos: "Cinco frases por clase que sirven tal cual: I work in quality control. Después se les cambia una pieza." },
  { titulo: 'El oído antes que la boca', dice: 'Enseñar pronunciación funciona, más si hay corrección y si dura más tiempo [5]. Entrenar el oído tuvo un efecto mayor que entrenar solo la voz [6].', hacemos: 'Primero distingue dos sonidos y luego los dice.' },
  { titulo: 'Que se entienda, no que suene nativo', dice: 'La enseñanza mejora más la comprensión que el acento, sobre todo al trabajar el ritmo y la fuerza de las palabras [7].', hacemos: 'Trabajamos la sílaba fuerte y los sonidos que cambian el mensaje. El acento no resta puntos.' },
  { titulo: 'Conversar con un propósito y con corrección', dice: 'Los programas que conversan ayudan a aprender, en especial si guían, tienen una meta y corrigen [8]. La corrección ayuda y su efecto se mantiene [9]. El reconocimiento de voz sirve más si corrige de forma explícita y si se practica con otros [10].', hacemos: 'La tutora virtual pregunta, corrige un error a la vez y explica por qué. Cada unidad suma una práctica con compañeros.' },
  { titulo: 'Repetir la misma tarea para soltarse', dice: 'Al repetir la misma tarea oral mejora la fluidez en todos los niveles; lo que más se gana llega en las tres primeras veces [11].', hacemos: 'Tres vueltas: con apoyo, con pistas y sin ayuda, cada vez con otra persona.' },
  { titulo: 'Volver a sacarlo de la memoria', dice: 'Espaciar el estudio tiene un efecto entre medio y grande, y los intervalos largos ganan en las pruebas tardías [12].', hacemos: 'Repasos de cinco minutos a los días 1, 3 y 7. Cada clase abre recordando la anterior, sin mirar.' },
  { titulo: 'Video con texto en inglés', dice: 'Los subtítulos en el mismo idioma mejoran la comprensión y el vocabulario [13].', hacemos: 'Primero se escucha sin texto; después, con subtítulos en inglés. La traducción se abre solo si hace falta.' },
  { titulo: 'Avanzar cuando ya se domina', dice: 'Los programas de dominio mejoran los resultados, más en quienes van atrás; a cambio piden más tiempo y, si cada quien va a su ritmo, a veces menos personas terminan [14].', hacemos: 'Hay una meta clara para pasar de unidad. Si algo falta, se repite solo esa parte. Para no perder gente: fechas sugeridas, recordatorios y grupo.' },
];

export const PROMESA = {
  no: 'Ningún método garantiza que toda persona aprenda, y no conviene anunciarlo así: depende también del tiempo que practique. Una clase no lleva a nadie al A1.',
  si: [
    ['Se mide', 'Cada persona se graba el primer día y al cerrar la unidad con la misma tarea. Oye su propio cambio.'],
    ['No se avanza a medias', 'Para pasar de unidad: 8 de 10 frases de memoria, 4 de 5 respuestas de escucha y la misión lograda.'],
    ['Hay plan para quien no llega', 'Ve qué le falta, hace solo esa parte y repite con otra situación.'],
    ['Lo revisa una persona', 'La tutora virtual ayuda y sugiere. La misión de cada unidad la revisa un docente.'],
    ['Se corrige el curso', 'Si más de 1 de cada 4 personas falla en lo mismo, se cambia la clase.'],
  ],
};

export const HORAS = 'Cambridge calcula entre 90 y 100 horas guiadas para llegar a A1 [15]. El curso completo suma unas 90: cerca de 54 de clase y 36 de tarea y repasos, en 12 unidades de 6 clases. Es una cuenta aproximada; el nivel de cada persona se comprueba con la prueba final.';
export const NIVEL = 'En A1 la persona se presenta, presenta a otros y hace y responde preguntas sobre datos personales, si el otro habla despacio y ayuda [15].';
export const NECESIDAD = 'Dos estudios de necesidades con estudiantes y auxiliares de farmacia en Indonesia señalan que hablar es lo que más necesitan y lo que más les cuesta [16,17]. Falta preguntarles a los nuestros: propongo una encuesta corta a los químicos farmacéuticos inscritos antes de grabar las clases, para ajustar los temas.';

export const MAPA = [
  ['Nice to meet you', 'Recibir a una visita de otro país.'],
  ['My workday', 'Contar qué haces cada día y a qué hora.'],
  ['In the lab', 'Decir qué hay en el laboratorio y dónde está.'],
  ['Safety first', 'Entender avisos y pedir el equipo de protección.'],
  ['Read the label', 'Leer una etiqueta: fecha, lote, concentración y temperatura.'],
  ['At the counter', 'Atender a una persona en la farmacia.'],
  ['Take one tablet', 'Explicar una indicación ya escrita en la etiqueta.'],
  ['Right now', 'Decir qué está pasando en una línea de producción.'],
  ['Something is wrong', 'Avisar de un problema con un producto.'],
  ['Short messages', 'Escribir un correo breve y llenar un formulario.'],
  ['Can we meet on Monday?', 'Acordar una reunión y atender una llamada.'],
  ['Audit day', 'Acompañar una visita de auditoría de principio a fin.'],
];

const doi = (d) => `https://doi.org/${d}`;
export const FUENTES = [
  { cita: 'Nation P. The four strands. Innov Lang Learn Teach. 2007;1(1):2-13.', de: 'Universidad Victoria de Wellington, Nueva Zelanda', url: 'https://openaccess.wgtn.ac.nz/articles/journal_contribution/The_four_strands/12552167' },
  { cita: 'Norris JM, Ortega L. Effectiveness of L2 instruction: a research synthesis and quantitative meta-analysis. Lang Learn. 2000;50(3):417-528.', de: 'Universidad de Hawái en Mānoa, Estados Unidos', url: doi('10.1111/0023-8333.00136') },
  { cita: 'Spada N, Tomita Y. Interactions between type of instruction and type of language feature: a meta-analysis. Lang Learn. 2010;60(2):263-308.', de: 'Universidad de Toronto, Canadá', url: doi('10.1111/j.1467-9922.2010.00562.x') },
  { cita: 'McGuire MT, Larson-Hall J. Teaching formulaic sequences in the classroom: effects on spoken fluency. TESL Can J. 2018;34(3):1-25.', de: '', url: doi('10.18806/tesl.v34i3.1271') },
  { cita: 'Lee J, Jang J, Plonsky L. The effectiveness of second language pronunciation instruction: a meta-analysis. Appl Linguist. 2015;36(3):345-66.', de: 'Universidad del Norte de Arizona, Estados Unidos, y Universidad Hankuk, Corea del Sur', url: doi('10.1093/applin/amu040') },
  { cita: 'Yao Y, He M, Chen F, Zhu J. A meta-analysis of second language phonetic training: exploring overall effect and moderating factors. J Speech Lang Hear Res. 2025;68(4):1784-802.', de: 'Universidad de Ciencia y Tecnología de Changsha, Universidad de Hunan y Universidad Politécnica de Hong Kong, China', url: doi('10.1044/2024_JSLHR-24-00432') },
  { cita: 'Saito K. What characterizes comprehensible and native-like pronunciation among English-as-a-second-language speakers? TESOL Q. 2021;55(3):866-900.', de: 'University College London, Reino Unido', url: doi('10.1002/tesq.3027') },
  { cita: 'Bibauw S, Van den Noortgate W, François T, Desmet P. Dialogue systems for language learning: a meta-analysis. Lang Learn Technol. 2022;26(1):1-24.', de: 'KU Leuven y UCLouvain, Bélgica', url: 'https://doi.org/10.64152/10125/73488' },
  { cita: 'Li S. The effectiveness of corrective feedback in SLA: a meta-analysis. Lang Learn. 2010;60(2):309-65.', de: 'Universidad Estatal de Míchigan, Estados Unidos', url: doi('10.1111/j.1467-9922.2010.00561.x') },
  { cita: 'Ngo TTN, Chen HHJ, Lai KKW. The effectiveness of automatic speech recognition in ESL/EFL pronunciation: a meta-analysis. ReCALL. 2024;36(1):4-21.', de: 'Universidad Nacional Normal de Taiwán', url: doi('10.1017/S0958344023000113') },
  { cita: 'Lambert C, Kormos J, Minn D. Task repetition and second language speech processing. Stud Second Lang Acquis. 2017;39(1):167-96.', de: 'Universidad de Lancaster, Reino Unido; Universidad Curtin, Australia; Universidad de Kitakyushu, Japón', url: doi('10.1017/S0272263116000085') },
  { cita: 'Kim SK, Webb S. The effects of spaced practice on second language learning: a meta-analysis. Lang Learn. 2022;72(1):269-319.', de: 'Universidad Western, Canadá', url: doi('10.1111/lang.12479') },
  { cita: 'Montero Perez M, Van den Noortgate W, Desmet P. Captioned video for L2 listening and vocabulary learning: a meta-analysis. System. 2013;41(3):720-39.', de: 'KU Leuven, Bélgica', url: doi('10.1016/j.system.2013.07.013') },
  { cita: 'Kulik CLC, Kulik JA, Bangert-Drowns RL. Effectiveness of mastery learning programs: a meta-analysis. Rev Educ Res. 1990;60(2):265-99.', de: 'Universidad de Míchigan, Estados Unidos', url: doi('10.3102/00346543060002265') },
  { cita: 'Introductory guide to the Common European Framework of Reference (CEFR) for English language teachers. Cambridge: Cambridge University Press; 2013.', de: 'Cambridge University Press, Reino Unido; escala del Consejo de Europa', url: 'https://cefr.schools.ac.cy/downloads/GuideToCEFR.pdf' },
  { cita: 'Fionalita M, et al. Developing an English for pharmacy syllabus for Indonesian pharmacy assistants with a focus on speaking skills and specific vocabulary. EduLite. 2026.', de: '', url: 'https://consensus.app/papers/details/w:95faa3d0-ca4c-4161-b391-477d90eb5d65/?utm_source=claude_code' },
  { cita: "Laili RN, et al. An analysis of pharmacy students' English language needs. Eduvelop. 2023.", de: '', url: 'https://consensus.app/papers/details/w:3642035e-39dd-4f11-a4f1-523fd61f1172/?utm_source=claude_code' },
];

export const DUDAS = [
  'Una síntesis posterior (Kang y colaboradores, 2018) encontró poca diferencia entre explicar y no explicar la regla. Por eso las explicaciones son cortas y casi todo el tiempo es uso.',
  'Un metaanálisis de la Universidad de Georgetown halló un efecto grande del enfoque por tareas, pero otros autores lo cuestionan. Por eso lo combinamos con enseñanza clara.',
  'Casi todos los estudios son con otros grupos y en aulas. En químicos farmacéuticos colombianos falta medirlo: para eso sirve el piloto.',
];
