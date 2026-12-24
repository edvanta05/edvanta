/**
 * El muro: la red profesional de la comunidad.
 *
 * Publicaciones de texto (con fondo de color si son cortas), con fotos o
 * con un PDF; preguntas, casos sin datos de pacientes, recursos y
 * encuestas. Cinco reacciones profesionales, respuestas en hilo,
 * compartir con un comentario y la respuesta que resolvió una pregunta.
 *
 * Los conteos salen de la base, nunca se inventan ni se redondean. El
 * orden «Para ti» vive en feed.js; aquí se arma lo que se muestra.
 */
import { many, one } from './db.js';
import {
  badRequest, bogotaYmd, conflict, forbidden, id as idField, int, notFound, oneOf, str, strList,
} from './http.js';
import { AREAS, AUTOR, autorDe, enlaceSeguro, limite, sinDatosPersonales } from './comunidad.js';
import { ordenarParaTi } from './feed.js';
import { notify } from './notify.js';

export const TIPOS = ['publicacion', 'pregunta', 'caso', 'recurso', 'encuesta'];
export const AREAS_DEL_MURO = ['general', ...Object.keys(AREAS)];
export const NOMBRE_AREA = { general: 'General', ...AREAS };
export const REACCIONES = ['sirve', 'celebro', 'apoyo', 'interesante', 'aprendi'];
export const FONDOS = ['menta', 'lavanda', 'noche', 'arena', 'coral'];
export const ORDENES = ['para-ti', 'siguiendo', 'recientes'];
const CON_ADJUNTOS = ['publicacion', 'pregunta', 'caso', 'recurso'];
const MAX_FOTOS = 6;
const MAX_FONDO = 200;
const POR_PAGINA = 15;
// Avisos a quien publica cuando su publicación llega a estos números.
export const HITOS_REACCIONES = [3, 10, 25, 50, 100];
export const HITOS_ALCANCE = [10, 50, 100, 500, 1000];

const IMAGENES = ['png', 'jpg', 'jpeg', 'webp'];

const SELECT = `
  SELECT m.id, m.user_id, m.tipo, m.area, m.cuerpo, m.enlace, m.course_id, m.opciones, m.fondo,
         m.compartida_de, m.resuelta_por, m.editada_at, m.created_at, ${AUTOR()},
         c.title AS curso_titulo, c.cover_url AS curso_portada, c.cover_file_id AS curso_archivo,
         (SELECT ps.slug FROM public_slugs ps WHERE ps.entity = 'aula' AND ps.entity_id = c.id AND ps.is_current LIMIT 1) AS curso_slug,
         (SELECT count(*)::int FROM aula_muro_respuestas r WHERE r.muro_id = m.id AND r.retirada_at IS NULL) AS respuestas,
         (SELECT count(*)::int FROM aula_muro x WHERE x.compartida_de = m.id AND x.retirada_at IS NULL) AS compartidos,
         EXISTS (SELECT 1 FROM aula_muro_reacciones r WHERE r.muro_id = m.id AND r.tipo = 'guardado' AND r.user_id = $1) AS guardado,
         EXISTS (SELECT 1 FROM aula_seguimientos s WHERE s.seguidor_id = $1 AND s.seguido_id = m.user_id) AS sigo_autor,
         CASE WHEN m.user_id = $1 THEN (SELECT count(*)::int FROM aula_muro_vistas v WHERE v.muro_id = m.id) END AS mi_alcance,
         CASE WHEN m.user_id = $1 THEN (SELECT COALESCE(sum(v.veces), 0)::int FROM aula_muro_vistas v WHERE v.muro_id = m.id) END AS mis_impresiones
    FROM aula_muro m
    JOIN aula_users u ON u.id = m.user_id
    LEFT JOIN aula_perfiles p ON p.user_id = u.id
    LEFT JOIN aula_courses c ON c.id = m.course_id AND c.deleted_at IS NULL AND c.status = 'publicado' AND c.kind = 'edvanta'`;

async function porMuro(db, sql, params) {
  if (!params[0].length) return new Map();
  const filas = await many(db, sql, params);
  const mapa = new Map();
  for (const f of filas) {
    if (!mapa.has(f.muro_id)) mapa.set(f.muro_id, []);
    mapa.get(f.muro_id).push(f);
  }
  return mapa;
}

const votosDe = (db, ids, userId) => porMuro(
  db,
  `SELECT muro_id, opcion, count(*)::int AS n, bool_or(user_id = $2) AS mio
     FROM aula_muro_votos WHERE muro_id = ANY($1::bigint[]) GROUP BY muro_id, opcion`,
  [ids, userId],
);

const reaccionesDe = (db, ids, userId) => porMuro(
  db,
  `SELECT muro_id, tipo, count(*)::int AS n, bool_or(user_id = $2) AS mia
     FROM aula_muro_reacciones WHERE muro_id = ANY($1::bigint[]) AND tipo <> 'guardado' GROUP BY muro_id, tipo`,
  [ids, userId],
);

const adjuntosDe = (db, ids) => porMuro(
  db,
  `SELECT a.muro_id, a.id, a.file_id, a.clase, a.orden, a.alt, f.original_name, f.size_bytes
     FROM aula_muro_adjuntos a JOIN aula_files f ON f.id = a.file_id AND f.deleted_at IS NULL
    WHERE a.muro_id = ANY($1::bigint[]) ORDER BY a.muro_id, a.orden, a.id`,
  [ids],
);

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

function reaccionesVista(filas = []) {
  const tipos = Object.fromEntries(REACCIONES.map((t) => [t, 0]));
  let mia = null;
  for (const f of filas) {
    tipos[f.tipo] = f.n;
    if (f.mia) mia = f.tipo;
  }
  return { total: filas.reduce((s, f) => s + f.n, 0), tipos, mia };
}

function vista(row, userId, extra) {
  const reacciones = reaccionesVista(extra.reacciones.get(row.id));
  return {
    id: row.id,
    tipo: row.tipo,
    area: row.area,
    areaNombre: NOMBRE_AREA[row.area],
    cuerpo: row.cuerpo,
    fondo: row.fondo || null,
    enlace: row.enlace,
    curso: row.curso_titulo ? {
      id: row.course_id, slug: row.curso_slug, titulo: row.curso_titulo, portada: row.curso_portada, archivo: row.curso_archivo,
    } : null,
    encuesta: encuestaDe(row, extra.votos.get(row.id)),
    adjuntos: (extra.adjuntos.get(row.id) || []).map((a) => ({
      id: a.id, fileId: a.file_id, clase: a.clase, nombre: a.original_name, tamano: a.size_bytes, alt: a.alt || '',
    })),
    compartida: row.compartida_de ? (extra.originales.get(row.compartida_de) || { id: row.compartida_de, retirada: true }) : null,
    autor: autorDe(row, userId),
    sigoAutor: row.sigo_autor,
    creadaEl: row.created_at,
    editadaEl: row.editada_at,
    // «sirve» y «meSirve» se conservan: los usan pantallas y pruebas anteriores.
    sirve: reacciones.tipos.sirve,
    meSirve: reacciones.mia === 'sirve',
    reacciones,
    respuestas: row.respuestas,
    compartidos: row.compartidos,
    guardado: row.guardado,
    resuelta: Boolean(row.resuelta_por),
    resueltaPor: row.resuelta_por,
    alcance: row.mi_alcance ?? null,
    impresiones: row.mis_impresiones ?? null,
    motivo: extra.motivos?.get(row.id) || null,
  };
}

/**
 * Arma las publicaciones de una lista de ids, en ese orden, con un número
 * fijo de consultas. Las retiradas no se devuelven.
 */
export async function cargarVistas(db, userId, ids, { motivos = null, anidada = false } = {}) {
  if (!ids.length) return [];
  const filas = await many(db, `${SELECT} WHERE m.id = ANY($2::bigint[]) AND m.retirada_at IS NULL`, [userId, ids]);
  const visibles = filas.map((f) => f.id);
  const [votos, reacciones, adjuntos] = await Promise.all([
    votosDe(db, filas.filter((f) => f.tipo === 'encuesta').map((f) => f.id), userId),
    reaccionesDe(db, visibles, userId),
    adjuntosDe(db, visibles),
  ]);
  const originales = new Map();
  // Lo compartido se muestra adentro, un solo nivel.
  const ids2 = anidada ? [] : [...new Set(filas.map((f) => f.compartida_de).filter(Boolean))];
  if (ids2.length) {
    for (const o of await cargarVistas(db, userId, ids2, { anidada: true })) originales.set(o.id, { ...o, compartida: null });
  }
  const extra = { votos, reacciones, adjuntos, originales, motivos };
  const porId = new Map(filas.map((f) => [f.id, vista(f, userId, extra)]));
  return ids.map((x) => porId.get(Number(x))).filter(Boolean);
}

// ─── Lista ──────────────────────────────────────────────────

/** El cursor de «Para ti» lleva la página y el instante que congela la lista. */
const cursorParaTi = (valor) => {
  const m = /^(\d{1,3})\.(\d{10,14})$/.exec(String(valor || ''));
  return m ? { pagina: Number(m[1]), corte: new Date(Number(m[2])) } : null;
};

export async function listarMuro(db, user, consulta = {}, now = new Date()) {
  const { area, antes, filtro, autor, cursor } = consulta;
  const params = [user.id];
  const donde = ['m.retirada_at IS NULL'];
  const con = (sql, valor) => { params.push(valor); donde.push(sql.replace('?', `$${params.length}`)); };
  const areaElegida = area ? oneOf(area, 'area', 'El área', AREAS_DEL_MURO) : null;
  let orden = consulta.orden ? oneOf(consulta.orden, 'orden', 'El orden', ORDENES) : 'recientes';
  // Guardados y la actividad de una persona se leen siempre en orden de llegada.
  if (filtro === 'guardados' || autor) orden = 'recientes';

  if (orden === 'para-ti') {
    const c = cursorParaTi(cursor) || { pagina: 0, corte: now };
    const { ids, motivos, hayMas } = await ordenarParaTi(db, user, {
      area: areaElegida, corte: c.corte, pagina: c.pagina, porPagina: POR_PAGINA, now,
    });
    const items = await cargarVistas(db, user.id, ids, { motivos });
    return { items, siguiente: hayMas ? `${c.pagina + 1}.${c.corte.getTime()}` : null, orden };
  }

  if (areaElegida) con('m.area = ?', areaElegida);
  const desde = antes || (cursor && /^\d+$/.test(String(cursor)) ? cursor : null);
  if (desde) con('m.id < ?', idField(desde, 'antes', 'La posición'));
  if (filtro === 'guardados') donde.push(`EXISTS (SELECT 1 FROM aula_muro_reacciones g WHERE g.muro_id = m.id AND g.user_id = $1 AND g.tipo = 'guardado')`);
  if (autor === 'yo') donde.push('m.user_id = $1');
  else if (autor) {
    // La actividad de otra persona se lista solo si dejó ver su perfil.
    const otro = idField(autor, 'autor', 'La persona');
    if (otro !== user.id && user.role !== 'admin') {
      const p = await one(db, 'SELECT visible FROM aula_perfiles WHERE user_id = $1', [otro]);
      if (!p?.visible) throw notFound('Este perfil no está disponible.');
    }
    con('m.user_id = ?', otro);
  }
  // Lo que marcaste «No me interesa» tampoco vuelve en el perfil de quien lo escribió.
  if (!filtro && autor !== 'yo') donde.push('NOT EXISTS (SELECT 1 FROM aula_muro_ocultas o WHERE o.user_id = $1 AND o.muro_id = m.id)');
  if (orden === 'siguiendo') {
    donde.push('(m.user_id = $1 OR EXISTS (SELECT 1 FROM aula_seguimientos s WHERE s.seguidor_id = $1 AND s.seguido_id = m.user_id))');
  }
  params.push(POR_PAGINA + 1);
  const filas = await many(
    db,
    `SELECT m.id FROM aula_muro m JOIN aula_users u ON u.id = m.user_id
      WHERE ${donde.join(' AND ')} ORDER BY m.id DESC LIMIT $${params.length}`,
    params,
  );
  const hayMas = filas.length > POR_PAGINA;
  const ids = filas.slice(0, POR_PAGINA).map((f) => f.id);
  const items = await cargarVistas(db, user.id, ids);
  return { items, siguiente: hayMas ? ids[ids.length - 1] : null, orden };
}

/** Cuántas publicaciones llegaron después de la más nueva que se ve. */
export async function nuevasDesde(db, user, despues) {
  const desde = idField(despues, 'despues', 'La posición');
  const { n } = await one(
    db,
    `SELECT count(*)::int AS n FROM aula_muro m
      WHERE m.id > $2 AND m.retirada_at IS NULL AND m.user_id <> $1
        AND NOT EXISTS (SELECT 1 FROM aula_muro_ocultas o WHERE o.user_id = $1 AND o.muro_id = m.id)`,
    [user.id, desde],
  );
  return { nuevas: n };
}

export async function verPublicacion(db, user, muroId) {
  const [p] = await cargarVistas(db, user.id, [muroId]);
  if (!p) throw notFound('Esta publicación ya no está disponible.');
  return p;
}

// ─── Publicar ───────────────────────────────────────────────

/** Fotos o un PDF que subió esta misma persona y todavía no usa nadie. */
async function adjuntosValidos(db, user, valor, tipo) {
  if (valor === undefined || valor === null) return [];
  if (!Array.isArray(valor)) throw badRequest('Los adjuntos no tienen un formato válido.', { field: 'adjuntos' });
  if (!valor.length) return [];
  if (!CON_ADJUNTOS.includes(tipo)) throw badRequest('Este tipo de publicación no lleva fotos ni documentos.', { field: 'adjuntos' });
  if (valor.length > MAX_FOTOS) throw badRequest(`Puedes adjuntar hasta ${MAX_FOTOS} fotos.`, { field: 'adjuntos' });
  const pedidos = valor.map((a, i) => ({
    fileId: idField(a?.fileId, 'adjuntos', 'El archivo'),
    alt: str(a?.alt, 'adjuntos', 'La descripción de la foto', { max: 300, optional: true }),
    orden: i,
  }));
  const ids = [...new Set(pedidos.map((a) => a.fileId))];
  if (ids.length !== pedidos.length) throw badRequest('Un archivo está repetido.', { field: 'adjuntos' });
  const filas = await many(
    db,
    `SELECT f.id, f.extension FROM aula_files f
      WHERE f.id = ANY($1::bigint[]) AND f.uploaded_by = $2 AND f.purpose = 'muro' AND f.status = 'listo' AND f.deleted_at IS NULL
        AND NOT EXISTS (SELECT 1 FROM aula_muro_adjuntos a WHERE a.file_id = f.id)`,
    [ids, user.id],
  );
  if (filas.length !== ids.length) throw badRequest('Uno de los archivos ya no está disponible. Vuelve a subirlo.', { field: 'adjuntos' });
  const ext = new Map(filas.map((f) => [f.id, f.extension]));
  const lista = pedidos.map((a) => ({ ...a, clase: ext.get(a.fileId) === 'pdf' ? 'pdf' : 'imagen' }));
  const pdfs = lista.filter((a) => a.clase === 'pdf').length;
  if (pdfs && lista.length > 1) throw badRequest('Un documento PDF va solo: publícalo sin fotos.', { field: 'adjuntos' });
  if (lista.some((a) => a.clase === 'imagen' && !IMAGENES.includes(ext.get(a.fileId)))) {
    throw badRequest('Las fotos deben ser JPG, PNG o WEBP.', { field: 'adjuntos' });
  }
  lista.forEach((a) => sinDatosPersonales(a.alt, 'adjuntos'));
  return lista;
}

async function originalParaCompartir(db, valor) {
  if (!valor) return null;
  const pedida = idField(valor, 'compartir', 'La publicación');
  const o = await one(db, 'SELECT id, user_id, compartida_de FROM aula_muro WHERE id = $1 AND retirada_at IS NULL', [pedida]);
  if (!o) throw notFound('La publicación que quieres compartir ya no está disponible.');
  if (!o.compartida_de) return o;
  // Compartir algo compartido es compartir el original.
  const raiz = await one(db, 'SELECT id, user_id FROM aula_muro WHERE id = $1 AND retirada_at IS NULL', [o.compartida_de]);
  if (!raiz) throw notFound('La publicación original ya no está disponible.');
  return raiz;
}

export async function publicar(db, user, datos = {}, now = new Date()) {
  const tipo = datos.tipo ? oneOf(datos.tipo, 'tipo', 'El tipo de publicación', TIPOS) : 'publicacion';
  const area = datos.area ? oneOf(datos.area, 'area', 'El área', AREAS_DEL_MURO) : 'general';
  const original = await originalParaCompartir(db, datos.compartir);
  if (original && tipo !== 'publicacion') throw badRequest('Lo compartido va como publicación.', { field: 'tipo' });
  const adjuntos = await adjuntosValidos(db, user, datos.adjuntos, tipo);
  if (original && adjuntos.length) throw badRequest('Al compartir no se agregan fotos ni documentos.', { field: 'adjuntos' });
  const sinTexto = adjuntos.length > 0 || Boolean(original);
  const cuerpo = sinDatosPersonales(str(datos.cuerpo, 'cuerpo', 'El texto', {
    min: 3, max: tipo === 'publicacion' ? 3000 : 2000, optional: sinTexto,
  }) || '');
  const enlace = enlaceSeguro(datos.enlace);

  let fondo = null;
  if (datos.fondo) {
    fondo = oneOf(datos.fondo, 'fondo', 'El fondo', FONDOS);
    if (tipo !== 'publicacion' || adjuntos.length || original || enlace || cuerpo.length > MAX_FONDO) {
      throw badRequest(`El fondo de color es para textos de hasta ${MAX_FONDO} caracteres, sin fotos ni enlaces.`, { field: 'fondo' });
    }
  }
  let opciones = [];
  if (tipo === 'encuesta') {
    opciones = strList(datos.opciones, 'opciones', 'Las opciones', { maxItems: 5, maxLength: 80 });
    if (opciones.length < 2) throw badRequest('Una encuesta necesita al menos dos opciones distintas.', { field: 'opciones' });
    opciones.forEach((o) => sinDatosPersonales(o, 'opciones'));
  }
  if (tipo === 'recurso' && !enlace && !datos.courseId && !adjuntos.length) {
    throw badRequest('Agrega el enlace o el PDF del recurso que quieres compartir.', { field: 'enlace' });
  }
  let courseId = null;
  if (datos.courseId) {
    courseId = idField(datos.courseId, 'courseId', 'El curso');
    const c = await one(db, `SELECT 1 FROM aula_courses WHERE id = $1 AND kind = 'edvanta' AND status = 'publicado' AND deleted_at IS NULL`, [courseId]);
    if (!c) throw badRequest('Ese curso ya no está disponible.', { field: 'courseId' });
  }
  await limite(db, 'aula_muro', user.id, { max: 8, minutos: 60, now });
  const id = await db.tx(async (tx) => {
    const fila = await one(
      tx,
      `INSERT INTO aula_muro (user_id, tipo, area, cuerpo, enlace, course_id, opciones, fondo, compartida_de, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $10) RETURNING id`,
      [user.id, tipo, area, cuerpo, enlace, courseId, opciones, fondo, original?.id || null, now],
    );
    for (const a of adjuntos) {
      await tx.query(
        'INSERT INTO aula_muro_adjuntos (muro_id, file_id, clase, orden, alt, created_at) VALUES ($1, $2, $3, $4, $5, $6)',
        [fila.id, a.fileId, a.clase, a.orden, a.alt, now],
      );
    }
    return fila.id;
  });
  if (original && original.user_id !== user.id) {
    await notify(db, {
      userId: original.user_id,
      type: 'muro_compartida',
      title: 'Compartieron tu publicación',
      body: cuerpo ? cuerpo.slice(0, 140) : null,
      link: `/aula/muro?p=${id}`,
      dedupeKey: `muro-compartida-${id}`,
      now,
    });
  }
  return verPublicacion(db, user, id);
}

/** Quien escribió corrige su texto; queda marcado como editado. */
export async function editar(db, user, muroId, datos = {}, now = new Date()) {
  const m = await abierta(db, muroId);
  if (m.user_id !== user.id) throw forbidden('Solo quien publicó puede editar.');
  const tieneAlgoMas = m.compartida_de || (await one(db, 'SELECT 1 FROM aula_muro_adjuntos WHERE muro_id = $1 LIMIT 1', [muroId]));
  const cuerpo = sinDatosPersonales(str(datos.cuerpo, 'cuerpo', 'El texto', {
    min: 3, max: m.tipo === 'publicacion' ? 3000 : 2000, optional: Boolean(tieneAlgoMas),
  }) || '');
  if (m.fondo && cuerpo.length > MAX_FONDO) throw badRequest(`Con fondo de color, el texto admite hasta ${MAX_FONDO} caracteres.`, { field: 'cuerpo' });
  await db.query('UPDATE aula_muro SET cuerpo = $2, editada_at = $3, updated_at = $3 WHERE id = $1', [muroId, cuerpo, now]);
  return verPublicacion(db, user, muroId);
}

async function abierta(db, muroId) {
  const m = await one(db, 'SELECT id, user_id, tipo, opciones, cuerpo, fondo, compartida_de, resuelta_por FROM aula_muro WHERE id = $1 AND retirada_at IS NULL', [muroId]);
  if (!m) throw notFound('Esta publicación ya no está disponible.');
  return m;
}

// ─── Reacciones, guardado, encuesta ─────────────────────────

async function avisarHito(db, { autorId, muroId, cuenta, hitos, clave, titulo, now }) {
  const hito = [...hitos].reverse().find((h) => cuenta >= h);
  if (!hito) return;
  await notify(db, {
    userId: autorId,
    type: 'muro_hito',
    title: titulo(hito),
    body: 'Mira quién la vio y qué funcionó en tus estadísticas.',
    link: `/aula/muro/estadisticas?p=${muroId}`,
    dedupeKey: `muro-hito-${clave}-${muroId}-${hito}`,
    now,
  });
}

export async function reaccionar(db, user, muroId, tipo, activo, now = new Date()) {
  const m = await abierta(db, muroId);
  const clase = tipo === 'guardado' ? 'guardado' : oneOf(tipo, 'tipo', 'La reacción', REACCIONES);
  if (!activo) {
    await db.query('DELETE FROM aula_muro_reacciones WHERE muro_id = $1 AND user_id = $2 AND tipo = $3', [muroId, user.id, clase]);
    return verPublicacion(db, user, muroId);
  }
  if (clase === 'guardado') {
    await db.query('INSERT INTO aula_muro_reacciones (muro_id, user_id, tipo, created_at) VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING', [muroId, user.id, clase, now]);
    return verPublicacion(db, user, muroId);
  }
  // Una sola reacción por persona: la nueva reemplaza a la anterior.
  await db.tx(async (tx) => {
    await tx.query(`DELETE FROM aula_muro_reacciones WHERE muro_id = $1 AND user_id = $2 AND tipo <> 'guardado' AND tipo <> $3`, [muroId, user.id, clase]);
    await tx.query('INSERT INTO aula_muro_reacciones (muro_id, user_id, tipo, created_at) VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING', [muroId, user.id, clase, now]);
  });
  if (m.user_id !== user.id) {
    const { n } = await one(db, `SELECT count(*)::int AS n FROM aula_muro_reacciones WHERE muro_id = $1 AND tipo <> 'guardado'`, [muroId]);
    await avisarHito(db, {
      autorId: m.user_id, muroId, cuenta: n, hitos: HITOS_REACCIONES, clave: 'reacciones', now,
      titulo: (h) => `Tu publicación ya tiene ${h} reacciones`,
    });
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

/** «No me interesa»: deja de verse y le baja el peso a lo parecido. */
export async function ocultar(db, user, muroId, activo, now = new Date()) {
  const m = await abierta(db, muroId);
  if (m.user_id === user.id) throw badRequest('Tu propia publicación no se puede ocultar; puedes borrarla.');
  if (activo) {
    await db.query('INSERT INTO aula_muro_ocultas (user_id, muro_id, created_at) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING', [user.id, muroId, now]);
  } else {
    await db.query('DELETE FROM aula_muro_ocultas WHERE user_id = $1 AND muro_id = $2', [user.id, muroId]);
  }
  return { oculta: Boolean(activo) };
}

// ─── Respuestas ─────────────────────────────────────────────

export async function respuestasDe(db, user, muroId) {
  const m = await abierta(db, muroId);
  const filas = await many(
    db,
    `SELECT r.id, r.cuerpo, r.created_at, r.respuesta_a, ${AUTOR()},
            (SELECT count(*)::int FROM aula_muro_respuesta_reacciones x WHERE x.respuesta_id = r.id) AS sirve,
            EXISTS (SELECT 1 FROM aula_muro_respuesta_reacciones x WHERE x.respuesta_id = r.id AND x.user_id = $2) AS me_sirve
       FROM aula_muro_respuestas r JOIN aula_users u ON u.id = r.user_id LEFT JOIN aula_perfiles p ON p.user_id = u.id
      WHERE r.muro_id = $1 AND r.retirada_at IS NULL ORDER BY r.id LIMIT 300`,
    [muroId, user.id],
  );
  const vivas = new Set(filas.map((f) => f.id));
  return filas
    // Si se retiró la respuesta de arriba, sus respuestas también se dejan de ver.
    .filter((f) => !f.respuesta_a || vivas.has(f.respuesta_a))
    .map((f) => ({
      id: f.id,
      cuerpo: f.cuerpo,
      creadaEl: f.created_at,
      respuestaA: f.respuesta_a,
      autor: autorDe(f, user.id),
      sirve: f.sirve,
      meSirve: f.me_sirve,
      laQueResolvio: m.resuelta_por === f.id,
    }));
}

export async function responder(db, user, muroId, texto, now, respuestaA = null) {
  const m = await abierta(db, muroId);
  const cuerpo = sinDatosPersonales(str(texto, 'cuerpo', 'La respuesta', { max: 1000 }));
  let padre = null;
  if (respuestaA) {
    padre = await one(
      db,
      'SELECT id, user_id, respuesta_a FROM aula_muro_respuestas WHERE id = $1 AND muro_id = $2 AND retirada_at IS NULL',
      [idField(respuestaA, 'respuestaA', 'La respuesta'), muroId],
    );
    if (!padre) throw notFound('La respuesta a la que contestas ya no está.');
  }
  await limite(db, 'aula_muro_respuestas', user.id, { max: 40, minutos: 60, now });
  // Un solo nivel de hilo: contestar una contestación cuelga del mismo hilo.
  const arriba = padre ? (padre.respuesta_a || padre.id) : null;
  const { id } = await one(
    db,
    'INSERT INTO aula_muro_respuestas (muro_id, user_id, cuerpo, respuesta_a, created_at) VALUES ($1, $2, $3, $4, $5) RETURNING id',
    [muroId, user.id, cuerpo, arriba, now],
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
  if (padre && padre.user_id !== user.id && padre.user_id !== m.user_id) {
    await notify(db, {
      userId: padre.user_id,
      type: 'muro_respuesta',
      title: 'Contestaron tu comentario',
      body: cuerpo.slice(0, 140),
      link: `/aula/muro?p=${muroId}`,
      dedupeKey: `muro-hilo-${id}`,
      now,
    });
  }
  return respuestasDe(db, user, muroId);
}

export async function sirveRespuesta(db, user, respuestaId, activo, now = new Date()) {
  const r = await one(
    db,
    `SELECT r.id, r.muro_id FROM aula_muro_respuestas r JOIN aula_muro m ON m.id = r.muro_id
      WHERE r.id = $1 AND r.retirada_at IS NULL AND m.retirada_at IS NULL`,
    [respuestaId],
  );
  if (!r) throw notFound('Esa respuesta ya no está.');
  if (activo) {
    await db.query('INSERT INTO aula_muro_respuesta_reacciones (respuesta_id, user_id, created_at) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING', [respuestaId, user.id, now]);
  } else {
    await db.query('DELETE FROM aula_muro_respuesta_reacciones WHERE respuesta_id = $1 AND user_id = $2', [respuestaId, user.id]);
  }
  return respuestasDe(db, user, r.muro_id);
}

/** Quien preguntó marca la respuesta que le sirvió (o la desmarca con null). */
export async function marcarResuelta(db, user, muroId, respuestaId, now = new Date()) {
  const m = await abierta(db, muroId);
  if (m.user_id !== user.id) throw forbidden('Solo quien preguntó marca la respuesta que le sirvió.');
  if (m.tipo !== 'pregunta' && m.tipo !== 'caso') throw badRequest('Solo las preguntas y los casos tienen una respuesta que los resuelve.');
  if (respuestaId === null || respuestaId === undefined || respuestaId === '') {
    await db.query('UPDATE aula_muro SET resuelta_por = NULL WHERE id = $1', [muroId]);
    return verPublicacion(db, user, muroId);
  }
  const r = await one(
    db,
    'SELECT id, user_id FROM aula_muro_respuestas WHERE id = $1 AND muro_id = $2 AND retirada_at IS NULL',
    [idField(respuestaId, 'respuestaId', 'La respuesta'), muroId],
  );
  if (!r) throw notFound('Esa respuesta ya no está.');
  if (r.user_id === user.id) throw conflict('Marca la respuesta de un colega, no la tuya.');
  await db.query('UPDATE aula_muro SET resuelta_por = $2 WHERE id = $1', [muroId, r.id]);
  await notify(db, {
    userId: r.user_id,
    type: 'muro_resuelta',
    title: 'Tu respuesta resolvió una pregunta',
    body: m.cuerpo.slice(0, 140),
    link: `/aula/muro?p=${muroId}`,
    dedupeKey: `muro-resuelta-${muroId}-${r.id}`,
    now,
  });
  return verPublicacion(db, user, muroId);
}

// ─── Vistas y aperturas ─────────────────────────────────────

const ORIGENES = ['para-ti', 'siguiendo', 'recientes', 'perfil', 'enlace'];
// Volver a ver la misma publicación cuenta como otra impresión solo si pasó este tiempo.
const NUEVA_IMPRESION_MIN = 30;

// Lo que se suma de tiempo en pantalla en un lote, y en total por persona.
const LECTURA_LOTE_MS = 120_000;
const LECTURA_TOTAL_MS = 600_000;

/** [{ id, ms }] → Map id → ms, con topes; lo que no es un número se ignora. */
function lecturasDe(lista) {
  const salida = new Map();
  if (!Array.isArray(lista)) return salida;
  for (const l of lista.slice(0, 40)) {
    const id = Number(l?.id);
    const ms = Math.round(Number(l?.ms));
    if (!Number.isSafeInteger(id) || id <= 0 || !Number.isFinite(ms) || ms <= 0) continue;
    salida.set(id, Math.min(LECTURA_LOTE_MS, (salida.get(id) || 0) + ms));
  }
  return salida;
}

/**
 * Lo que apareció en la pantalla de alguien, y cuánto tiempo estuvo a la
 * vista (`lecturas`). La pantalla lo manda en lotes; lo propio no cuenta.
 * El tiempo solo se suma a lo que ya contó como vista. Devuelve cuántas
 * se anotaron.
 */
export async function anotarVistas(db, user, datos = {}, now = new Date()) {
  const ids = Array.isArray(datos.ids) ? [...new Set(datos.ids.map(Number).filter((n) => Number.isSafeInteger(n) && n > 0))].slice(0, 40) : [];
  const lecturas = lecturasDe(datos.lecturas);
  if (!ids.length && !lecturas.size) return { anotadas: 0, lecturas: 0 };
  const anotadas = ids.length ? await anotarImpresiones(db, user, ids, datos.origen, now) : 0;
  let leidas = 0;
  if (lecturas.size) {
    const r = await db.query(
      `UPDATE aula_muro_vistas v SET lectura_ms = LEAST(${LECTURA_TOTAL_MS}, v.lectura_ms + l.ms)
         FROM unnest($1::bigint[], $2::int[]) AS l(id, ms)
        WHERE v.muro_id = l.id AND v.user_id = $3
       RETURNING v.muro_id`,
      [[...lecturas.keys()], [...lecturas.values()], user.id],
    );
    leidas = r.rows.length;
  }
  return { anotadas, lecturas: leidas };
}

async function anotarImpresiones(db, user, ids, origenPedido, now) {
  const origen = origenPedido && ORIGENES.includes(origenPedido) ? origenPedido : null;
  // `previa` ve la tabla como estaba antes del INSERT: así se sabe qué
  // filas sumaron una impresión (nueva o repetida tras media hora).
  const filas = await many(
    db,
    `WITH previa AS (
       SELECT muro_id, veces FROM aula_muro_vistas WHERE user_id = $2 AND muro_id = ANY($1::bigint[])
     ), anotadas AS (
       INSERT INTO aula_muro_vistas (muro_id, user_id, primera_at, ultima_at, veces, origen)
       SELECT m.id, $2, $3, $3, 1, $4 FROM aula_muro m
        WHERE m.id = ANY($1::bigint[]) AND m.retirada_at IS NULL AND m.user_id <> $2
       ON CONFLICT (muro_id, user_id) DO UPDATE
         SET veces = aula_muro_vistas.veces + CASE WHEN aula_muro_vistas.ultima_at < $5 THEN 1 ELSE 0 END,
             ultima_at = CASE WHEN aula_muro_vistas.ultima_at < $5 THEN EXCLUDED.ultima_at ELSE aula_muro_vistas.ultima_at END
       RETURNING muro_id, veces, (xmax = 0) AS nueva
     )
     SELECT a.muro_id, a.nueva, a.veces > COALESCE(p.veces, 0) AS cuenta FROM anotadas a LEFT JOIN previa p ON p.muro_id = a.muro_id`,
    [ids, user.id, now, origen, new Date(now.getTime() - NUEVA_IMPRESION_MIN * 60_000)],
  );
  const contadas = filas.filter((f) => f.cuenta).map((f) => f.muro_id);
  if (contadas.length) await sumarImpresiones(db, contadas, now);
  const nuevas = filas.filter((f) => f.nueva).map((f) => f.muro_id);
  if (nuevas.length) {
    const cuentas = await many(
      db,
      `SELECT m.id, m.user_id, (SELECT count(*)::int FROM aula_muro_vistas v WHERE v.muro_id = m.id) AS n
         FROM aula_muro m WHERE m.id = ANY($1::bigint[])`,
      [nuevas],
    );
    for (const c of cuentas) {
      if (!HITOS_ALCANCE.includes(c.n)) continue;
      await avisarHito(db, {
        autorId: c.user_id, muroId: c.id, cuenta: c.n, hitos: HITOS_ALCANCE, clave: 'alcance', now,
        titulo: (h) => `Tu publicación llegó a ${h} colegas`,
      });
    }
  }
  return filas.length;
}

/** Abrir una foto, el PDF o «ver más»: señal de interés para el orden y las estadísticas. */
export async function anotarApertura(db, user, muroId, now = new Date()) {
  const m = await abierta(db, muroId);
  if (m.user_id === user.id) return { ok: true };
  const fila = await one(
    db,
    `INSERT INTO aula_muro_vistas (muro_id, user_id, primera_at, ultima_at, veces, aperturas)
     VALUES ($1, $2, $3, $3, 1, 1)
     ON CONFLICT (muro_id, user_id) DO UPDATE SET aperturas = aula_muro_vistas.aperturas + 1
     RETURNING (xmax = 0) AS nueva`,
    [muroId, user.id, now],
  );
  // Si la abrió sin que antes contara como vista (un enlace directo), es su primera impresión.
  if (fila?.nueva) await sumarImpresiones(db, [muroId], now);
  return { ok: true };
}

/** Suma una impresión del día (hora de Colombia) a cada publicación. */
async function sumarImpresiones(db, muroIds, now) {
  await db.query(
    `INSERT INTO aula_muro_impresiones_dia (muro_id, dia, n)
     SELECT id, $2::date, 1 FROM unnest($1::bigint[]) AS id
     ON CONFLICT (muro_id, dia) DO UPDATE SET n = aula_muro_impresiones_dia.n + 1`,
    [muroIds, bogotaYmd(now)],
  );
}
