/**
 * ============================================================
 *  correo-clases.js — «La clase de la semana»
 *
 *  ESTÁ APAGADO. Es un envío automático nuevo: solo corre con la variable
 *  de entorno CORREO_CLASE_SEMANAL en el servidor:
 *   · simular  cuenta a cuántas personas les llegaría. No envía nada.
 *   · enviar   envía, por tandas, de 8:00 a 20:00 en Bogotá.
 *   · sin valor o cualquier otro: no hace nada (así está hoy).
 *
 *  A QUIÉN. A quien estudia por su cuenta un curso publicado de Edvanta y
 *  no lo ha terminado, desde una semana después de inscribirse. Nunca a:
 *  quien se dio de baja (correos_bajas), quien lleva más de 60 días sin
 *  entrar, las matrículas de una empresa ni el equipo de Edvanta.
 *
 *  CUÁNTO. Un correo por persona cada 7 días como máximo, aunque tenga
 *  varios cursos, y ninguno el mismo día que otro correo del embudo. Cada
 *  clase se envía una sola vez. Lleva su enlace de baja de un clic.
 *
 *  QUÉ DICE. La clase que le sigue en SU curso: la situación con la que
 *  abre y su paso a paso, tal como están publicados en el aula. Si la
 *  clase es de una unidad que no ha comprado, solo la situación, que es lo
 *  que ve gratis. Si no hay clase con ese contenido, no hay correo.
 * ============================================================
 */
import { many } from './db.js';
import { datosDelCurso } from './correo-datos.js';
import { enviarCorreoEmbudo } from './correos-embudo.js';
import { HORARIO_DE_ENVIO, horaEnBogota } from './campana-gestion-calidad.js';

const DIA = 24 * 60 * 60 * 1000;

/**
 * Clases con un correo editado a mano (diseño 2 de la dueña). `exige` son
 * las cifras y frases que deben seguir en la clase publicada: si la clase
 * cambia y ya no las tiene, se usa el contenido de la clase y no esto.
 */
export const CLASES_DESTACADAS = [
  {
    clase: 'Medición correcta de la presión arterial: consultorio, MAPA y AMPA',
    exige: ['150/92', '138/86', 'habló', 'vejiga', 'manguito'],
    asunto: '150/92 o 138/86: la diferencia fue la técnica',
    pre: 'Medir bien la presión, en cinco pasos.',
    titular: 'La misma paciente. Dos cifras distintas.',
    texto: 'Habló durante la medición, tenía la vejiga llena y el manguito era pequeño. Con técnica correcta, la cifra cambió.',
    cifras: [{ cifra: '150/92', texto: 'Primera toma' }, { cifra: '138/86', texto: 'Con técnica correcta' }],
    tituloPasos: 'Medir bien, en cinco pasos',
    pasos: [
      { titulo: 'Preparar', texto: 'Reposo de cinco minutos, silencio y vejiga vacía.' },
      { titulo: 'Posicionar', texto: 'Espalda apoyada y brazo a la altura del corazón.' },
      { titulo: 'Manguito', texto: 'Que cubra al menos el 80 % del brazo.' },
      { titulo: 'Medir', texto: 'Dos o tres lecturas, y el promedio.' },
      { titulo: 'Confirmar', texto: 'MAPA o AMPA si hay duda.' },
    ],
    imagen: { archivo: 'clase-medicion-presion.jpg', alt: 'Mujer sentada con la espalda apoyada y el brazo sobre la mesa mientras le miden la presión' },
  },
];

/** Lo que el correo cuenta de una clase, o null si no tiene con qué. */
export function contenidoDeClase(clase) {
  if (!clase?.gancho) return null;
  const base = { id: clase.id, titulo: clase.titulo, url: clase.url, minutos: clase.minutos };
  const d = CLASES_DESTACADAS.find((x) => x.clase === clase.titulo);
  if (d && clase.proceso && d.exige.every((t) => clase.gancho.texto.includes(t))) {
    const { clase: _titulo, exige: _exige, ...editado } = d;
    return { ...base, ...editado };
  }
  return {
    ...base,
    asunto: clase.gancho.titulo,
    pre: `De la clase «${clase.titulo}».`,
    titular: clase.gancho.titulo,
    texto: clase.gancho.texto,
    tituloPasos: clase.proceso?.titulo || null,
    pasos: clase.proceso?.pasos || null,
  };
}

/** La siguiente clase sin hacer y sin enviar, desde donde va la persona. */
export function claseDeLaSemana(aula, yaEnviadas = new Set()) {
  const clases = aula?.clases || [];
  const desde = Math.max(0, (aula?.posicion || 1) - 1);
  for (const c of [...clases.slice(desde), ...clases.slice(0, desde)]) {
    if (c.hecha || yaEnviadas.has(String(c.id))) continue;
    const contenido = contenidoDeClase(c);
    if (contenido) return contenido;
  }
  return null;
}

/** 'simular', 'enviar' o null (apagado). */
export const modoClaseSemanal = (valor) => (['simular', 'enviar'].includes(String(valor || '').trim().toLowerCase()) ? String(valor).trim().toLowerCase() : null);

export async function correrClaseSemanal(db, mailer, { modo = null, now = new Date(), siteUrl = 'https://edvanta.co', secreto = null, tope = 40 } = {}) {
  if (!modo) return { modo: 'apagado', personas: 0, enviados: 0 };
  const hora = horaEnBogota(now);
  // Sin con qué firmar el enlace de baja no sale ninguno.
  if (modo === 'enviar' && (!mailer || !secreto || hora < HORARIO_DE_ENVIO.desde || hora >= HORARIO_DE_ENVIO.hasta)) return { modo, personas: 0, enviados: 0 };

  const personas = await many(
    db,
    `SELECT DISTINCT ON (lower(u.email)) u.email, u.first_name, c.id AS course_id, c.title,
            (SELECT ps.slug FROM public_slugs ps WHERE ps.entity = 'aula' AND ps.entity_id = c.id AND ps.is_current LIMIT 1) AS slug
       FROM aula_enrollments e
       JOIN aula_users u ON u.id = e.user_id AND u.deleted_at IS NULL AND u.status = 'active' AND u.role = 'participant'
       JOIN aula_courses c ON c.id = e.course_id AND c.kind = 'edvanta' AND c.status = 'publicado' AND c.deleted_at IS NULL
      WHERE e.withdrawn_at IS NULL AND e.assignment_id IS NULL AND e.completed_at IS NULL
        AND e.assigned_at <= $1
        AND COALESCE(e.last_access_at, e.assigned_at) >= $2
        AND NOT EXISTS (SELECT 1 FROM correos_bajas b WHERE lower(b.correo) = lower(u.email))
        AND NOT EXISTS (SELECT 1 FROM embudo_correos ec WHERE ec.correo = lower(u.email) AND ec.plantilla = 'clase-semana' AND ec.created_at > $1)
        AND NOT EXISTS (SELECT 1 FROM embudo_correos ec WHERE ec.correo = lower(u.email) AND ec.created_at > $3)
      ORDER BY lower(u.email), COALESCE(e.last_access_at, e.assigned_at) DESC, c.id
      LIMIT $4`,
    [new Date(now - 7 * DIA), new Date(now - 60 * DIA), new Date(now - DIA), tope],
  );
  if (modo === 'simular') return { modo, personas: personas.length, enviados: 0 };

  const sitio = String(siteUrl).replace(/\/+$/, '');
  let enviados = 0;
  for (const p of personas) {
    const cursoUrl = `${sitio}/aula/${p.slug || `curso/${p.course_id}`}`;
    const aula = await datosDelCurso(db, { correo: p.email, cursoId: p.course_id, cursoUrl, siteUrl: sitio, now, conClases: true });
    const previas = await many(
      db,
      "SELECT clave FROM embudo_correos WHERE correo = lower($1) AND plantilla = 'clase-semana' AND clave LIKE $2",
      [p.email, `${p.course_id}:%`],
    );
    const clase = claseDeLaSemana(aula, new Set(previas.map((f) => f.clave.split(':')[1])));
    if (!clase) continue;
    const ok = await enviarCorreoEmbudo(db, mailer, {
      correo: p.email, plantilla: 'clase-semana', clave: `${p.course_id}:${clase.id}`, now,
      datos: {
        nombre: p.first_name, curso: p.title, cursoUrl, siteUrl: sitio, clase, aula,
        precio: aula.accesoCompleto ? null : aula.oferta?.precio, precioLista: aula.oferta?.precioLista, venceEl: aula.oferta?.venceEl,
      },
    });
    if (ok) enviados += 1;
  }
  return { modo, personas: personas.length, enviados };
}
