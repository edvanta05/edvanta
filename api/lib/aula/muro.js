/**
 * El muro: preguntas, casos sin datos de pacientes, recursos y encuestas.
 * Se pagina por id hacia atrás; los conteos salen de la base, nunca se
 * inventan ni se redondean.
 */
import { many, one } from './db.js';
import { badRequest, id as idField, int, notFound, oneOf, str, strList } from './http.js';
import { AREAS, AUTOR, autorDe, enlaceSeguro, limite, sinDatosPersonales } from './comunidad.js';
import { notify } from './notify.js';

const TIPOS = ['pregunta', 'caso', 'recurso', 'encuesta'];
const POR_PAGINA = 15;

const SELECT = `
  SELECT m.id, m.user_id, m.tipo, m.area, m.cuerpo, m.enlace, m.course_id, m.opciones, m.created_at, ${AUTOR()},
         c.title AS curso_titulo, c.cover_url AS curso_portada, c.cover_file_id AS curso_archivo,
         (SELECT ps.slug FROM public_slugs ps WHERE ps.entity = 'aula' AND ps.entity_id = c.id AND ps.is_current LIMIT 1) AS curso_slug,
         (SELECT count(*)::int FROM aula_muro_reacciones r WHERE r.muro_id = m.id AND r.tipo = 'sirve') AS sirve,
         (SELECT count(*)::int FROM aula_muro_respuestas r WHERE r.muro_id = m.id AND r.retirada_at IS NULL) AS respuestas,
         EXISTS (SELECT 1 FROM aula_muro_reacciones r WHERE r.muro_id = m.id AND r.tipo = 'sirve' AND r.user_id = $1) AS me_sirve,
         EXISTS (SELECT 1 FROM aula_muro_reacciones r WHERE r.muro_id = m.id AND r.tipo = 'guardado' AND r.user_id = $1) AS guardado
    FROM aula_muro m
    JOIN aula_users u ON u.id = m.user_id
    LEFT JOIN aula_perfiles p ON p.user_id = u.id
    LEFT JOIN aula_courses c ON c.id = m.course_id AND c.deleted_at IS NULL AND c.status = 'publicado' AND c.kind = 'edvanta'`;

async function votosDe(db, ids, userId) {
  if (!ids.length) return new Map();
  const filas = await many(
    db,
    `SELECT muro_id, opcion, count(*)::int AS n, bool_or(user_id = $2) AS mio
       FROM aula_muro_votos WHERE muro_id = ANY($1::bigint[]) GROUP BY muro_id, opcion`,
    [ids, userId],
  );
  const mapa = new Map();
  for (const f of filas) {
    if (!mapa.has(f.muro_id)) mapa.set(f.muro_id, []);
    mapa.get(f.muro_id).push(f);
  }
  return mapa;
}

function encuestaDe(row, votos = []) {
  if (row.tipo !== 'encuesta') return null;
  const mio = votos.find((v) => v.mio)?.opcion ?? null;
  const total = votos.reduce((s, v) => s + v.n, 0);
  return {
    total,
    miVoto: mio,
    // El reparto se ve después de votar: antes condicionaría la respuesta.
    opciones: row.opciones.map((texto, k) => ({
      texto, votos: mio === null ? null : (votos.find((v) => v.opcion === k)?.n || 0),
    })),
  };
}

function vista(row, userId, votos) {
  return {
    id: row.id,
    tipo: row.tipo,
    area: row.area,
    areaNombre: AREAS[row.area],
    cuerpo: row.cuerpo,
    enlace: row.enlace,
    curso: row.curso_titulo ? {
      id: row.course_id, slug: row.curso_slug, titulo: row.curso_titulo, portada: row.curso_portada, archivo: row.curso_archivo,
    } : null,
    encuesta: encuestaDe(row, votos.get(row.id)),
    autor: autorDe(row, userId),
    creadaEl: row.created_at,
    sirve: row.sirve,
    respuestas: row.respuestas,
    meSirve: row.me_sirve,
    guardado: row.guardado,
  };
}

export async function listarMuro(db, user, { area, antes, filtro, autor } = {}) {
  const params = [user.id];
  const donde = ['m.retirada_at IS NULL'];
  const con = (sql, valor) => { params.push(valor); donde.push(sql.replace('?', `$${params.length}`)); };
  if (area) con('m.area = ?', oneOf(area, 'area', 'El área', Object.keys(AREAS)));
  if (antes) con('m.id < ?', idField(antes, 'antes', 'La posición'));
  if (filtro === 'guardados') donde.push(`EXISTS (SELECT 1 FROM aula_muro_reacciones g WHERE g.muro_id = m.id AND g.user_id = $1 AND g.tipo = 'guardado')`);
  if (autor === 'yo') donde.push('m.user_id = $1');
  params.push(POR_PAGINA + 1);
  const filas = await many(db, `${SELECT} WHERE ${donde.join(' AND ')} ORDER BY m.id DESC LIMIT $${params.length}`, params);
  const hayMas = filas.length > POR_PAGINA;
  const pagina = filas.slice(0, POR_PAGINA);
  const votos = await votosDe(db, pagina.filter((f) => f.tipo === 'encuesta').map((f) => f.id), user.id);
  return { items: pagina.map((f) => vista(f, user.id, votos)), siguiente: hayMas ? pagina[pagina.length - 1].id : null };
}

export async function verPublicacion(db, user, muroId) {
  const row = await one(db, `${SELECT} WHERE m.id = $2 AND m.retirada_at IS NULL`, [user.id, muroId]);
  if (!row) throw notFound('Esta publicación ya no está disponible.');
  return vista(row, user.id, await votosDe(db, [row.id], user.id));
}

export async function publicar(db, user, datos = {}, now = new Date()) {
  const tipo = oneOf(datos.tipo, 'tipo', 'El tipo de publicación', TIPOS);
  const area = oneOf(datos.area, 'area', 'El área', Object.keys(AREAS));
  const cuerpo = sinDatosPersonales(str(datos.cuerpo, 'cuerpo', 'El texto', { min: 3, max: 2000 }));
  const enlace = enlaceSeguro(datos.enlace);
  let opciones = [];
  if (tipo === 'encuesta') {
    opciones = strList(datos.opciones, 'opciones', 'Las opciones', { maxItems: 5, maxLength: 80 });
    if (opciones.length < 2) throw badRequest('Una encuesta necesita al menos dos opciones distintas.', { field: 'opciones' });
    opciones.forEach((o) => sinDatosPersonales(o, 'opciones'));
  }
  if (tipo === 'recurso' && !enlace && !datos.courseId) {
    throw badRequest('Agrega el enlace del recurso que quieres compartir.', { field: 'enlace' });
  }
  let courseId = null;
  if (datos.courseId) {
    courseId = idField(datos.courseId, 'courseId', 'El curso');
    const c = await one(db, `SELECT 1 FROM aula_courses WHERE id = $1 AND kind = 'edvanta' AND status = 'publicado' AND deleted_at IS NULL`, [courseId]);
    if (!c) throw badRequest('Ese curso ya no está disponible.', { field: 'courseId' });
  }
  await limite(db, 'aula_muro', user.id, { max: 8, minutos: 60, now });
  const { id } = await one(
    db,
    `INSERT INTO aula_muro (user_id, tipo, area, cuerpo, enlace, course_id, opciones, created_at, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $8) RETURNING id`,
    [user.id, tipo, area, cuerpo, enlace, courseId, opciones, now],
  );
  return verPublicacion(db, user, id);
}

async function abierta(db, muroId) {
  const m = await one(db, 'SELECT id, user_id, tipo, opciones, cuerpo FROM aula_muro WHERE id = $1 AND retirada_at IS NULL', [muroId]);
  if (!m) throw notFound('Esta publicación ya no está disponible.');
  return m;
}

export async function reaccionar(db, user, muroId, tipo, activo, now) {
  await abierta(db, muroId);
  if (activo) {
    await db.query('INSERT INTO aula_muro_reacciones (muro_id, user_id, tipo, created_at) VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING', [muroId, user.id, tipo, now]);
  } else {
    await db.query('DELETE FROM aula_muro_reacciones WHERE muro_id = $1 AND user_id = $2 AND tipo = $3', [muroId, user.id, tipo]);
  }
  return verPublicacion(db, user, muroId);
}

export async function votar(db, user, muroId, opcion, now) {
  const m = await abierta(db, muroId);
  if (m.tipo !== 'encuesta') throw badRequest('Esta publicación no es una encuesta.');
  const k = int(opcion, 'opcion', 'La opción', { min: 0, max: m.opciones.length - 1 });
  await db.query(
    `INSERT INTO aula_muro_votos (muro_id, user_id, opcion, created_at) VALUES ($1, $2, $3, $4)
     ON CONFLICT (muro_id, user_id) DO UPDATE SET opcion = EXCLUDED.opcion`,
    [muroId, user.id, k, now],
  );
  return verPublicacion(db, user, muroId);
}

export async function respuestasDe(db, user, muroId) {
  await abierta(db, muroId);
  const filas = await many(
    db,
    `SELECT r.id, r.cuerpo, r.created_at, ${AUTOR()}
       FROM aula_muro_respuestas r JOIN aula_users u ON u.id = r.user_id LEFT JOIN aula_perfiles p ON p.user_id = u.id
      WHERE r.muro_id = $1 AND r.retirada_at IS NULL ORDER BY r.id LIMIT 200`,
    [muroId],
  );
  return filas.map((f) => ({ id: f.id, cuerpo: f.cuerpo, creadaEl: f.created_at, autor: autorDe(f, user.id) }));
}

export async function responder(db, user, muroId, texto, now) {
  const m = await abierta(db, muroId);
  const cuerpo = sinDatosPersonales(str(texto, 'cuerpo', 'La respuesta', { max: 1000 }));
  await limite(db, 'aula_muro_respuestas', user.id, { max: 40, minutos: 60, now });
  const { id } = await one(
    db,
    'INSERT INTO aula_muro_respuestas (muro_id, user_id, cuerpo, created_at) VALUES ($1, $2, $3, $4) RETURNING id',
    [muroId, user.id, cuerpo, now],
  );
  if (m.user_id !== user.id) {
    await notify(db, {
      userId: m.user_id,
      type: 'muro_respuesta',
      title: 'Respondieron tu publicación',
      body: cuerpo.slice(0, 140),
      link: `/aula/muro?p=${muroId}`,
      dedupeKey: `muro-respuesta-${id}`,
      now,
    });
  }
  return respuestasDe(db, user, muroId);
}
