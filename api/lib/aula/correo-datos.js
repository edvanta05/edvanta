/**
 * ============================================================
 *  correo-datos.js — Los datos reales de un correo de curso
 *
 *  Quien manda un correo de curso solo sabe a quién y de qué curso. Aquí
 *  se busca lo demás en la base: las clases de la primera unidad con su
 *  duración, cuántas clases tiene el curso, en cuál va la persona, el caso
 *  de la clase que sigue, la portada y el precio de ESA inscripción
 *  (lib/precio-certificado.js).
 *
 *  Reglas:
 *   · Todo sale de la versión del curso que la persona estudia (su
 *     snapshot), no de la copia de trabajo: el correo dice lo que ve en
 *     el aula.
 *   · Lo que la persona no ha comprado no se anuncia como abierto: el
 *     snapshot se recorta igual que en el aula (acceso-pago.js).
 *   · Si algo falta, no se devuelve: la plantilla quita ese bloque.
 *   · Nunca lanza: un correo no se pierde por no tener sus adornos.
 * ============================================================
 */
import { many, one } from './db.js';
import { accesoAlCurso, snapshotSegunAcceso } from './acceso-pago.js';
import { flattenLessons, lessonStates, resumeLessonId } from './learning.js';
import { portadaDeCorreo } from './correo-portadas.js';
import { precioDelCertificado } from '../precio-certificado.js';

const bloque = (clase, tipo) => (clase?.blocks || []).find((b) => b.type === tipo);
const texto = (v) => (typeof v === 'string' && v.trim() ? v.trim() : null);

/** «8 minutos», «1 h 17 min». null si la clase no dice cuánto dura. */
export function duracion(minutos, { larga = false } = {}) {
  const m = Math.round(Number(minutos) || 0);
  if (m <= 0) return null;
  if (m < 60) return larga ? `${m} ${m === 1 ? 'minuto' : 'minutos'}` : `${m} min`;
  const resto = m % 60;
  return `${Math.floor(m / 60)} h${resto ? ` ${resto} min` : ''}`;
}

/** La clase como la usan los correos: título, minutos, dirección y contenido. */
function resumenDeClase(clase, { cursoUrl, slugs }) {
  const exp = bloque(clase, 'experiencia')?.data || null;
  const caso = exp?.caso && texto(exp.caso.contexto) && texto(exp.caso.pregunta)
    ? { contexto: texto(exp.caso.contexto), pregunta: texto(exp.caso.pregunta) } : null;
  const pasos = (exp?.proceso?.pasos || []).filter((p) => texto(p?.titulo) && texto(p?.detalle));
  return {
    id: Number(clase.id),
    titulo: clase.title,
    minutos: Number(clase.durationMinutes) || null,
    url: `${cursoUrl}/clase/${slugs.get(Number(clase.id)) || clase.id}`,
    caso,
    gancho: texto(exp?.gancho?.titulo) && texto(exp?.gancho?.texto)
      ? { titulo: texto(exp.gancho.titulo), texto: texto(exp.gancho.texto) } : null,
    proceso: pasos.length >= 3
      ? { titulo: texto(exp.proceso.titulo), pasos: pasos.map((p) => ({ titulo: texto(p.titulo), texto: texto(p.detalle) })) } : null,
  };
}

/**
 * Lo que se sabe de un curso para la persona de ese correo.
 *
 * @returns {Promise<object>} siempre un objeto; trae solo lo que existe:
 *   titular, portada, totalClases, conVideo, conTexto, enOrden, unidad { titulo, clases },
 *   posicion, siguiente, clases, accesoCompleto, precio, precioLista, venceEl.
 */
export async function datosDelCurso(db, { correo, cursoId, cursoUrl, siteUrl, now = new Date(), conClases = false }) {
  const id = Number(cursoId);
  if (!db || !correo || !cursoUrl || !Number.isSafeInteger(id) || id <= 0) return {};
  try {
    const f = await one(
      db,
      `SELECT u.id AS user_id, c.title, c.kind, c.cover_url, c.cover_file_id, c.certificate_price,
              e.id AS enrollment_id, e.assigned_at, e.assignment_id, v.snapshot
         FROM aula_users u
         JOIN aula_courses c ON c.id = $2 AND c.deleted_at IS NULL
         LEFT JOIN aula_enrollments e ON e.user_id = u.id AND e.course_id = c.id AND e.withdrawn_at IS NULL
         LEFT JOIN aula_course_versions v ON v.id = e.course_version_id
        WHERE lower(u.email) = lower($1) AND u.deleted_at IS NULL
        ORDER BY e.assigned_at DESC NULLS LAST LIMIT 1`,
      [correo, id],
    );
    if (!f) return {};

    const acceso = await accesoAlCurso(db, f.user_id, id);
    const datos = {
      titulo: f.title,
      // Una portada subida al aula reemplaza a la del catálogo y no hay JPG de ella.
      portada: f.cover_file_id ? null : portadaDeCorreo(siteUrl, f.cover_url),
      accesoCompleto: acceso.completo,
      certificadoUrl: `${cursoUrl}/certificado`,
    };
    const emitido = f.enrollment_id
      ? await one(db, "SELECT holder_name FROM aula_certificates WHERE enrollment_id = $1 AND status = 'emitido'", [f.enrollment_id]) : null;
    if (texto(emitido?.holder_name)) datos.titular = texto(emitido.holder_name);
    // El certificado de una matrícula institucional lo cubre la institución.
    if (Number(f.certificate_price) > 0 && !f.assignment_id && f.enrollment_id) {
      const oferta = precioDelCertificado(f, { pais: 'CO', inscritoEl: f.assigned_at, ahora: now });
      datos.oferta = {
        precio: oferta.precio,
        precioLista: oferta.conDescuento ? oferta.lista : null,
        venceEl: oferta.conDescuento ? oferta.venceEl : null,
      };
    }
    if (!f.snapshot) return datos;

    const snapshot = snapshotSegunAcceso(f.snapshot, acceso);
    const clases = flattenLessons(snapshot);
    if (!clases.length) return datos;
    const filas = await many(db, 'SELECT id, slug FROM aula_lessons WHERE course_id = $1 AND slug IS NOT NULL', [id]);
    const contexto = { cursoUrl, slugs: new Map(filas.map((l) => [Number(l.id), l.slug])) };
    const tiene = (tipos) => clases.some((l) => (l.blocks || []).some((b) => tipos.includes(b.type)));
    const primera = (snapshot.modules || []).find((m) => (m.lessons || []).length);
    Object.assign(datos, {
      totalClases: clases.length,
      conVideo: tiene(['video']),
      conTexto: tiene(['texto', 'experiencia']),
      enOrden: Boolean(snapshot.rules?.sequential),
      unidad: { titulo: primera.title, clases: primera.lessons.map((l) => resumenDeClase(l, contexto)) },
    });

    const avance = await many(
      db,
      `SELECT lesson_id, status, active_seconds, video_watched_pct, completed_at, last_activity_at
         FROM aula_lesson_progress WHERE enrollment_id = $1`,
      [f.enrollment_id],
    );
    const estados = lessonStates(snapshot, avance);
    const sigue = clases.findIndex((l) => l.id === resumeLessonId(snapshot, estados));
    if (sigue >= 0 && estados[clases[sigue].id]?.status !== 'completado') {
      datos.posicion = sigue + 1;
      datos.siguiente = resumenDeClase(clases[sigue], contexto);
    }
    if (conClases) {
      datos.clases = clases.map((l) => ({ ...resumenDeClase(l, contexto), hecha: estados[l.id]?.status === 'completado' }));
    }
    return datos;
  } catch (err) {
    console.error(JSON.stringify({ level: 'error', msg: 'Un correo de curso salió sin sus datos', cursoId: id, error: err.message }));
    return {};
  }
}
