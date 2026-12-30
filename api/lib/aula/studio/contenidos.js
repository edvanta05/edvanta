/**
 * ============================================================
 *  contenidos.js — El motor editorial de Edvanta Studio
 *
 *  Un borrador vive en aula_studio_contenidos y no toca lo público. Cada
 *  guardado sube `revision`: quien guarda sobre una revisión vieja recibe
 *  409 y no pisa a la otra persona. Las versiones no se reescriben.
 * ============================================================
 */
import { fileAccess } from '../access.js';
import { audit } from '../audit.js';
import { blockFileIds } from '../blocks.js';
import { many, one, whereBuilder } from '../db.js';
import { badRequest, conflict, forbidden, notFound, oneOf, paging, pageResult, str } from '../http.js';
import { rutaEnAula } from '../../slugs-publicos.js';
import { componentesDe, expandirComponentes } from '../../estudio/documento.js';
import { hojasDeFicha } from '../../estudio/ficha.js';
import { referenciasPublicas, revisarReferencias } from './citar.js';
import { datosDeClase, huellaDe, huellaDeClase, publicarClase } from './clases.js';
import { DEVUELVE, ESTADOS, siguientes, TRANSICIONES, VUELVE_A_BORRADOR } from './estados.js';
import { medioPublico, urlDeMedio } from './medios.js';
import { enlacesDe, FORMATOS, leerSeo } from './formatos.js';
import { exigir, exigirCurso, puede } from './permisos.js';
import { fechaDeRevision, relacionesDe } from './seo/relacionesPublicas.js';
import { SALUD, TIPOS } from './tipos.js';
import { slugify } from '../../slugs-publicos.js';

const CADA_AUTOVERSION_MS = 15 * 60 * 1000;
const AUDIENCIAS = ['profesional', 'paciente', 'general'];

export const huellaDeContenido = (c) => huellaDe({
  titulo: c.titulo, seo: c.seo, categoria: c.categoria || null, etiquetas: c.etiquetas || [], audiencia: c.audiencia,
  datos: c.formato === 'clase' ? { ...c.datos, bloques: c.datos.bloques.map(({ clave, ...b }) => b) } : c.datos,
});

const fila = (c) => ({
  id: c.id, tipo: c.tipo, formato: c.formato, slug: c.slug, titulo: c.titulo, ruta: c.ruta, estado: c.estado, estadoNombre: ESTADOS[c.estado],
  audiencia: c.audiencia, categoria: c.categoria, etiquetas: c.etiquetas, origen: c.origen, revision: c.revision,
  lessonId: c.lesson_id, courseId: c.course_id, cursoTitulo: c.curso_titulo || null,
  publicado: Boolean(c.version_publicada_id), publicadoEn: c.publicado_en, programadoPara: c.programado_para,
  proximaRevision: c.proxima_revision, errorPublicacion: c.error_publicacion,
  actualizadoEn: c.updated_at, editadoPor: c.editado_por_nombre || null,
});

const SELECT = `SELECT c.*, cu.title AS curso_titulo, cu.company_id AS curso_empresa, NULLIF(btrim(concat_ws(' ', u.first_name, u.last_name)), '') AS editado_por_nombre
  FROM aula_studio_contenidos c
  LEFT JOIN aula_courses cu ON cu.id = c.course_id
  LEFT JOIN aula_users u ON u.id = c.editado_por`;

export async function cargar(db, id, studio = null, { bloquear = false } = {}) {
  if (bloquear) await db.query('SELECT id FROM aula_studio_contenidos WHERE id = $1 FOR UPDATE', [id]);
  const c = await one(db, `${SELECT} WHERE c.id = $1`, [id]);
  if (!c) throw notFound('No encontramos ese contenido.');
  if (studio) exigirCurso(studio, c.course_id);
  return c;
}

// ── Listar ──────────────────────────────────────────────────
export async function listar(db, query, studio) {
  const p = paging(query, { defaultSize: 25, maxSize: 100 });
  const w = whereBuilder();
  if (query.tipo) w.and(`c.tipo = ANY(${w.param(String(query.tipo).split(','))}::text[])`);
  if (query.formato) w.and(`c.formato = ANY(${w.param(String(query.formato).split(','))}::text[])`);
  if (query.estado) w.and(`c.estado = ANY(${w.param(String(query.estado).split(','))}::text[])`);
  else if (query.archivados !== '1') w.and("c.estado <> 'archivado'");
  if (query.curso) w.and(`c.course_id = ${w.param(Number(query.curso) || 0)}`);
  if (query.categoria) w.and(`c.categoria = ${w.param(String(query.categoria))}`);
  if (query.audiencia) w.and(`c.audiencia = ${w.param(String(query.audiencia))}`);
  if (query.publicado === '1') w.and('c.version_publicada_id IS NOT NULL');
  if (query.vencida === '1') w.and('c.proxima_revision < CURRENT_DATE');
  if (query.sinFuentes === '1') w.and(SIN_FUENTES);
  if (query.q) { const q = w.param(`%${String(query.q).slice(0, 120).replace(/[\\%_]/g, '\\$&')}%`); w.and(`(c.titulo ILIKE ${q} OR c.slug ILIKE ${q})`); }
  if (studio.cursos) w.and(`c.course_id = ANY(${w.param(studio.cursos)}::bigint[])`);
  const { total } = await one(db, `SELECT count(*)::int AS total FROM aula_studio_contenidos c ${w.sql}`, w.params);
  const orden = { titulo: 'c.titulo', reciente: 'c.updated_at DESC', revision: 'c.proxima_revision NULLS LAST' }[query.orden] || 'c.updated_at DESC';
  const filas = await many(db, `${SELECT} ${w.sql} ORDER BY ${orden}, c.id DESC LIMIT ${w.param(p.size)} OFFSET ${w.param(p.offset)}`, w.params);
  return pageResult(filas.map(fila), total, p);
}

/** Contenidos sin una sola fuente verificada en la biblioteca. */
export const SIN_FUENTES = `c.formato <> 'ficha' AND NOT EXISTS (
  SELECT 1 FROM aula_studio_contenido_referencias cr JOIN aula_studio_referencias r ON r.id = cr.referencia_id
   WHERE cr.contenido_id = c.id AND r.estado = 'verificada')`;

/** Todo lo de un tipo, sin textos: la sección lo une con lo que ya está en el sitio. */
export async function indice(db, tipo, studio) {
  exigirCurso(studio, null);
  oneOf(tipo, 'tipo', 'El tipo', Object.keys(TIPOS).filter((t) => t !== 'clase'));
  return many(db, `SELECT c.id, c.tipo, c.formato, c.slug, c.ruta, c.titulo, c.estado, c.categoria, c.origen, c.version_publicada_id IS NOT NULL AS publicado, c.updated_at AS "actualizadoEn",
      c.proxima_revision AS "proximaRevision", COALESCE(c.proxima_revision < CURRENT_DATE, FALSE) AS vencida, ${SIN_FUENTES} AS "sinFuentes", NULLIF(btrim(concat_ws(' ', u.first_name, u.last_name)), '') AS "editadoPor"
    FROM aula_studio_contenidos c LEFT JOIN aula_users u ON u.id = c.editado_por WHERE c.tipo = $1 ORDER BY c.updated_at DESC, c.id DESC LIMIT 6000`, [tipo]);
}

// ── Leer uno ────────────────────────────────────────────────
export async function obtener(db, id, studio) {
  const c = await cargar(db, id, studio);
  const problemas = FORMATOS[c.formato].problemas(c.datos);
  const refs = await revisarReferencias(db, FORMATOS[c.formato].referenciasCitadas(c.datos));
  const publicada = c.version_publicada_id ? await one(db, 'SELECT id, numero, huella, created_at FROM aula_studio_versiones WHERE id = $1', [c.version_publicada_id]) : null;
  let archivos = {}; let aula = null;
  if (c.formato === 'clase') {
    const { leccion, datos } = await datosDeClase(db, c.lesson_id);
    archivos = leccion.files;
    const ids = [...new Set(JSON.stringify(c.datos).match(/"fileId":\s*(\d+)/g)?.map((x) => Number(x.replace(/\D/g, ''))) || [])].filter((x) => !archivos[x]);
    if (ids.length) for (const f of await many(db, "SELECT id, original_name, mime_type, extension, size_bytes, status FROM aula_files WHERE id = ANY($1::bigint[]) AND purpose = 'contenido'", [ids])) archivos[f.id] = { name: f.original_name, mime: f.mime_type, extension: f.extension, size: f.size_bytes, status: f.status };
    aula = {
      cambioFuera: Boolean(c.huella_base) && huellaDeClase(datos) !== c.huella_base,
      modulo: leccion.moduleTitle, curso: leccion.courseTitle, estadoDelCurso: leccion.courseStatus,
      anterior: leccion.previous, siguiente: leccion.next, posicion: leccion.position, total: leccion.totalLessons,
      ruta: await rutaEnAula(db, c.course_id, c.lesson_id), tiposDeBloque: leccion.blockTypes,
    };
  }
  return {
    ...fila(c), datos: c.datos, seo: c.seo, base: c.formato === 'ficha' ? c.datos_base : undefined,
    archivos, aula, problemas: [...problemas, ...refs.problemas], avisos: refs.avisos,
    siguientes: siguientes(c.estado, studio.permisos),
    aprobacion: c.aprobado_huella ? { en: c.aprobado_en, vigente: c.aprobado_huella === c.huella } : null,
    cambiosSinPublicar: publicada ? publicada.huella !== c.huella : null,
    versionPublicada: publicada ? { id: publicada.id, numero: publicada.numero, fecha: publicada.created_at } : null,
    revisionCientifica: c.revisado_cientifico_en, revisionRegulatoria: c.revisado_regulatorio_en,
  };
}

// ── Versiones ───────────────────────────────────────────────
async function nuevaVersion(tx, c, clase, { motivo = null, actor, publico = null, courseVersionId = null, aprobadoPor = null, now = new Date() }) {
  return one(
    tx,
    `INSERT INTO aula_studio_versiones (contenido_id, numero, clase, titulo, datos, seo, publico, huella, motivo, autor_id, autor_email, aprobado_por, course_version_id, created_at)
     VALUES ($1, (SELECT COALESCE(max(numero), 0) + 1 FROM aula_studio_versiones WHERE contenido_id = $1), $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
     RETURNING id, numero`,
    [c.id, clase, c.titulo, JSON.stringify(c.datos), JSON.stringify(c.seo || {}), publico ? JSON.stringify(publico) : null, c.huella, motivo, actor?.id ?? null, actor?.email ?? null, aprobadoPor, courseVersionId, now],
  );
}
const evento = (tx, c, tipo, { de = null, a = null, comentario = null, versionId = null, actor, now = new Date() }) => tx.query(
  `INSERT INTO aula_studio_eventos (contenido_id, tipo, de_estado, a_estado, comentario, version_id, actor_id, actor_email, created_at)
   VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
  [c.id, tipo, de, a, comentario, versionId, actor?.id ?? null, actor?.email ?? null, now],
);

async function sincronizar(tx, c) {
  const ids = FORMATOS[c.formato].referenciasCitadas(c.datos);
  await tx.query('DELETE FROM aula_studio_contenido_referencias WHERE contenido_id = $1', [c.id]);
  if (ids.length) {
    await tx.query(
      `INSERT INTO aula_studio_contenido_referencias (contenido_id, referencia_id, orden)
       SELECT $1, r.id, x.orden FROM unnest($2::bigint[]) WITH ORDINALITY AS x(id, orden) JOIN aula_studio_referencias r ON r.id = x.id`,
      [c.id, ids],
    );
  }
  const urls = enlacesDe(c.formato, c.datos).slice(0, 400);
  await tx.query('DELETE FROM aula_studio_enlaces WHERE contenido_id = $1 AND NOT (url = ANY($2::text[]))', [c.id, urls]);
  if (urls.length) await tx.query('INSERT INTO aula_studio_enlaces (contenido_id, url) SELECT $1, u FROM unnest($2::text[]) u ON CONFLICT DO NOTHING', [c.id, urls]);
}

async function insertar(tx, c, { clase = 'inicial', motivo, actor, ip, now }) {
  // Guías, landings, recursos y casos comparten /p/: la dirección es única entre todos los tipos.
  if (c.ruta && await one(tx, 'SELECT 1 FROM aula_studio_contenidos WHERE ruta = $1', [c.ruta])) throw conflict('Ya existe un contenido con esa dirección.', { code: 'slug_ocupado', field: 'slug' });
  const huella = huellaDeContenido(c);
  const r = await one(
    tx,
    `INSERT INTO aula_studio_contenidos (tipo, formato, slug, titulo, ruta, lesson_id, course_id, datos, datos_base, seo, categoria, etiquetas, audiencia, origen, huella_base, huella, autor_id, editado_por, created_at, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $17, $18, $18) ON CONFLICT DO NOTHING RETURNING *`,
    [c.tipo, c.formato, c.slug, c.titulo, c.ruta || null, c.lesson_id || null, c.course_id || null, JSON.stringify(c.datos), c.datos_base ? JSON.stringify(c.datos_base) : null,
      JSON.stringify(c.seo || {}), c.categoria || null, c.etiquetas || [], c.audiencia, c.origen, c.huella_base || null, huella, actor.id, now],
  );
  if (!r) throw conflict('Ya existe un contenido con esa dirección.', { code: 'slug_ocupado', field: 'slug' });
  await sincronizar(tx, r);
  await nuevaVersion(tx, r, clase, { motivo, actor, now });
  await audit(tx, { actor, ip, action: 'studio.crear', entityType: 'studio', entityId: r.id, courseId: r.course_id, summary: `${TIPOS[r.tipo].nombre} «${r.titulo}» ${r.origen === 'studio' ? 'creada en Studio' : 'traída a Studio para editarla'}.` });
  return r;
}

// ── Crear ───────────────────────────────────────────────────
const leerMeta = (b) => ({
  categoria: str(b.categoria, 'categoria', 'La categoría', { max: 120, optional: true }),
  etiquetas: [...new Set((Array.isArray(b.etiquetas) ? b.etiquetas : []).map((t) => String(t).trim().slice(0, 60)).filter(Boolean))].slice(0, 30),
  audiencia: oneOf(b.audiencia ?? 'profesional', 'audiencia', 'La audiencia', AUDIENCIAS),
});

export async function crear(db, body, { studio, actor, ip, now = new Date() }) {
  exigir(studio, 'contenido.editar');
  exigirCurso(studio, null);
  const tipo = oneOf(body.tipo, 'tipo', 'El tipo', Object.keys(TIPOS));
  const def = TIPOS[tipo];
  if (!def.ruta) throw badRequest(tipo === 'clase' ? 'Las clases se crean desde su curso.' : 'Las páginas de este tipo tienen su diseño en el sitio: ábrelas desde su lista para editarlas.');
  const titulo = str(body.titulo, 'titulo', 'El título', { max: 300 });
  const slug = body.slug ? leerSlug(body.slug) : slugify(titulo).slice(0, 90).replace(/-+$/, '');
  if (!slug) throw badRequest('Escribe un título con letras o números.', { field: 'titulo' });
  let datos = body.datos;
  if (body.plantillaId) {
    const p = await one(db, "SELECT datos FROM aula_studio_plantillas WHERE id = $1 AND clase = 'plantilla' AND archivada_en IS NULL", [Number(body.plantillaId) || 0]);
    if (!p) throw notFound('Esa plantilla ya no existe.');
    datos = p.datos;
  }
  if (def.formato === 'monografia') datos = { ...(datos || {}), slug, nombre: datos?.nombre || titulo, titulo: datos?.titulo || titulo };
  const c = { tipo, formato: def.formato, slug, titulo, ruta: def.ruta(slug), datos: FORMATOS[def.formato].leer(datos || {}, {}), seo: leerSeo(body.seo), origen: 'studio', ...leerMeta(body) };
  return db.tx((tx) => insertar(tx, c, { motivo: 'Creación', actor, ip, now }));
}

export function leerSlug(v) {
  const s = String(v || '').trim().toLowerCase();
  if (!/^[a-z0-9]+(?:[-/][a-z0-9]+)*$/.test(s) || s.length > 200) throw badRequest('La dirección solo admite minúsculas, números y guiones.', { field: 'slug' });
  return s;
}

/** Abre una clase del aula en Studio (la trae la primera vez). */
export async function abrirClase(db, lessonId, { studio, actor, ip, now = new Date() }) {
  const l = await one(db, 'SELECT id, course_id FROM aula_lessons WHERE id = $1 AND deleted_at IS NULL', [lessonId]);
  if (!l) throw notFound('No encontramos esa clase.');
  exigirCurso(studio, l.course_id);
  const ya = await one(db, 'SELECT * FROM aula_studio_contenidos WHERE lesson_id = $1', [lessonId]);
  const { datos } = await datosDeClase(db, lessonId);
  if (!ya) {
    const limpio = FORMATOS.clase.leer(datos);
    const curso = await one(db, 'SELECT category, tags FROM aula_courses WHERE id = $1', [l.course_id]);
    const c = { tipo: 'clase', formato: 'clase', slug: `clase-${lessonId}`, titulo: limpio.title, lesson_id: lessonId, course_id: l.course_id, datos: limpio, seo: {}, origen: 'aula', huella_base: huellaDeClase(datos), categoria: curso?.category || null, etiquetas: [], audiencia: 'profesional' };
    try { return (await db.tx((tx) => insertar(tx, c, { clase: 'aula', motivo: 'Contenido vigente en el aula', actor, ip, now }))).id; } catch (e) {
      if (e.extra?.code !== 'slug_ocupado') throw e; // otra persona la abrió a la vez
      return (await one(db, 'SELECT id FROM aula_studio_contenidos WHERE lesson_id = $1', [lessonId])).id;
    }
  }
  // El aula cambió y aquí no hay nada pendiente: se pone al día sola.
  const enAula = huellaDeClase(datos);
  if (ya.huella_base !== enAula) {
    const base = await one(db, "SELECT huella FROM aula_studio_versiones WHERE contenido_id = $1 AND clase IN ('aula', 'publicacion') ORDER BY numero DESC LIMIT 1", [ya.id]);
    if (base?.huella === ya.huella) await traerDelAula(db, ya.id, { studio, actor, ip, now });
  }
  return ya.id;
}

/** Reemplaza el borrador por lo que hay hoy en el aula. El borrador queda como versión. */
export async function traerDelAula(db, id, { studio, actor, now = new Date() }) {
  return db.tx(async (tx) => {
    const c = await cargar(tx, id, studio, { bloquear: true });
    if (c.formato !== 'clase') throw badRequest('Solo aplica a las clases.');
    const ultima = await one(tx, 'SELECT huella FROM aula_studio_versiones WHERE contenido_id = $1 ORDER BY numero DESC LIMIT 1', [id]);
    if (ultima.huella !== c.huella) await nuevaVersion(tx, c, 'automatica', { motivo: 'Borrador guardado antes de traer el contenido del aula', actor, now });
    const { datos } = await datosDeClase(tx, c.lesson_id);
    const limpio = FORMATOS.clase.leer(datos);
    const n = { ...c, datos: limpio, titulo: limpio.title };
    n.huella = huellaDeContenido(n);
    await tx.query(
      `UPDATE aula_studio_contenidos SET datos = $2, titulo = $3, huella = $4, huella_base = $5, revision = revision + 1, updated_at = $6,
              estado = CASE WHEN version_publicada_id IS NOT NULL THEN 'publicado' ELSE 'borrador' END, programado_para = NULL, aprobado_huella = NULL WHERE id = $1`,
      [id, JSON.stringify(limpio), n.titulo, n.huella, huellaDeClase(datos), now],
    );
    await sincronizar(tx, n);
    const v = await nuevaVersion(tx, n, 'aula', { motivo: 'Contenido vigente en el aula', actor, now });
    await evento(tx, c, 'sincronizar', { versionId: v.id, actor, now });
    return id;
  });
}

// ── Importar lo que hoy está en el código del sitio ─────────
export async function importar(db, body, { studio, actor, ip, now = new Date() }) {
  exigir(studio, 'contenido.editar');
  exigirCurso(studio, null);
  const tipo = oneOf(body.tipo, 'tipo', 'El tipo', Object.keys(TIPOS).filter((t) => t !== 'clase'));
  const def = TIPOS[tipo];
  const formato = body.formato === 'ficha' && def.admiteFicha ? 'ficha' : def.formato;
  const slug = leerSlug(body.slug);
  const ya = await one(db, 'SELECT id FROM aula_studio_contenidos WHERE tipo = $1 AND slug = $2', [tipo, slug]);
  if (ya) return { id: ya.id, nuevo: false };
  const ruta = body.ruta && /^\/(?!\/)[^\s]*$/.test(body.ruta) ? body.ruta : def.ruta?.(slug);
  if (!ruta) throw badRequest('Falta la dirección pública de la página.', { field: 'ruta' });
  const titulo = str(body.titulo, 'titulo', 'El título', { max: 300 });
  return db.tx(async (tx) => {
    let crudo = body.datos && typeof body.datos === 'object' ? body.datos : {};
    if (formato === 'documento' && Array.isArray(body.fuentes)) crudo = await conFuentes(tx, crudo, body.fuentes, actor, now);
    if (formato === 'ficha' && !hojasDeFicha(crudo).length) throw badRequest('Esta página no tiene textos que se puedan editar.');
    const datos = formato === 'ficha' ? JSON.parse(JSON.stringify(crudo)) : FORMATOS[formato].leer({ ...crudo, ...(formato === 'monografia' ? { slug } : {}) }, {});
    const c = { tipo, formato, slug, titulo, ruta, datos, datos_base: formato === 'documento' ? null : datos, seo: leerSeo(body.seo), origen: 'importado', huella_base: huellaDe(datos), ...leerMeta(body) };
    const r = await insertar(tx, c, { motivo: 'Contenido vigente en el sitio', actor, ip, now });
    return { id: r.id, nuevo: true };
  });
}

/** La lista de referencias escrita a mano pasa a la biblioteca, y [n] a [@id]. */
async function conFuentes(tx, datos, fuentes, actor, now) {
  const ids = [];
  for (const f of fuentes.slice(0, 200)) {
    const cita = String(f?.cita || '').trim().slice(0, 2000);
    if (!cita) { ids.push(null); continue; }
    const url = /^https?:\/\//i.test(f.url || '') ? String(f.url).slice(0, 2000) : null;
    const doi = (/\b(10\.\d{4,9}\/[^\s"<>]+?)[.,;)]*(?:\s|$)/i.exec(`${cita} `) || /doi\.org\/(10\.\d{4,9}\/[^\s"<>]+)/i.exec(url || '') || [])[1] || null;
    const pmid = (/PMID:?\s*(\d{5,9})/i.exec(cita) || /pubmed\.ncbi\.nlm\.nih\.gov\/(\d{5,9})/i.exec(url || '') || [])[1] || null;
    const ya = await one(tx, `SELECT id FROM aula_studio_referencias WHERE ($1::text IS NOT NULL AND lower(doi) = lower($1)) OR ($2::text IS NOT NULL AND pmid = $2) OR (cita_libre = $3) ORDER BY id LIMIT 1`, [doi, pmid, cita]);
    ids.push(ya ? ya.id : (await one(
      tx,
      `INSERT INTO aula_studio_referencias (tipo, titulo, cita_libre, doi, pmid, url, anio, creada_por, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $9) RETURNING id`,
      [doi || pmid ? 'articulo' : 'web', cita.slice(0, 500), cita, doi, pmid, url, Number((/\b(19|20)\d{2}\b/.exec(cita) || [])[0]) || null, actor.id, now],
    )).id);
  }
  const { expandir } = await import('../../estudio/citas.js');
  const usados = new Set();
  const cambiar = (v, k = '') => {
    if (typeof v === 'string' && !['url', 'src', 'id', 'tipo', 'latex'].includes(k)) {
      return v.replace(/\[(\d{1,3}(?:\s*[-–,]\s*\d{1,3})*)\]/g, (todo, dentro) => {
        const n = expandir(dentro);
        if (n.some((x) => !ids[x - 1])) return todo;
        n.forEach((x) => usados.add(ids[x - 1]));
        return n.map((x) => `[@${ids[x - 1]}]`).join('');
      });
    }
    if (Array.isArray(v)) return v.map((x) => cambiar(x, k));
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([kk, x]) => [kk, cambiar(x, kk)]));
    return v;
  };
  const bloques = cambiar(datos.bloques || []);
  return { ...datos, bloques, bibliografia: ids.filter((id) => id && !usados.has(id)) };
}

/** Un archivo que no estaba en la clase solo entra si quien edita puede verlo. */
async function exigirArchivos(tx, c, datos, actor) {
  const de = (d) => new Set(d.bloques.flatMap((b) => blockFileIds(b.type, b.data || {})).map(Number).filter((n) => n > 0));
  const antes = de(c.datos);
  const nuevos = [...de(datos)].filter((f) => !antes.has(f));
  if (!nuevos.length) return;
  const user = await one(tx, 'SELECT id, role FROM aula_users WHERE id = $1', [actor.id]);
  for (const f of nuevos) if (!(await fileAccess(tx, user, f))?.canView) throw badRequest('Uno de los archivos no está en tu biblioteca. Súbelo o elígelo de nuevo.', { field: 'archivo' });
}

// ── Guardar ─────────────────────────────────────────────────
export async function guardar(db, id, body, { studio, actor, ip, now = new Date(), clase = null, motivo = null }) {
  return db.tx(async (tx) => {
    const c = await cargar(tx, id, studio, { bloquear: true });
    if (c.estado === 'archivado') throw conflict('Este contenido está archivado. Restáuralo para editarlo.');
    if (Number(body.revision) !== c.revision) {
      throw conflict(`${c.editado_por_nombre || 'Otra persona'} guardó cambios en este contenido mientras lo editabas. Recarga para verlos; tu texto sigue en pantalla.`, { code: 'revision_vieja', revision: c.revision });
    }
    const tocaContenido = ['datos', 'titulo', 'categoria', 'etiquetas', 'audiencia'].some((k) => body[k] !== undefined);
    if (tocaContenido) exigir(studio, 'contenido.editar');
    if (body.seo !== undefined && !puede(studio, 'contenido.editar')) exigir(studio, 'seo.editar');
    if (body.proximaRevision !== undefined && !puede(studio, 'contenido.editar')) exigir(studio, 'contenido.aprobar_cientifica');

    const n = { ...c };
    if (body.datos !== undefined) n.datos = FORMATOS[c.formato].leer(c.formato === 'monografia' ? { ...body.datos, slug: c.slug } : body.datos, { base: c.datos, ...(c.datos_base ? { original: c.datos_base } : {}), comercial: puede(studio, 'contenido.comercial') });
    if (body.datos !== undefined && c.formato === 'ficha' && c.tipo === 'guia' && /^\/(?:guia|ebooks)\/[a-z0-9-]+$/.test(c.ruta) && body.datos?.portada) {
      const ref = body.datos.portada;
      if (typeof ref !== 'string' || !/^medio:[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(ref)) {
        throw badRequest('Elige una portada de la biblioteca multimedia.', { field: 'portada' });
      }
      n.datos = { ...n.datos, portada: ref };
    }
    if (c.formato === 'clase') await exigirArchivos(tx, c, n.datos, actor);
    if (body.titulo !== undefined) n.titulo = str(body.titulo, 'titulo', 'El título', { max: 300 });
    if (c.formato === 'clase') n.titulo = n.datos.title;
    if (body.seo !== undefined) n.seo = leerSeo(body.seo);
    const meta = leerMeta({ categoria: c.categoria, etiquetas: c.etiquetas, audiencia: c.audiencia, ...body });
    Object.assign(n, meta);
    const proxima = body.proximaRevision === undefined ? c.proxima_revision : fecha(body.proximaRevision);
    n.huella = huellaDeContenido(n);
    const cambio = n.huella !== c.huella;
    if (!cambio && proxima === c.proxima_revision && !clase && body.auto) return { ...fila(c), sinCambios: true };

    const estado = cambio && VUELVE_A_BORRADOR.has(c.estado) ? 'borrador' : c.estado;
    await tx.query(
      `UPDATE aula_studio_contenidos SET titulo = $2, datos = $3, seo = $4, categoria = $5, etiquetas = $6, audiencia = $7, huella = $8, proxima_revision = $9,
              estado = $10, programado_para = CASE WHEN $10 = 'programado' THEN programado_para END, revision = revision + 1, editado_por = $11, updated_at = $12
        WHERE id = $1`,
      [id, n.titulo, JSON.stringify(n.datos), JSON.stringify(n.seo), n.categoria, n.etiquetas, n.audiencia, n.huella, proxima, estado, actor.id, now],
    );
    if (cambio) await sincronizar(tx, n);
    if (estado !== c.estado) await evento(tx, c, 'estado', { de: c.estado, a: estado, comentario: 'Se editó después de aprobado o publicado.', actor, now });

    const ultima = await one(tx, 'SELECT huella, autor_id, created_at FROM aula_studio_versiones WHERE contenido_id = $1 ORDER BY numero DESC LIMIT 1', [id]);
    let version = null;
    if (ultima.huella !== n.huella) {
      const vieja = now - new Date(ultima.created_at) > CADA_AUTOVERSION_MS || ultima.autor_id !== actor.id;
      if (clase || !body.auto) version = await nuevaVersion(tx, n, clase || 'guardado', { motivo: motivo || str(body.motivo, 'motivo', 'El motivo', { max: 500, optional: true }), actor, now });
      else if (vieja) version = await nuevaVersion(tx, n, 'automatica', { actor, now });
    }
    if (version && !body.auto) await audit(tx, { actor, ip, action: 'studio.guardar', entityType: 'studio', entityId: id, courseId: c.course_id, summary: `«${n.titulo}»: versión ${version.numero}.`, reason: motivo });
    return { ...fila(await cargar(tx, id)), datos: n.datos, version: version?.numero || null };
  });
}
const fecha = (v) => {
  if (v === null || v === '') return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || Number.isNaN(Date.parse(v))) throw badRequest('La fecha no es válida.', { field: 'proximaRevision' });
  return v;
};

export async function listarVersiones(db, id, studio) {
  const c = await cargar(db, id, studio);
  const v = await many(db, `SELECT v.id, v.numero, v.clase, v.titulo, v.motivo, v.huella, v.created_at, v.course_version_id, COALESCE(NULLIF(btrim(concat_ws(' ', u.first_name, u.last_name)), ''), v.autor_email) AS autor
    FROM aula_studio_versiones v LEFT JOIN aula_users u ON u.id = v.autor_id WHERE v.contenido_id = $1 ORDER BY v.numero DESC LIMIT 300`, [id]);
  return v.map((x) => ({ id: x.id, numero: x.numero, clase: x.clase, titulo: x.titulo, motivo: x.motivo, autor: x.autor, fecha: x.created_at, vigente: x.id === c.version_publicada_id, igualAlBorrador: x.huella === c.huella }));
}
export async function obtenerVersion(db, id, numero, studio) {
  const c = await cargar(db, id, studio);
  const v = await one(db, 'SELECT * FROM aula_studio_versiones WHERE contenido_id = $1 AND numero = $2', [id, numero]);
  if (!v) throw notFound('No encontramos esa versión.');
  return { numero: v.numero, clase: v.clase, titulo: v.titulo, datos: v.datos, seo: v.seo, motivo: v.motivo, autor: v.autor_email, fecha: v.created_at, formato: c.formato };
}

/** Diferencias de texto entre dos versiones ('borrador' vale como versión). */
export async function comparar(db, id, a, b, studio) {
  const c = await cargar(db, id, studio);
  const traer = async (x) => (x === 'borrador' ? c : obtenerVersion(db, id, Number(x) || 0, studio));
  const [va, vb] = [await traer(a), await traer(b)];
  return { formato: c.formato, a: { titulo: va.titulo, seo: va.seo }, b: { titulo: vb.titulo, seo: vb.seo }, cambios: diferencias(c.formato, va.datos, vb.datos), datosA: va.datos, datosB: vb.datos };
}

/**
 * Empareja textos por unidad (bloque o sección) para que insertar un
 * bloque arriba no marque todo lo de abajo como cambiado.
 */
export function diferencias(formato, da, db_) {
  const clave = (datos, t) => {
    const m = /^(bloques|secciones)\.(\d+)\.(.*)$/.exec(t.ruta);
    if (!m) return t.ruta;
    const x = datos[m[1]][Number(m[2])];
    return `${m[1]}:${x.id ?? x.clave ?? m[2]}:${m[3]}`;
  };
  const F = FORMATOS[formato];
  const textos = F.textosParaComparar || F.textos;
  const A = new Map(textos(da).map((t) => [clave(da, t), t]));
  const salida = [];
  for (const t of textos(db_)) {
    const k = clave(db_, t);
    const antes = A.get(k);
    if (!antes) salida.push({ clase: 'agregado', ruta: t.ruta, despues: t.texto, html: t.html });
    else if (antes.texto !== t.texto) salida.push({ clase: 'cambiado', ruta: t.ruta, antes: antes.texto, despues: t.texto, html: t.html });
    A.delete(k);
  }
  for (const t of A.values()) salida.push({ clase: 'quitado', ruta: t.ruta, antes: t.texto, html: t.html });
  return salida;
}

export async function restaurar(db, id, numero, ctx) {
  const v = await obtenerVersion(db, id, numero, ctx.studio);
  const c = await cargar(db, id, ctx.studio);
  // Un bloque retirado del aula después de esa versión ya no existe: se crea de nuevo.
  let datos = v.datos;
  if (c.formato === 'clase') {
    const vivos = new Set((await datosDeClase(db, c.lesson_id)).datos.bloques.map((b) => b.id));
    datos = { ...datos, bloques: datos.bloques.map((b) => (vivos.has(b.id) ? b : { ...b, id: null })) };
  }
  // Restaurar una versión no exige el permiso comercial si no cambia precios; si los cambia, sí.
  const r = await guardar(db, id, { revision: c.revision, datos, titulo: v.titulo, seo: v.seo }, { ...ctx, clase: 'restauracion', motivo: `Restaurada la versión ${numero}` });
  await evento(db, c, 'restaurar', { comentario: `Versión ${numero}`, actor: ctx.actor, now: ctx.now });
  return r;
}

export async function duplicar(db, id, { studio, actor, ip, now = new Date() }) {
  exigir(studio, 'contenido.editar');
  const c = await cargar(db, id, studio);
  if (!TIPOS[c.tipo].ruta || c.formato === 'ficha') throw badRequest('Este tipo de página no se duplica: su diseño está en el sitio.');
  for (let n = 1; n < 50; n += 1) {
    const slug = `${c.slug.slice(0, 180)}-copia${n > 1 ? `-${n}` : ''}`;
    if (await one(db, 'SELECT 1 FROM aula_studio_contenidos WHERE (tipo = $1 AND slug = $2) OR ruta = $3', [c.tipo, slug, TIPOS[c.tipo].ruta(slug)])) continue;
    const datos = c.formato === 'monografia' ? { ...c.datos, slug } : c.datos;
    const nuevo = { ...c, slug, titulo: `${c.titulo} (copia)`.slice(0, 300), ruta: TIPOS[c.tipo].ruta(slug), datos, datos_base: null, origen: 'studio', huella_base: null };
    return db.tx((tx) => insertar(tx, nuevo, { motivo: `Copia de «${c.titulo}»`, actor, ip, now }));
  }
  throw conflict('Ya hay demasiadas copias de este contenido.');
}

// ── Flujo editorial ─────────────────────────────────────────
export async function comentar(db, id, texto, { studio, actor, now = new Date() }) {
  exigir(studio, 'contenido.comentar');
  const c = await cargar(db, id, studio);
  await evento(db, c, 'comentario', { comentario: str(texto, 'comentario', 'El comentario', { max: 4000 }), actor, now });
}
export async function historial(db, id, studio) {
  await cargar(db, id, studio);
  return many(db, `SELECT e.id, e.tipo, e.de_estado AS "de", e.a_estado AS "a", e.comentario, v.numero AS version, e.created_at AS fecha,
      COALESCE(NULLIF(btrim(concat_ws(' ', u.first_name, u.last_name)), ''), e.actor_email) AS autor
    FROM aula_studio_eventos e LEFT JOIN aula_users u ON u.id = e.actor_id LEFT JOIN aula_studio_versiones v ON v.id = e.version_id
    WHERE e.contenido_id = $1 ORDER BY e.id DESC LIMIT 300`, [id]);
}

async function revisarParaPublicar(db, c) {
  const F = FORMATOS[c.formato];
  const refs = await revisarReferencias(db, F.referenciasCitadas(c.datos));
  const problemas = [...F.problemas(c.datos), ...refs.problemas];
  const avisos = [...refs.avisos];
  if (c.formato === 'documento') {
    const ids = componentesDe(c.datos);
    if (ids.length) {
      const hay = new Set((await many(db, "SELECT id FROM aula_studio_plantillas WHERE clase = 'componente' AND archivada_en IS NULL AND id = ANY($1::bigint[])", [ids])).map((x) => x.id));
      if (ids.some((x) => !hay.has(x))) problemas.push({ ruta: 'bloques', mensaje: 'Un componente reutilizable ya no existe.' });
    }
    if (!c.seo?.descripcion) avisos.push({ ruta: 'seo.descripcion', mensaje: 'Falta la descripción para buscadores.' });
    if (SALUD.has(c.tipo) && !F.referenciasCitadas(c.datos).length) avisos.push({ ruta: 'referencias', mensaje: 'Un contenido de salud debería citar sus fuentes.' });
  }
  if (c.formato === 'monografia' && !c.seo?.descripcion && !c.datos.seo?.descripcion) avisos.push({ ruta: 'seo.descripcion', mensaje: 'Falta la descripción para buscadores.' });
  if (c.formato === 'ficha' && c.tipo === 'guia' && c.datos.portada?.startsWith?.('medio:')) {
    const archivo = await medioPublico(db, c.datos.portada.slice(6));
    if (!archivo || !['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(archivo.extension) || !archivo.mime_type?.startsWith('image/')) {
      problemas.push({ ruta: 'portada', mensaje: 'La portada debe ser una imagen pública disponible en la biblioteca.' });
    }
  }
  const claves = [...new Set(JSON.stringify(c.datos).match(/medio:[0-9a-f-]{36}/g) || [])].map((m) => m.slice(6));
  if (claves.length) {
    const pub = new Set((await many(db, 'SELECT clave::text FROM aula_studio_medios WHERE publico AND archivado_en IS NULL AND clave = ANY($1::uuid[])', [claves])).map((x) => x.clave));
    if (claves.some((k) => !pub.has(k))) problemas.push({ ruta: 'medios', mensaje: 'Hay un archivo de la biblioteca que no es público. Márcalo como público o cámbialo.' });
  }
  return { problemas, avisos };
}

export async function cambiarEstado(db, id, { a, comentario = '' }, { studio, actor, ip, now = new Date() }) {
  return db.tx(async (tx) => {
    const c = await cargar(tx, id, studio, { bloquear: true });
    const permisos = TRANSICIONES[c.estado]?.[a];
    if (!permisos) throw conflict(`De «${ESTADOS[c.estado]}» no se pasa a «${ESTADOS[a] || a}».`);
    if (!permisos.some((p) => puede(studio, p))) throw forbidden('Tu rol no permite este paso del flujo editorial.');
    const nota = str(comentario, 'comentario', 'El comentario', { max: 4000, optional: true });
    if (DEVUELVE(c.estado, a) && !nota) throw badRequest('Escribe qué hay que corregir para devolverlo.', { field: 'comentario' });
    const sets = ['estado = $2', 'updated_at = $3', 'programado_para = NULL'];
    const params = [id, a, now];
    const poner = (col, v) => { params.push(v); sets.push(`${col} = $${params.length}`); };
    if (a === 'aprobado' && c.estado !== 'programado') {
      const { problemas } = await revisarParaPublicar(tx, c);
      if (problemas.length) throw badRequest(`Antes de aprobar: ${problemas[0].mensaje}`, { code: 'incompleto', problemas });
      poner('aprobado_por', actor.id); poner('aprobado_en', now); poner('aprobado_huella', c.huella);
      const reg = c.estado === 'en_revision_regulatoria';
      poner(reg ? 'revisor_regulatorio_id' : 'revisor_cientifico_id', actor.id);
      poner(reg ? 'revisado_regulatorio_en' : 'revisado_cientifico_en', now);
    }
    if (c.estado === 'en_revision_cientifica' && a === 'en_revision_regulatoria') { poner('revisor_cientifico_id', actor.id); poner('revisado_cientifico_en', now); }
    if (a === 'archivado') {
      if (c.formato === 'clase') throw badRequest('Una clase se retira desde la estructura de su curso.');
      // Al archivar deja de aplicarse en el sitio: vuelve el original o desaparece la página nueva.
      poner('version_publicada_id', null);
    }
    await tx.query(`UPDATE aula_studio_contenidos SET ${sets.join(', ')} WHERE id = $1`, params);
    await evento(tx, c, 'estado', { de: c.estado, a, comentario: nota, actor, now });
    await audit(tx, { actor, ip, action: 'studio.estado', entityType: 'studio', entityId: id, courseId: c.course_id, summary: `«${c.titulo}»: de «${ESTADOS[c.estado]}» a «${ESTADOS[a]}».`, reason: nota });
    return fila(await cargar(tx, id));
  });
}

function exigirAprobacion(c) {
  if (!['aprobado', 'programado'].includes(c.estado) || c.aprobado_huella !== c.huella) {
    throw conflict('Solo se publica lo que una persona aprobó tal como está. Envíalo a revisión y apruébalo primero.', { code: 'sin_aprobar' });
  }
}

export async function programar(db, id, cuando, { studio, actor, ip, now = new Date() }) {
  exigir(studio, 'contenido.publicar');
  const f = new Date(cuando);
  if (Number.isNaN(f.getTime()) || f <= now) throw badRequest('Elige una fecha y hora futuras.', { field: 'programadoPara' });
  return db.tx(async (tx) => {
    const c = await cargar(tx, id, studio, { bloquear: true });
    exigirAprobacion(c);
    await tx.query("UPDATE aula_studio_contenidos SET estado = 'programado', programado_para = $2, error_publicacion = NULL, updated_at = $3 WHERE id = $1", [id, f, now]);
    await evento(tx, c, 'estado', { de: c.estado, a: 'programado', comentario: f.toISOString(), actor, now });
    await audit(tx, { actor, ip, action: 'studio.programar', entityType: 'studio', entityId: id, courseId: c.course_id, summary: `«${c.titulo}» se publicará el ${f.toISOString()}.` });
    return fila(await cargar(tx, id));
  });
}

/** Lo que lee el sitio: textos con sus citas ya resueltas y sin datos internos. */
export async function armarPublico(db, c, now) {
  const base = { tipo: c.tipo, formato: c.formato, slug: c.slug, ruta: c.ruta, titulo: c.titulo, seo: c.seo, categoria: c.categoria, etiquetas: c.etiquetas, audiencia: c.audiencia, relaciones: c.formato === 'clase' ? [] : await relacionesDe(db, c.id), revisadoEn: await fechaDeRevision(db, c), actualizado: new Date(now).toISOString().slice(0, 10) };
  if (c.formato === 'documento') {
    const ids = componentesDe(c.datos);
    const comp = new Map(ids.length ? (await many(db, "SELECT id, datos FROM aula_studio_plantillas WHERE clase = 'componente' AND id = ANY($1::bigint[])", [ids])).map((x) => [x.id, x.datos]) : []);
    const doc = expandirComponentes({ v: c.datos.v, bloques: c.datos.bloques }, comp);
    // La autorización de un testimonio es un dato interno.
    doc.bloques = doc.bloques.map((b) => (b.tipo === 'testimonio' ? { ...b, datos: { ...b.datos, autorizacion: '' } } : b));
    const { bloques, v, bibliografia, ...cab } = c.datos;
    return { ...base, ...cab, doc, referencias: await referenciasPublicas(db, FORMATOS.documento.referenciasCitadas({ ...c.datos, bloques: doc.bloques })) };
  }
  if (c.formato === 'monografia') return { ...base, monografia: c.datos };
  if (c.formato === 'ficha') {
    const cambios = cambiosDeFicha(c.datos_base, c.datos);
    if (c.tipo === 'guia' && /^\/(?:guia|ebooks)\/[a-z0-9-]+$/.test(c.ruta) && c.datos.portada?.startsWith?.('medio:')) {
      const src = urlDeMedio(c.datos.portada);
      return { ...base, portada: { src, alt: c.titulo }, cambios: [...cambios.filter(x => x.ruta !== 'portada'), { ruta: 'portada', valor: src }] };
    }
    return { ...base, cambios };
  }
  return base;
}

/** Solo lo distinto del original: así un cambio del diseño en el código no se pierde. */
export function cambiosDeFicha(base, datos) {
  const salida = [];
  const ver = (a, b, ruta) => {
    if (JSON.stringify(a) === JSON.stringify(b)) return;
    if (Array.isArray(a) && Array.isArray(b) && (a.length !== b.length || a.every((x) => typeof x !== 'object'))) { salida.push({ ruta, valor: b }); return; }
    if (a && b && typeof a === 'object' && typeof b === 'object') { for (const k of Object.keys(b)) ver(a[k], b[k], ruta ? `${ruta}.${k}` : k); return; }
    salida.push({ ruta, valor: b });
  };
  ver(base, datos, '');
  return salida;
}

export async function publicar(db, id, { motivo = '', aceptarAvisos = false, forzar = false }, { studio, actor, ip, now = new Date(), programada = false }) {
  if (!programada) exigir(studio, 'contenido.publicar');
  const razon = str(motivo, 'motivo', 'El motivo del cambio', { max: 500, optional: true }) || 'Actualización de contenido';
  return db.tx(async (tx) => {
    const c = await cargar(tx, id, studio, { bloquear: true });
    exigirAprobacion(c);
    const { problemas, avisos } = await revisarParaPublicar(tx, c);
    if (problemas.length) throw badRequest(`Todavía no se puede publicar: ${problemas[0].mensaje}`, { code: 'incompleto', problemas });
    if (avisos.length && !aceptarAvisos && !programada) throw conflict(avisos.map((a) => a.mensaje).join(' '), { code: 'con_avisos', avisos });

    const n = { ...c };
    let clase = null;
    if (c.formato === 'clase') {
      clase = await publicarClase(tx, c, { motivo: razon, actor, ip, now, forzar });
      n.datos = clase.datos;
      n.huella = huellaDeContenido(n);
    }
    const publico = await armarPublico(tx, n, now);
    const v = await nuevaVersion(tx, n, 'publicacion', { motivo: razon, actor, publico, courseVersionId: clase?.versionId || null, aprobadoPor: c.aprobado_por, now });
    const visible = !clase || clase.publicada;
    await tx.query(
      `UPDATE aula_studio_contenidos SET estado = $2, version_publicada_id = CASE WHEN $3 THEN $4::bigint ELSE version_publicada_id END, publicado_en = CASE WHEN $3 THEN $5::timestamptz ELSE publicado_en END,
              datos = $6, huella = $7, aprobado_huella = $7, huella_base = $8, revision = revision + 1, programado_para = NULL, error_publicacion = NULL, updated_at = $5
        WHERE id = $1`,
      [id, visible ? 'publicado' : 'aprobado', visible, v.id, now, JSON.stringify(n.datos), n.huella, clase ? clase.huellaBase : c.huella_base],
    );
    await evento(tx, c, 'estado', { de: c.estado, a: visible ? 'publicado' : 'aprobado', comentario: razon, versionId: v.id, actor, now });
    if (!clase) await audit(tx, { actor, ip, action: 'studio.publicar', entityType: 'studio', entityId: id, summary: `${TIPOS[c.tipo].nombre} «${c.titulo}» publicada (versión ${v.numero}).`, reason: razon });
    return {
      ...fila(await cargar(tx, id)), version: v.numero,
      ruta: clase ? await rutaEnAula(tx, c.course_id, c.lesson_id) : c.ruta,
      curso: clase ? { publicada: clase.publicada, version: clase.numero || null, inscripciones: clase.movidas, enVersionesAnteriores: clase.enVersionesAnteriores || 0, aviso: clase.publicada ? null : 'La clase quedó lista, pero el curso aún no se ha publicado. Se verá cuando se publique el curso.' } : null,
    };
  });
}

/** Publica lo programado cuya hora llegó. Un error no detiene a los demás. */
export async function publicarProgramados(db, { now = new Date() } = {}) {
  const filas = await many(db, "SELECT c.id, c.aprobado_por, u.email FROM aula_studio_contenidos c LEFT JOIN aula_users u ON u.id = c.aprobado_por WHERE c.estado = 'programado' AND c.programado_para <= $1 AND c.error_publicacion IS NULL ORDER BY c.programado_para LIMIT 50", [now]);
  let listos = 0;
  for (const f of filas) {
    try {
      await publicar(db, f.id, { motivo: 'Publicación programada' }, { studio: { permisos: new Set(), cursos: null }, actor: { id: f.aprobado_por, email: f.email }, ip: null, now, programada: true });
      listos += 1;
    } catch (e) {
      await db.query('UPDATE aula_studio_contenidos SET error_publicacion = $2 WHERE id = $1', [f.id, String(e.message).slice(0, 500)]);
      console.error(JSON.stringify({ level: 'error', ns: 'studio', msg: 'Publicación programada con error', contenido: f.id, error: e.message }));
    }
  }
  return { listos, total: filas.length };
}

/** Cambia la dirección. Si ya estaba publicada, la vieja redirige. */
export async function cambiarSlug(db, id, nuevo, { studio, actor, ip, now = new Date() }) {
  exigir(studio, 'seo.editar');
  const slug = leerSlug(nuevo);
  return db.tx(async (tx) => {
    const c = await cargar(tx, id, studio, { bloquear: true });
    if (c.origen !== 'studio' || !TIPOS[c.tipo].ruta) throw badRequest('Esta dirección ya existe en el sitio y no se cambia desde aquí: tiene enlaces y posición en buscadores.');
    if (slug === c.slug) return fila(c);
    if (await one(tx, 'SELECT 1 FROM aula_studio_contenidos WHERE (tipo = $1 AND slug = $2) OR ruta = $3', [c.tipo, slug, TIPOS[c.tipo].ruta(slug)])) throw conflict('Esa dirección ya está en uso.', { field: 'slug' });
    const ruta = TIPOS[c.tipo].ruta(slug);
    if (c.publicado_en) {
      await tx.query('DELETE FROM aula_studio_redirecciones WHERE desde = $1', [ruta]);
      await tx.query('UPDATE aula_studio_redirecciones SET hacia = $2 WHERE hacia = $1', [c.ruta, ruta]);
      await tx.query('INSERT INTO aula_studio_redirecciones (desde, hacia, creada_por, created_at) VALUES ($1, $2, $3, $4) ON CONFLICT (desde) DO UPDATE SET hacia = EXCLUDED.hacia', [c.ruta, ruta, actor.id, now]);
    }
    const datos = c.formato === 'monografia' ? { ...c.datos, slug } : c.datos;
    await tx.query('UPDATE aula_studio_contenidos SET slug = $2, ruta = $3, datos = $4, huella = $5, revision = revision + 1, updated_at = $6 WHERE id = $1', [id, slug, ruta, JSON.stringify(datos), huellaDeContenido({ ...c, datos }), now]);
    await audit(tx, { actor, ip, action: 'studio.direccion', entityType: 'studio', entityId: id, summary: `Dirección de «${c.titulo}»: ${c.ruta} → ${ruta}.` });
    return fila(await cargar(tx, id));
  });
}
