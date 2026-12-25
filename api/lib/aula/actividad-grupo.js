/**
 * La actividad, con compañeros.
 *
 * Dos espacios dentro de cada actividad del curso:
 *
 *  · La conversación: preguntas e ideas sobre el caso, con respuestas de
 *    compañeros y docentes.
 *  · Las entregas compartidas: cada quien decide si muestra una copia de su
 *    trabajo (texto, enlace o PDF) para que la comenten.
 *
 * Para ver las entregas de los demás hay que haber hecho la propia
 * (compartida o enviada al docente). Así la actividad se resuelve antes de
 * mirar cómo la resolvió otra persona, y quien mira también aporta.
 *
 * Compartir no es entregar: no cambia la nota ni lo que recibe el docente.
 * La revisión docente sigue siendo parte del certificado (checkout.js).
 */
import { courseTeacher, requireOpenEnrollment } from './access.js';
import { exigirAccesoAlRecurso } from './acceso-pago.js';
import { limite, sinDatosPersonales } from './comunidad.js';
import { many, one } from './db.js';
import { badRequest, forbidden, notFound, str } from './http.js';
import { notify } from './notify.js';
import { POR_PAGINA, comentarioPublico, iniciales, nombrePublico, validarCuerpo } from './opiniones.js';

export const ENTREGAS_POR_PAGINA = 12;
/** Un texto más corto que esto no es una respuesta al caso. */
export const MIN_PALABRAS = 30;

const palabras = (t) => (String(t || '').trim() ? String(t).trim().split(/\s+/).length : 0);
const ES_DOCENTE = `(u.role = 'admin' OR EXISTS (
  SELECT 1 FROM aula_course_teachers t WHERE t.user_id = u.id AND t.course_id = a.course_id))`;

const autorDe = (f) => ({ nombre: nombrePublico(f), iniciales: iniciales(f), docente: Boolean(f.es_docente) });

/** Quién es esta persona en la actividad y qué puede hacer. */
async function contexto(db, user, courseId, activityId, now) {
  const actividad = await one(
    db,
    `SELECT a.id, a.course_id, a.title FROM aula_activities a
      WHERE a.id = $1 AND a.course_id = $2 AND a.deleted_at IS NULL AND a.status = 'publicado'`,
    [activityId, courseId],
  );
  if (!actividad) throw notFound('No encontramos esa actividad publicada en el curso.');
  const docente = user.role === 'admin'
    || (user.role === 'docente' && Boolean(await courseTeacher(db, user.id, courseId)));
  let matricula = null;
  if (docente) {
    matricula = await one(
      db,
      'SELECT id FROM aula_enrollments WHERE course_id = $1 AND user_id = $2 AND withdrawn_at IS NULL LIMIT 1',
      [courseId, user.id],
    );
  } else {
    matricula = await requireOpenEnrollment(db, user, courseId, { now });
    await exigirAccesoAlRecurso(db, user.id, courseId, 'actividad', activityId);
  }
  const propia = await one(
    db,
    'SELECT id, estado FROM aula_actividad_compartidas WHERE activity_id = $1 AND user_id = $2',
    [activityId, user.id],
  );
  const enviada = matricula
    ? await one(
      db,
      'SELECT 1 FROM aula_submissions WHERE activity_id = $1 AND enrollment_id = $2 AND current_revision > 0',
      [activityId, matricula.id],
    )
    : null;
  const silenciado = Boolean(await one(
    db, 'SELECT 1 FROM aula_forum_mutes WHERE course_id = $1 AND user_id = $2', [courseId, user.id],
  ));
  return {
    actividad, docente, matricula, propia, silenciado,
    verEntregas: Boolean(docente || enviada || propia?.estado === 'publicado'),
  };
}

function exigirVoz(ctx) {
  if (ctx.silenciado) throw forbidden('Un administrador limitó tu participación en este curso.');
}

const rutaDeActividad = async (db, courseId, activityId) => {
  const s = await one(
    db,
    "SELECT slug FROM public_slugs WHERE entity = 'aula' AND entity_id = $1 AND is_current LIMIT 1",
    [courseId],
  );
  return `${s ? `/aula/${s.slug}` : `/aula/curso/${courseId}`}/evaluacion/actividad/${activityId}`;
};
const rutaDocente = (courseId, activityId) => `/aula/docente/curso/${courseId}/actividad/${activityId}`;

// ── Entregas compartidas ─────────────────────────────────────

const SELECT_ENTREGA = `
  SELECT s.id, s.user_id, s.mensaje, s.text_body, s.link_url, s.file_id, s.estado, s.editado_at, s.created_at,
         u.first_name, u.last_name, u.email, ${ES_DOCENTE} AS es_docente,
         f.original_name, f.extension, f.size_bytes,
         (SELECT count(*)::int FROM aula_actividad_utiles x WHERE x.compartida_id = s.id) AS utiles,
         EXISTS (SELECT 1 FROM aula_actividad_utiles x WHERE x.compartida_id = s.id AND x.user_id = $2) AS me_sirvio,
         (SELECT count(*)::int FROM aula_actividad_comentarios c
           WHERE c.compartida_id = s.id AND c.estado = 'publicado') AS comentarios
    FROM aula_actividad_compartidas s
    JOIN aula_activities a ON a.id = s.activity_id
    JOIN aula_users u ON u.id = s.user_id
    LEFT JOIN aula_files f ON f.id = s.file_id AND f.deleted_at IS NULL`;

const entregaPublica = (f, yo) => ({
  id: f.id,
  autor: autorDe(f),
  mia: f.user_id === yo,
  mensaje: f.mensaje || '',
  texto: f.text_body || '',
  enlace: f.link_url || null,
  archivo: f.file_id && f.original_name
    ? { id: f.file_id, nombre: f.original_name, extension: f.extension, peso: Number(f.size_bytes) }
    : null,
  fecha: f.created_at,
  editada: Boolean(f.editado_at),
  utiles: f.utiles,
  meSirvio: Boolean(f.me_sirvio),
  comentarios: f.comentarios,
});

export async function grupoDeActividad(db, user, courseId, activityId, { pagina = 1, now = new Date() } = {}) {
  const ctx = await contexto(db, user, courseId, activityId, now);
  const { n: total } = await one(
    db,
    `SELECT count(*)::int AS n FROM aula_actividad_compartidas
      WHERE activity_id = $1 AND estado = 'publicado' AND user_id <> $2`,
    [activityId, user.id],
  );
  const mia = await one(
    db, `${SELECT_ENTREGA} WHERE s.activity_id = $1 AND s.user_id = $2 AND s.estado = 'publicado'`, [activityId, user.id],
  );
  const filas = ctx.verEntregas
    ? await many(
      db,
      // Primero las que nadie ha comentado: que ninguna se quede sin respuesta.
      `SELECT * FROM (${SELECT_ENTREGA}
         WHERE s.activity_id = $1 AND s.user_id <> $2 AND s.estado = 'publicado') e
        ORDER BY (e.comentarios = 0) DESC, e.created_at DESC, e.id DESC
        LIMIT $3 OFFSET $4`,
      [activityId, user.id, ENTREGAS_POR_PAGINA + 1, (pagina - 1) * ENTREGAS_POR_PAGINA],
    )
    : [];
  return {
    actividad: { id: ctx.actividad.id, titulo: ctx.actividad.title },
    puedo: {
      comentar: !ctx.silenciado,
      compartir: Boolean(ctx.matricula) && !ctx.silenciado && ctx.propia?.estado !== 'oculto',
      verEntregas: ctx.verEntregas,
      moderar: ctx.docente,
    },
    minPalabras: MIN_PALABRAS,
    miEntrega: mia ? entregaPublica(mia, user.id) : null,
    entregas: {
      total,
      hayMas: filas.length > ENTREGAS_POR_PAGINA,
      lista: filas.slice(0, ENTREGAS_POR_PAGINA).map((f) => entregaPublica(f, user.id)),
    },
  };
}

/**
 * Muestra al grupo una copia de lo que la persona tiene guardado: su
 * borrador o, si ya envió, su última versión. El contenido sale siempre de
 * la base, donde ya pasó las reglas de formato y tamaño de la actividad.
 */
export async function compartirEntrega(db, user, courseId, activityId, datos = {}, { now = new Date() } = {}) {
  const ctx = await contexto(db, user, courseId, activityId, now);
  exigirVoz(ctx);
  if (!ctx.matricula) throw forbidden('Para compartir una entrega necesitas estar inscrito en el curso.');
  if (ctx.propia?.estado === 'oculto') throw forbidden('El equipo del curso retiró tu entrega compartida. Escríbenos si crees que fue un error.');
  const mensaje = sinDatosPersonales(str(datos?.mensaje, 'mensaje', 'El mensaje', { max: 600, optional: true }), 'mensaje') || null;
  const s = await one(
    db,
    `SELECT s.draft_text, s.draft_link, s.draft_file_id, r.text_body, r.link_url, r.file_id
       FROM aula_submissions s
       LEFT JOIN LATERAL (
         SELECT text_body, link_url, file_id FROM aula_submission_revisions
          WHERE submission_id = s.id ORDER BY revision_number DESC LIMIT 1) r ON TRUE
      WHERE s.activity_id = $1 AND s.enrollment_id = $2`,
    [activityId, ctx.matricula.id],
  );
  const borrador = s && (s.draft_text || s.draft_link || s.draft_file_id);
  const texto = (borrador ? s.draft_text : s?.text_body) || null;
  const enlace = (borrador ? s.draft_link : s?.link_url) || null;
  const archivo = (borrador ? s.draft_file_id : s?.file_id) || null;
  if (!texto && !enlace && !archivo) throw badRequest('Prepara tu entrega antes de compartirla.');
  if (!enlace && !archivo && palabras(texto) < MIN_PALABRAS) {
    throw badRequest(`Desarrolla un poco más tu respuesta antes de compartirla: mínimo ${MIN_PALABRAS} palabras.`);
  }
  sinDatosPersonales(texto, 'texto');
  await db.query(
    `INSERT INTO aula_actividad_compartidas (activity_id, user_id, mensaje, text_body, link_url, file_id, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     ON CONFLICT (activity_id, user_id) DO UPDATE
        SET mensaje = EXCLUDED.mensaje, text_body = EXCLUDED.text_body, link_url = EXCLUDED.link_url,
            file_id = EXCLUDED.file_id, estado = 'publicado', editado_at = EXCLUDED.created_at
      WHERE aula_actividad_compartidas.estado <> 'oculto'`,
    [activityId, user.id, mensaje, texto, enlace, archivo, now],
  );
  return grupoDeActividad(db, user, courseId, activityId, { now });
}

export async function dejarDeCompartir(db, user, courseId, activityId, { now = new Date() } = {}) {
  await contexto(db, user, courseId, activityId, now);
  await db.query(
    `UPDATE aula_actividad_compartidas SET estado = 'eliminado'
      WHERE activity_id = $1 AND user_id = $2 AND estado = 'publicado'`,
    [activityId, user.id],
  );
  return grupoDeActividad(db, user, courseId, activityId, { now });
}

/** La entrega compartida, si esta persona puede verla. */
async function entregaVisible(db, ctx, user, entregaId) {
  const e = await one(
    db,
    `SELECT id, user_id FROM aula_actividad_compartidas
      WHERE id = $1 AND activity_id = $2 AND estado = 'publicado'`,
    [entregaId, ctx.actividad.id],
  );
  if (!e || !(ctx.verEntregas || e.user_id === user.id)) throw notFound('No encontramos esa entrega compartida.');
  return e;
}

export async function marcarUtil(db, user, courseId, activityId, entregaId, activo, { now = new Date() } = {}) {
  const ctx = await contexto(db, user, courseId, activityId, now);
  const e = await entregaVisible(db, ctx, user, entregaId);
  if (e.user_id === user.id) throw badRequest('Es tu propia entrega.');
  if (activo) {
    exigirVoz(ctx);
    await db.query(
      `INSERT INTO aula_actividad_utiles (compartida_id, user_id, created_at) VALUES ($1, $2, $3)
       ON CONFLICT DO NOTHING`,
      [entregaId, user.id, now],
    );
  } else {
    await db.query('DELETE FROM aula_actividad_utiles WHERE compartida_id = $1 AND user_id = $2', [entregaId, user.id]);
  }
  const { n } = await one(db, 'SELECT count(*)::int AS n FROM aula_actividad_utiles WHERE compartida_id = $1', [entregaId]);
  return { utiles: n, meSirvio: Boolean(activo) };
}

/** Quien modera el curso retira una entrega compartida (con vuelta atrás desde Comentarios). */
export async function ocultarEntrega(db, user, courseId, activityId, entregaId, { now = new Date() } = {}) {
  const ctx = await contexto(db, user, courseId, activityId, now);
  if (!ctx.docente) throw forbidden('Solo el equipo del curso puede retirar una entrega.');
  await entregaVisible(db, ctx, user, entregaId);
  await db.query("UPDATE aula_actividad_compartidas SET estado = 'oculto' WHERE id = $1", [entregaId]);
  return { ok: true };
}

// ── Conversación ─────────────────────────────────────────────

const SELECT_COMENTARIO = `
  SELECT c.id, c.cuerpo, c.padre_id, c.estado, c.editado_at, c.created_at, c.user_id,
         u.first_name, u.last_name, u.email, ${ES_DOCENTE} AS es_docente
    FROM aula_actividad_comentarios c
    JOIN aula_activities a ON a.id = c.activity_id
    JOIN aula_users u ON u.id = c.user_id`;

async function listar(db, user, ctx, entregaId, pagina) {
  const params = [ctx.actividad.id, entregaId];
  const donde = 'c.activity_id = $1 AND c.compartida_id IS NOT DISTINCT FROM $2::bigint';
  const raices = await many(
    db,
    // Un comentario retirado solo se conserva si sostiene respuestas.
    `${SELECT_COMENTARIO}
      WHERE ${donde} AND c.padre_id IS NULL
        AND (c.estado = 'publicado' OR EXISTS (
          SELECT 1 FROM aula_actividad_comentarios h WHERE h.padre_id = c.id AND h.estado = 'publicado'))
      ORDER BY c.created_at DESC, c.id DESC LIMIT $3 OFFSET $4`,
    [...params, POR_PAGINA + 1, (pagina - 1) * POR_PAGINA],
  );
  const visibles = raices.slice(0, POR_PAGINA);
  const respuestas = visibles.length
    ? await many(
      db,
      `${SELECT_COMENTARIO} WHERE c.padre_id = ANY($1::bigint[]) AND c.estado = 'publicado' ORDER BY c.created_at, c.id`,
      [visibles.map((r) => r.id)],
    )
    : [];
  const { n } = await one(
    db, `SELECT count(*)::int AS n FROM aula_actividad_comentarios c WHERE ${donde} AND c.estado = 'publicado'`, params,
  );
  const publico = (f) => {
    const c = comentarioPublico(f, user.id, ctx.docente);
    return { ...c, autor: c.retirado ? { nombre: '', iniciales: '' } : autorDe(f) };
  };
  return {
    total: n,
    hayMas: raices.length > POR_PAGINA,
    comentarios: visibles.map((r) => ({
      ...publico(r), respuestas: respuestas.filter((x) => x.padre_id === r.id).map(publico),
    })),
  };
}

export async function comentariosDeActividad(db, user, courseId, activityId, { entregaId = null, pagina = 1, now = new Date() } = {}) {
  const ctx = await contexto(db, user, courseId, activityId, now);
  if (entregaId) await entregaVisible(db, ctx, user, entregaId);
  return listar(db, user, ctx, entregaId, pagina);
}

async function avisar(db, { user, courseId, activityId, titulo, comentarioId, padre, entrega, cuerpo, now }) {
  const yo = await one(db, 'SELECT first_name, last_name, email FROM aula_users WHERE id = $1', [user.id]);
  const quien = nombrePublico(yo);
  const ruta = await rutaDeActividad(db, courseId, activityId);
  const equipo = await many(
    db,
    `SELECT t.user_id FROM aula_course_teachers t
       JOIN aula_users u ON u.id = t.user_id AND u.deleted_at IS NULL AND u.status = 'active'
      WHERE t.course_id = $1`,
    [courseId],
  );
  const delEquipo = new Set(equipo.map((e) => e.user_id));
  const avisados = new Set([user.id]);
  const uno = async (userId, title, link) => {
    if (avisados.has(userId)) return;
    avisados.add(userId);
    await notify(db, {
      userId, type: 'actividad_comentario', title, body: cuerpo.slice(0, 140), link,
      dedupeKey: `actividad-comentario-${comentarioId}`, now,
    });
  };
  const ancla = `#${entrega ? `entrega-${entrega.id}` : 'conversacion'}`;
  if (padre) {
    const link = delEquipo.has(padre.user_id) ? `${rutaDocente(courseId, activityId)}${ancla}` : `${ruta}${ancla}`;
    await uno(padre.user_id, `${quien} respondió tu comentario`, link);
  }
  if (entrega) await uno(entrega.user_id, `${quien} comentó tu entrega`, `${ruta}${ancla}`);
  // Una pregunta nueva sobre el caso le llega al equipo del curso.
  if (!padre && !entrega) {
    const destinos = equipo.length
      ? equipo
      : await many(db, "SELECT id AS user_id FROM aula_users WHERE role = 'admin' AND status = 'active' AND deleted_at IS NULL");
    for (const d of destinos) await uno(d.user_id, `${quien} escribió en «${titulo}»`, `${rutaDocente(courseId, activityId)}${ancla}`);
  }
}

export async function comentarActividad(db, user, courseId, activityId, datos = {}, { now = new Date() } = {}) {
  const ctx = await contexto(db, user, courseId, activityId, now);
  exigirVoz(ctx);
  const cuerpo = sinDatosPersonales(validarCuerpo(datos?.cuerpo));
  const entrega = datos?.entregaId ? await entregaVisible(db, ctx, user, Number(datos.entregaId)) : null;
  let padre = null;
  if (datos?.padreId) {
    padre = await one(
      db,
      `SELECT id, padre_id, user_id FROM aula_actividad_comentarios
        WHERE id = $1 AND activity_id = $2 AND compartida_id IS NOT DISTINCT FROM $3::bigint AND estado = 'publicado'`,
      [Number(datos.padreId), activityId, entrega?.id || null],
    );
    if (!padre) throw badRequest('No encontramos el comentario al que respondes.', { field: 'padreId' });
  }
  await limite(db, 'aula_actividad_comentarios', user.id, { max: 30, minutos: 60, now });
  const fila = await one(
    db,
    `INSERT INTO aula_actividad_comentarios (activity_id, compartida_id, user_id, cuerpo, padre_id, created_at)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
    [activityId, entrega?.id || null, user.id, cuerpo, padre ? padre.padre_id || padre.id : null, now],
  );
  await avisar(db, {
    user, courseId, activityId, titulo: ctx.actividad.title, comentarioId: fila.id, padre, entrega, cuerpo, now,
  });
  return listar(db, user, ctx, entrega?.id || null, 1);
}

/** Retirar: lo propio, o cualquiera si es del equipo del curso. */
export async function retirarDeActividad(db, user, courseId, activityId, comentarioId, { now = new Date() } = {}) {
  const ctx = await contexto(db, user, courseId, activityId, now);
  const fila = await one(
    db,
    `UPDATE aula_actividad_comentarios
        SET estado = CASE WHEN user_id = $3 THEN 'eliminado' ELSE 'oculto' END
      WHERE id = $1 AND activity_id = $2 AND estado = 'publicado' AND (user_id = $3 OR $4::boolean) RETURNING id`,
    [comentarioId, activityId, user.id, ctx.docente],
  );
  if (!fila) throw forbidden('Solo puedes borrar tus propios comentarios.');
  return { ok: true };
}

export async function editarDeActividad(db, user, courseId, activityId, comentarioId, cuerpo, { now = new Date() } = {}) {
  const ctx = await contexto(db, user, courseId, activityId, now);
  exigirVoz(ctx);
  const texto = sinDatosPersonales(validarCuerpo(cuerpo));
  const fila = await one(
    db,
    `UPDATE aula_actividad_comentarios SET cuerpo = $4, editado_at = $5
      WHERE id = $1 AND activity_id = $2 AND user_id = $3 AND estado = 'publicado' RETURNING id`,
    [comentarioId, activityId, user.id, texto, now],
  );
  if (!fila) throw forbidden('Solo puedes editar tus propios comentarios.');
  return { ok: true };
}

/** Reportar un comentario o una entrega que la persona sí puede ver. */
export async function reportarEnActividad(db, user, courseId, activityId, { comentarioId = null, entregaId = null, motivo = null }, { now = new Date() } = {}) {
  const ctx = await contexto(db, user, courseId, activityId, now);
  if (comentarioId) {
    const c = await one(
      db, "SELECT compartida_id FROM aula_actividad_comentarios WHERE id = $1 AND activity_id = $2 AND estado = 'publicado'",
      [comentarioId, activityId],
    );
    if (!c) throw notFound('No encontramos ese comentario.');
    if (c.compartida_id) await entregaVisible(db, ctx, user, c.compartida_id);
  } else {
    await entregaVisible(db, ctx, user, entregaId);
  }
  await db.query(
    `INSERT INTO reportes_de_contenido (tipo, objeto_id, user_id, motivo) VALUES ($1, $2, $3, $4)
     ON CONFLICT (tipo, objeto_id, user_id) DO UPDATE SET motivo = EXCLUDED.motivo, resuelto_at = NULL`,
    [comentarioId ? 'comentario_actividad' : 'comentario_entrega', comentarioId || entregaId, user.id,
      str(motivo, 'motivo', 'El motivo', { max: 500, optional: true }) || null],
  );
  return { ok: true };
}
