/**
 * Enlaces de los contenidos de Studio (tabla aula_studio_enlaces) y su
 * comprobación por tandas. Un enlace roto es un aviso: nunca bloquea.
 *
 * El sitio responde 200 a cualquier dirección (sirve la aplicación), así
 * que un enlace interno se comprueba mirando si la respuesta es una página
 * propia: el respaldo sale sin canonical (scripts/plantilla-de-respaldo.mjs).
 */
import { many, one } from '../../db.js';
import { oneOf, paging, pageResult } from '../../http.js';

const DIAS = 7;
const TANDA = 15;
const A_LA_VEZ = 5;
const ESPERA_MS = 8000;
const PROPIO = /^https?:\/\/(www\.)?edvanta\.co(?=\/|$)/i;
const DE_LA_APLICACION = /^\/(aula|api|studio|admin|cuenta|carrito|fst-app|mi-cuidado|profesional|operacion)(\/|$)/;
const DEL_SITIO = "aula_studio_enlaces e JOIN aula_studio_contenidos c ON c.id = e.contenido_id AND c.estado <> 'archivado'";

export const resumenDeEnlaces = (db) => one(db, `SELECT count(*)::int AS total, count(*) FILTER (WHERE estado = 'roto')::int AS rotos, count(*) FILTER (WHERE estado = 'bien')::int AS bien,
    count(*) FILTER (WHERE estado = 'no_comprobable')::int AS "noComprobables", count(*) FILTER (WHERE revisado_en IS NULL)::int AS "sinRevisar"
  FROM (SELECT DISTINCT ON (e.url) e.url, e.estado, e.revisado_en FROM ${DEL_SITIO} ORDER BY e.url, e.revisado_en DESC NULLS LAST) x`);

export async function listarEnlaces(db, query) {
  const p = paging(query, { defaultSize: 25, maxSize: 100 });
  const estado = oneOf(query.estado || 'roto', 'estado', 'El estado', ['roto', 'bien', 'no_comprobable', 'sin_revisar']);
  const { total } = await one(db, `SELECT count(DISTINCT e.url)::int AS total FROM ${DEL_SITIO} WHERE e.estado = $1`, [estado]);
  const filas = await many(db, `SELECT e.url, max(e.codigo) AS codigo, max(e.detalle) AS detalle, max(e.revisado_en) AS "revisadoEn",
      json_agg(json_build_object('id', c.id, 'titulo', c.titulo, 'tipo', c.tipo) ORDER BY c.titulo) AS contenidos
    FROM ${DEL_SITIO} WHERE e.estado = $1 GROUP BY e.url ORDER BY max(e.revisado_en) DESC NULLS LAST, e.url LIMIT $2 OFFSET $3`, [estado, p.size, p.offset]);
  return pageResult(filas, total, p);
}

/** Un enlace a edvanta.co: primero lo que Studio sabe, luego la página real. */
export async function comprobarInterno(db, ruta, { sitio, pedir }) {
  const limpia = ruta.replace(/[?#].*$/, '').replace(/(.)\/+$/, '$1') || '/';
  if (DE_LA_APLICACION.test(limpia)) return { estado: 'no_comprobable', codigo: null, detalle: 'Es una pantalla de la aplicación: ábrela para comprobarla.' };
  const c = await one(db, 'SELECT version_publicada_id AS publicada, origen FROM aula_studio_contenidos WHERE ruta = $1 LIMIT 1', [limpia]);
  if (c?.publicada) return { estado: 'bien', codigo: null, detalle: 'Publicada en Studio.' };
  if (c?.origen === 'studio') return { estado: 'roto', codigo: null, detalle: 'Esa página existe en Studio, pero no está publicada.' };
  const r = await one(db, 'SELECT hacia FROM aula_studio_redirecciones WHERE desde = $1', [limpia]);
  if (r) return { estado: 'bien', codigo: null, detalle: `Redirige a ${r.hacia}: conviene enlazar la nueva.` };
  try {
    const resp = await pedir(`${sitio}${limpia}`, { redirect: 'follow', headers: { 'User-Agent': 'EdvantaStudio/1.0' }, signal: AbortSignal.timeout(ESPERA_MS) });
    if (resp.status === 404 || resp.status === 410) return { estado: 'roto', codigo: resp.status, detalle: 'La página no existe.' };
    if (!resp.ok) return { estado: 'no_comprobable', codigo: resp.status, detalle: `El sitio respondió ${resp.status}.` };
    if (!/text\/html/i.test(resp.headers.get('content-type') || '')) return { estado: 'bien', codigo: resp.status, detalle: null };
    return /<link rel="canonical"/i.test(await resp.text())
      ? { estado: 'bien', codigo: resp.status, detalle: null }
      : { estado: 'roto', codigo: resp.status, detalle: 'El sitio no tiene una página propia en esa dirección.' };
  } catch {
    return { estado: 'no_comprobable', codigo: null, detalle: 'El sitio no respondió a tiempo.' };
  }
}

/**
 * Comprueba la siguiente tanda: lo nunca revisado y lo de hace más de una
 * semana. Devuelve cuántos quedan para que la pantalla pida la siguiente.
 */
export async function revisarTanda(db, { comprobarEnlace, pedir = globalThis.fetch, sitio, now = new Date(), limite = TANDA, url = null }) {
  const antes = new Date(now.getTime() - DIAS * 86400000);
  const pendientes = `FROM ${DEL_SITIO} WHERE (e.revisado_en IS NULL OR e.revisado_en < $1)`;
  const urls = (url
    ? await many(db, 'SELECT DISTINCT url FROM aula_studio_enlaces WHERE url = $1', [String(url)])
    : await many(db, `SELECT e.url ${pendientes} GROUP BY e.url ORDER BY min(e.revisado_en) NULLS FIRST, e.url LIMIT $2`, [antes, Math.min(limite, TANDA)])).map((x) => x.url);
  const cola = [...urls];
  const cuenta = { bien: 0, roto: 0, no_comprobable: 0 };
  const trabajar = async () => {
    for (let u = cola.shift(); u; u = cola.shift()) {
      const interna = u.startsWith('/') ? u : PROPIO.test(u) ? u.replace(PROPIO, '') || '/' : null;
      let r;
      try { r = interna ? await comprobarInterno(db, interna, { sitio, pedir }) : await comprobarEnlace(u); } catch { r = { detalle: 'No se pudo comprobar.' }; }
      const estado = ['bien', 'roto'].includes(r?.estado) ? r.estado : 'no_comprobable';
      cuenta[estado] += 1;
      await db.query('UPDATE aula_studio_enlaces SET estado = $2, codigo = $3, detalle = $4, revisado_en = $5 WHERE url = $1', [u, estado, Number.isInteger(r?.codigo) ? r.codigo : null, r?.detalle ? String(r.detalle).slice(0, 300) : null, now]);
    }
  };
  await Promise.all(Array.from({ length: A_LA_VEZ }, trabajar));
  const { n } = await one(db, `SELECT count(DISTINCT e.url)::int AS n ${pendientes}`, [antes]);
  return { revisados: urls.length, ...cuenta, quedan: n };
}
