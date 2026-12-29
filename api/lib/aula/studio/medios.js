/** Biblioteca multimedia: archivos con texto alternativo, créditos y licencia. */
import { audit } from '../audit.js';
import { many, one, whereBuilder } from '../db.js';
import { badRequest, conflict, notFound, pageResult, paging, str } from '../http.js';

const EXT = { imagen: ['png', 'jpg', 'jpeg', 'webp', 'gif'], audio: ['mp3', 'm4a', 'wav', 'ogg'], documento: ['pdf', 'docx', 'pptx', 'xlsx', 'csv', 'txt', 'zip'] };
const fila = (m) => ({
  id: m.id, clave: m.clave, ref: `medio:${m.clave}`, fileId: m.file_id, titulo: m.titulo, alt: m.alt || '', creditos: m.creditos || '', licencia: m.licencia || '', etiquetas: m.etiquetas, publico: m.publico,
  nombre: m.original_name, mime: m.mime_type, extension: m.extension, peso: m.size_bytes, creadoEn: m.created_at,
});
const SELECT = 'SELECT m.*, m.clave::text AS clave, f.original_name, f.mime_type, f.extension, f.size_bytes, f.storage_key FROM aula_studio_medios m JOIN aula_files f ON f.id = m.file_id';

export async function listarMedios(db, query) {
  const p = paging(query, { defaultSize: 40, maxSize: 100 });
  const w = whereBuilder(['m.archivado_en IS NULL']);
  if (EXT[query.clase]) w.and(`f.extension = ANY(${w.param(EXT[query.clase])}::text[])`);
  if (query.q) { const q = w.param(`%${String(query.q).slice(0, 100).replace(/[\\%_]/g, '\\$&')}%`); w.and(`(m.titulo ILIKE ${q} OR m.alt ILIKE ${q} OR f.original_name ILIKE ${q})`); }
  const { total } = await one(db, `SELECT count(*)::int AS total FROM aula_studio_medios m JOIN aula_files f ON f.id = m.file_id ${w.sql}`, w.params);
  return pageResult((await many(db, `${SELECT} ${w.sql} ORDER BY m.id DESC LIMIT ${w.param(p.size)} OFFSET ${w.param(p.offset)}`, w.params)).map(fila), total, p);
}

const leer = (b) => ({
  titulo: str(b.titulo, 'titulo', 'El título', { max: 200 }), alt: str(b.alt, 'alt', 'El texto alternativo', { max: 300, optional: true }),
  creditos: str(b.creditos, 'creditos', 'Los créditos', { max: 300, optional: true }), licencia: str(b.licencia, 'licencia', 'La licencia', { max: 200, optional: true }),
  etiquetas: (Array.isArray(b.etiquetas) ? b.etiquetas : []).map((t) => String(t).trim().slice(0, 60)).filter(Boolean).slice(0, 20), publico: b.publico === true,
});

export async function crearMedio(db, body, { actor, ip, now }) {
  const f = await one(db, "SELECT id, extension, original_name FROM aula_files WHERE id = $1 AND status = 'listo' AND purpose = 'contenido' AND deleted_at IS NULL AND uploaded_by = $2", [Number(body.fileId) || 0, actor.id]);
  if (!f) throw badRequest('No encontramos ese archivo. Vuelve a subirlo.', { field: 'fileId' });
  const d = leer(body);
  if (EXT.imagen.includes(f.extension) && !d.alt) throw badRequest('Describe la imagen (texto alternativo).', { field: 'alt' });
  const m = await one(db, `INSERT INTO aula_studio_medios (file_id, titulo, alt, creditos, licencia, etiquetas, publico, creado_por, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $9) ON CONFLICT (file_id) DO NOTHING RETURNING id`, [f.id, d.titulo, d.alt, d.creditos, d.licencia, d.etiquetas, d.publico, actor.id, now]);
  if (!m) throw conflict('Ese archivo ya está en la biblioteca.');
  await audit(db, { actor, ip, action: 'studio.medio', entityType: 'studio', entityId: m.id, summary: `Archivo «${d.titulo}» en la biblioteca${d.publico ? ' (público)' : ''}.` });
  return fila(await one(db, `${SELECT} WHERE m.id = $1`, [m.id]));
}

const USO = "SELECT id, titulo FROM aula_studio_contenidos WHERE estado <> 'archivado' AND datos::text LIKE '%' || $1 || '%' LIMIT 20";
export async function editarMedio(db, id, body, { actor, ip, now }) {
  const m = await one(db, `${SELECT} WHERE m.id = $1 AND m.archivado_en IS NULL`, [id]);
  if (!m) throw notFound('No encontramos ese archivo.');
  const d = leer({ ...fila(m), ...body });
  if (m.publico && !d.publico) {
    const uso = await many(db, USO, [m.clave]);
    if (uso.length) throw conflict(`Lo usan ${uso.length} contenidos (${uso[0].titulo}). Quítalo de ahí antes de hacerlo privado.`);
  }
  await db.query('UPDATE aula_studio_medios SET titulo = $2, alt = $3, creditos = $4, licencia = $5, etiquetas = $6, publico = $7, updated_at = $8 WHERE id = $1', [id, d.titulo, d.alt, d.creditos, d.licencia, d.etiquetas, d.publico, now]);
  await audit(db, { actor, ip, action: 'studio.medio', entityType: 'studio', entityId: id, summary: `Archivo «${d.titulo}» editado.` });
  return fila(await one(db, `${SELECT} WHERE m.id = $1`, [id]));
}
export async function archivarMedio(db, id, { actor, ip, now }) {
  const m = await one(db, `${SELECT} WHERE m.id = $1 AND m.archivado_en IS NULL`, [id]);
  if (!m) throw notFound('No encontramos ese archivo.');
  const uso = await many(db, USO, [m.clave]);
  if (uso.length) throw conflict(`Lo usan ${uso.length} contenidos (${uso[0].titulo}).`);
  await db.query('UPDATE aula_studio_medios SET archivado_en = $2 WHERE id = $1', [id, now]);
  await audit(db, { actor, ip, action: 'studio.medio', entityType: 'studio', entityId: id, summary: `Archivo «${m.titulo}» archivado.` });
}
/** «medio:<clave>» → dirección absoluta en la API (el sitio es estático). */
export const urlDeMedio = (src) => (/^medio:/.test(src) ? `${(process.env.API_URL || 'https://api.edvanta.co').replace(/\/$/, '')}/api/contenido/medio/${src.slice(6)}` : src);
/** Solo lo público, por su clave. */
export const medioPublico = (db, clave) => (/^[0-9a-f-]{36}$/i.test(clave) ? one(db, `${SELECT} WHERE m.clave = $1::uuid AND m.publico AND m.archivado_en IS NULL AND f.status = 'listo' AND f.deleted_at IS NULL`, [clave]) : null);
