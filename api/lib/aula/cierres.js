/**
 * El cierre de una clase: un minicaso para responder en los comentarios.
 *
 * La situación y la pregunta son propias de cada clase y viven en
 * aula_cierres_de_clase (se escriben en contenido/cierres y llegan con
 * scripts/generar-migracion-cierres.mjs). El saludo y la invitación se
 * eligen aquí según la clase y el tipo de pregunta: así una persona que
 * hace el curso completo no lee siempre la misma frase.
 */
import { one } from './db.js';
import { avatarDelCurso, avatarPublico, esParaPacientes } from './avatares.js';
import { slugActual } from '../slugs-publicos.js';

export const TIPOS_DE_CIERRE = ['decide', 'responde', 'detecta', 'prioriza', 'debate', 'propone', 'pregunta', 'experiencia'];

export const SALUDOS = [
  'Antes de finalizar, me gustaría preguntarte',
  'Ponte en esta situación por un momento',
  'Antes de que te vayas, quiero leerte',
  'Cerremos la clase conversando',
  'Este minicaso necesita tu opinión',
  'Una última pregunta antes de cerrar',
  'Ahora te toca a ti',
  'Para terminar, pensemos juntos',
  'Me gustaría saber qué piensas',
  'Antes de pasar a la próxima clase, cuéntame',
  'Te dejo este minicaso para conversar',
];

export const INVITACIONES = {
  decide: [
    'Déjalo en los comentarios y lee qué decidieron tus compañeros. Si alguien eligió distinto, pregúntale por qué.',
    'Escribe tu decisión en los comentarios con una razón. Después responde a alguien que haya tomado otro camino.',
    'Cuéntalo en los comentarios y compara: ¿qué tuvo en cuenta un compañero que a ti se te pasó?',
    'Comenta qué harías y dale a un compañero una razón a favor o en contra de lo que propuso.',
  ],
  responde: [
    'Escribe tus palabras en los comentarios, como si hablaras con esa persona. Luego dile a un compañero qué te gustó de su respuesta.',
    'Deja tu respuesta en los comentarios y lee otras. ¿Cuál entendería mejor esa persona? Díselo a quien la escribió.',
    'Practica aquí, en los comentarios. Después ayuda a un compañero a decirlo más claro o más corto.',
    'Déjalo en los comentarios y busca a un compañero que haya usado otro tono. Cuéntale qué tomarías de su respuesta.',
  ],
  detecta: [
    'Deja en los comentarios lo que encontraste y revisa si un compañero vio algo más. Entre todos se arma la lista completa.',
    'Escribe tu hallazgo en los comentarios. Si alguien ya lo dijo, respóndele y agrega cómo lo evitarías.',
    'Comenta qué te llamó la atención y conversa con quien haya mirado otra parte del problema.',
    'Déjalo en los comentarios y contesta a un compañero: ¿por qué crees que nadie lo notó antes?',
  ],
  prioriza: [
    'Escribe tu primer paso en los comentarios y mira por dónde empezaron los demás. Responde a quien haya empezado por otro lado.',
    'Déjalo en los comentarios y explica por qué va primero. Después comenta el orden de un compañero.',
    'Comenta tu orden y pregúntale a un compañero qué pasaría si su primer paso falla.',
    'Cuéntalo en los comentarios. Si ves un paso que te faltó, díselo a quien lo propuso.',
  ],
  debate: [
    'Toma partido en los comentarios y respóndele con respeto a alguien que piense distinto.',
    'Deja tu argumento en los comentarios. Luego busca a un compañero del otro lado y dile qué parte de su argumento te hizo pensar.',
    'Escribe en los comentarios a quién apoyas y por qué. Conversa con un compañero hasta encontrar un punto en el que estén de acuerdo.',
    'Comenta tu posición y pregúntale a un compañero qué lo haría cambiar de opinión.',
  ],
  propone: [
    'Comparte tu idea en los comentarios y súmale algo a la de un compañero.',
    'Déjala en los comentarios. Después elige la propuesta de otro y dile cómo la probarías en una semana.',
    'Escribe tu propuesta en los comentarios y pregúntale a un compañero qué obstáculo le ve.',
    'Cuéntala en los comentarios: una idea corta basta. Responde a otra que podrías usar en tu trabajo.',
  ],
  pregunta: [
    'Deja tu pregunta en los comentarios y lee las de tus compañeros. ¿Cuál harías también? Díselo.',
    'Escríbelo en los comentarios y responde a un compañero: ¿qué harías tú con ese dato?',
    'Comenta qué te falta saber y por qué. Después súmale una pregunta a la de alguien más.',
    'Déjalo en los comentarios. Entre todos pueden armar la lista de lo que hay que preguntar antes de actuar.',
  ],
  experiencia: [
    'Cuéntalo en los comentarios y responde a un compañero que haya vivido algo parecido.',
    'Compártelo en los comentarios, sin nombres. Tu historia le puede servir a alguien que empieza.',
    'Déjalo en los comentarios y pregúntale a un compañero cómo lo manejan donde está.',
    'Escribe lo que has visto y comenta la historia de alguien más: ¿qué aprendiste de ella?',
  ],
};

export const PRIVACIDAD = 'No escribas nombres ni datos de pacientes, ni información reservada de tu empresa.';
export const PRIVACIDAD_PACIENTES = 'Lo que escribas lo leen otras personas del curso: no cuentes tus diagnósticos, exámenes ni medicamentos. Si algo de tu salud te preocupa, consulta con tu equipo de salud.';

/** Para una clase que todavía no tiene minicaso propio (por ejemplo, una recién creada en el panel). */
const GENERALES = [
  { tipo: 'propone', situacion: (t) => `Una persona que apenas empieza te pide que le expliques «${t}» en un minuto, mientras caminan hacia la salida.`, pregunta: '¿Con qué ejemplo se lo explicarías para que no se le olvide?' },
  { tipo: 'debate', situacion: (t) => `Dos personas acaban de ver la clase «${t}». Una dice que ya puede aplicarla mañana; la otra cree que primero hay que cambiar algo donde está.`, pregunta: '¿A cuál de las dos apoyas y qué le dirías a la otra?' },
  { tipo: 'pregunta', situacion: (t) => `Alguien quiere poner en práctica lo que vio en «${t}» y te pide que lo revises antes de empezar.`, pregunta: '¿Qué le preguntarías primero para saber si está listo?' },
];

/** Reparte las frases: clases seguidas de un curso no repiten saludo ni invitación. */
export function frasesDeCierre(tipo, n = 0) {
  const i = Math.abs(Math.trunc(Number(n) || 0));
  const lista = INVITACIONES[tipo] || INVITACIONES.decide;
  return { saludo: SALUDOS[i % SALUDOS.length], invitacion: lista[i % lista.length] };
}

/** El cierre de una clase, listo para la pantalla. Null si la clase no existe. */
export async function cierreDeClase(db, courseId, lessonId) {
  const fila = await one(
    db,
    `SELECT l.title, c.title AS curso, x.tipo, x.situacion, x.pregunta,
            (SELECT COUNT(*)::int FROM aula_lessons a JOIN aula_modules ma ON ma.id = a.module_id
              WHERE a.course_id = l.course_id AND a.deleted_at IS NULL AND ma.deleted_at IS NULL
                AND (ma.sort_order, ma.id, a.sort_order, a.id) < (m.sort_order, m.id, l.sort_order, l.id)) AS orden
       FROM aula_lessons l
       JOIN aula_courses c ON c.id = l.course_id
       JOIN aula_modules m ON m.id = l.module_id
       LEFT JOIN aula_cierres_de_clase x ON x.lesson_id = l.id
      WHERE l.id = $1 AND l.course_id = $2`,
    [Number(lessonId), Number(courseId)],
  );
  if (!fila) return null;
  const n = fila.orden + Number(courseId);
  const general = GENERALES[n % GENERALES.length];
  const caso = fila.situacion
    ? { tipo: fila.tipo, situacion: fila.situacion, pregunta: fila.pregunta }
    : { tipo: general.tipo, situacion: general.situacion(fila.title), pregunta: general.pregunta };
  const slug = await slugActual(db, 'aula', courseId);
  const { nombre, rol, foto } = avatarPublico(avatarDelCurso({ slug, courseId }), fila.curso);
  return {
    ...caso,
    ...frasesDeCierre(caso.tipo, n),
    privacidad: esParaPacientes(slug) ? PRIVACIDAD_PACIENTES : PRIVACIDAD,
    tutora: { nombre, rol, foto },
  };
}
