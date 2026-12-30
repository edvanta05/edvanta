/**
 * Cursos de empresa sembrados desde el repositorio.
 *
 * Cada paquete de api/data/cursos-empresa/*.json (el mismo formato de
 * «Importar paquete», docs/aula/IMPORTAR-PAQUETE.md) se crea una sola vez
 * al arrancar la API, en una transacción:
 *
 *   1. importarPaquete: la empresa (por nombre), el curso, sus unidades,
 *      clases, quizzes, foros, actividades y calificación;
 *   2. los dominios de correo de la empresa (empresa.dominios), para que
 *      su equipo entre solo (lib/aula/dominios-empresa.js);
 *   3. publishCourse, el mismo camino del botón «Publicar»;
 *   4. la asignación a la empresa: quien es o llegue a ser de la empresa
 *      queda inscrito.
 *
 * Queda una fila en aula_paquetes_sembrados. Después el curso se administra
 * en el panel como cualquier otro: editar el JSON no lo cambia y borrarlo
 * en el panel no lo vuelve a crear. Si algo falla, no queda nada a medias:
 * el error se guarda en la fila y se reintenta en el siguiente arranque.
 *
 * Para publicar un contenido nuevo del mismo curso sin entrar al panel, se
 * sube "revision" en el paquete (2, 3…). En el siguiente arranque la
 * revisión se aplica en el curso vigente: cada clase, buscada por su título,
 * recibe sus bloques nuevos y se publica una versión (revision-en-el-lugar.js).
 * Las clases conservan su id y el equipo, su avance. Si la estructura cambió
 * y alguna clase no está, la revisión queda con su error y no se aplica.
 * Con "revisionCursoNuevo": true la revisión se importa como curso nuevo y
 * el anterior le pasa sus asignaciones y se archiva (el avance no pasa).
 * Cada revisión se aplica una sola vez (fila «<clave>@revision-N»).
 *
 * Los paquetes del repositorio son públicos: aquí no van archivos, y un
 * curso de marca solo entra si la empresa lo autoriza. Un paquete sí puede
 * declarar archivos opcionales (los PDF de la empresa): si ya se subieron al
 * aula con «Importar paquete» para un curso con el mismo título, el curso
 * sembrado los reutiliza en sus clases (archivosYaSubidos). Si no, esos
 * bloques se dejan por fuera, como en el panel.
 */
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { many, one } from './db.js';
import { newStorageKey } from './storage.js';
import { importarPaquete } from './importar-paquete.js';
import { publishCourse } from './courses.js';
import { createAssignment } from './enrollments.js';
import { leerDominios } from './dominios-empresa.js';
import { reemplazarAnterioresAlPublicar } from './capacitaciones-reimportadas.js';
import { aplicarEnElLugar } from './revision-en-el-lugar.js';

export const DIR_PAQUETES = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'data', 'cursos-empresa');
// El arranque actúa como administración del aula, sin persona detrás (bitácora sin autor).
const SISTEMA = { id: null, email: null, role: 'admin' };
const CLAVE = /^[a-z0-9][a-z0-9-]{0,79}$/;

// «LIRATIDA® · Tríptico (1).PDF» → «liratida® · tríptico.pdf»: la copia que
// baja de Drive con « (1)» es el mismo archivo.
const nombreBase = (n) => String(n || '').normalize('NFC').toLowerCase()
  .replace(/\s+\(\d+\)(?=\.[a-z0-9]+$)/, '').replace(/\s+/g, ' ').trim();

/**
 * Clave → id de los archivos del paquete que ya están en el aula: subidos
 * con «Importar paquete» para un curso de empresa con el mismo título (aunque
 * ese curso ya esté archivado). Se busca por el nombre del archivo y por sus
 * nombres alternativos ("buscar"); gana el subido más recientemente.
 */
export async function archivosYaSubidos(db, paquete) {
  const declarados = (Array.isArray(paquete?.archivos) ? paquete.archivos : []).filter((a) => a && a.clave);
  const titulo = String(paquete?.curso?.title || '').trim();
  if (!declarados.length || !titulo) return {};
  const filas = await many(
    db,
    `SELECT DISTINCT f.id, f.original_name
       FROM aula_files f
       JOIN aula_block_files bf ON bf.file_id = f.id
       JOIN aula_lesson_blocks b ON b.id = bf.block_id
       JOIN aula_lessons l ON l.id = b.lesson_id
       JOIN aula_courses c ON c.id = l.course_id
      WHERE c.kind = 'empresa' AND lower(btrim(c.title)) = lower($1)
        AND f.purpose = 'contenido' AND f.status = 'listo' AND f.deleted_at IS NULL
      ORDER BY f.id DESC`,
    [titulo],
  );
  const porNombre = new Map();
  for (const f of filas) {
    const n = nombreBase(f.original_name);
    if (!porNombre.has(n)) porNombre.set(n, Number(f.id));
  }
  const out = {};
  for (const a of declarados) {
    const ids = nombresDe(a).map((n) => porNombre.get(n)).filter(Boolean);
    if (ids.length) out[a.clave] = Math.max(...ids);
  }
  return out;
}

/** Los nombres con que se busca un archivo declarado del paquete. */
const nombresDe = (a) => [a.nombre, ...(Array.isArray(a.buscar) ? a.buscar : [])].map(nombreBase);

/** Palabras de un texto sin tildes, mayúsculas, ® ni signos: «Tríptico (1).pdf» → triptico, 1, pdf. */
const palabrasDe = (t) => new Set(String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().split(/[^a-z0-9]+/).filter(Boolean));
/** La extensión del nombre declarado: la pieza debe ser del mismo tipo (un PDF para un bloque PDF). */
const extensionDe = (nombre) => (String(nombre || '').match(/\.([a-z0-9]+)$/i)?.[1] || '').toLowerCase();

/**
 * Solo números, para el diagnóstico: cuántas piezas tiene la empresa en
 * Materiales de campo, cuántas publicadas y de qué tipo es su archivo listo
 * (si son imágenes, no entran a un bloque PDF).
 */
export async function conteoDeMateriales(db, companyId) {
  return one(
    db,
    `SELECT count(*)::int AS total, count(*) FILTER (WHERE m.status = 'publicado')::int AS publicados,
            (SELECT COALESCE(jsonb_object_agg(t.ext, t.n), '{}'::jsonb) FROM (
               SELECT lower(f.extension) AS ext, count(*)::int AS n
                 FROM aula_field_materials m2 JOIN aula_files f ON f.id = m2.file_id
                WHERE m2.company_id = $1 AND m2.deleted_at IS NULL AND f.status = 'listo' AND f.deleted_at IS NULL
                GROUP BY 1) t) AS "porTipo",
            count(*) FILTER (WHERE m.external_url IS NOT NULL)::int AS "conEnlace",
            (SELECT COALESCE(jsonb_object_agg(t.sitio, t.n), '{}'::jsonb) FROM (
               SELECT lower(substring(m3.external_url from '^https?://([^/:?#]+)')) AS sitio, count(*)::int AS n
                 FROM aula_field_materials m3
                WHERE m3.company_id = $1 AND m3.deleted_at IS NULL AND m3.external_url IS NOT NULL
                GROUP BY 1) t WHERE t.sitio IS NOT NULL) AS "enlacesPorSitio",
            (SELECT COALESCE(jsonb_object_agg(t.estado, t.n), '{}'::jsonb) FROM (
               SELECT CASE WHEN f.id IS NULL THEN 'sin archivo' WHEN f.deleted_at IS NOT NULL THEN 'borrado' ELSE f.status END AS estado,
                      count(*)::int AS n
                 FROM aula_field_materials m4 LEFT JOIN aula_files f ON f.id = m4.file_id
                WHERE m4.company_id = $1 AND m4.deleted_at IS NULL
                GROUP BY 1) t) AS "archivosPorEstado"
       FROM aula_field_materials m
      WHERE m.company_id = $1 AND m.deleted_at IS NULL`,
    [companyId],
  );
}

/**
 * Clave → pieza de Materiales de campo de la empresa con ese archivo,
 * buscada por el nombre del archivo, por su código (PM-CO-000016) o por
 * las palabras clave del paquete en el título de la pieza. Entra
 * cualquier pieza que no se haya borrado, publicada o no, con o sin registro
 * sanitario: la publicada primero y, entre iguales, la más reciente.
 * `descargable`: una pieza publicada sigue su sello (lo que solo se muestra
 * no se descarga); una sin publicar aún no tiene sello y se descarga como
 * diga el paquete.
 */
export async function materialesDeCampo(db, paquete, companyId) {
  const declarados = (Array.isArray(paquete?.archivos) ? paquete.archivos : []).filter((a) => a && a.clave);
  if (!declarados.length || !companyId) return {};
  const filas = await many(
    db,
    `SELECT m.id AS pieza_id, f.id, f.original_name, f.extension, m.title, m.summary, m.kind, m.audience, m.code, m.status, m.external_url,
            (m.valid_until IS NOT NULL AND m.valid_until < (now() AT TIME ZONE 'America/Bogota')::date) AS vencida,
            (m.status <> 'publicado' OR m.can_print OR m.can_email OR m.can_message OR m.can_social) AS descargable
       FROM aula_field_materials m
       LEFT JOIN aula_files f ON f.id = m.file_id AND f.status = 'listo' AND f.deleted_at IS NULL
      WHERE m.company_id = $1 AND m.deleted_at IS NULL
        AND (f.id IS NOT NULL OR m.external_url ~* '^https://')
      ORDER BY (m.status = 'publicado') DESC, (m.status = 'borrador') DESC, (f.id IS NOT NULL) DESC,
               m.updated_at DESC, m.id DESC`,
    [companyId],
  );
  // Tres pasadas, de la más segura a la más amplia: nombre exacto del
  // archivo, código de la pieza y, por último, las palabras clave del
  // paquete («palabras»: basta un grupo completo) en el título de la pieza o
  // el nombre de su archivo. Cada pieza sirve a un solo archivo del paquete,
  // en el orden en que el paquete los declara.
  const out = {};
  const usadas = new Set();
  // Una pieza con archivo debe ser del mismo tipo; una que es un enlace
  // (sin archivo en el aula) entra a la clase como enlace.
  const libres = (a) => filas.filter((x) => !usadas.has(x.pieza_id)
    && (!x.id || !extensionDe(a.nombre) || String(x.extension || '').toLowerCase() === extensionDe(a.nombre)));
  const asignar = (a, f) => {
    usadas.add(f.pieza_id);
    out[a.clave] = {
      ...(f.id ? { fileId: Number(f.id) } : { url: f.external_url }),
      descargable: Boolean(f.descargable),
      estado: f.vencida ? 'vencida' : f.status,
    };
  };
  for (const a of declarados) {
    const nombres = nombresDe(a);
    const f = libres(a).find((x) => nombres.includes(nombreBase(x.original_name)));
    if (f) asignar(a, f);
  }
  for (const a of declarados) {
    const codigo = String(a.codigo || '').trim().toLowerCase();
    const f = !out[a.clave] && codigo && libres(a).find((x) => String(x.code || '').trim().toLowerCase() === codigo);
    if (f) asignar(a, f);
  }
  for (const a of declarados) {
    const grupos = (Array.isArray(a.palabras) ? a.palabras : []).filter((g) => Array.isArray(g) && g.length);
    if (out[a.clave] || !grupos.length) continue;
    const f = libres(a).find((x) => {
      const p = new Set([...palabrasDe(x.title), ...palabrasDe(x.original_name), ...palabrasDe(x.code), ...palabrasDe(x.kind)]);
      return grupos.some((g) => g.every((w) => p.has(String(w).toLowerCase())));
    });
    if (f) asignar(a, f);
  }
  // Sin enumerar: lo que el diagnóstico puede decir de las piezas que no se usaron.
  Object.defineProperty(out, 'sinUsar', {
    enumerable: false,
    value: filas.filter((x) => !usadas.has(x.pieza_id)).map((x) => ({ tipo: x.kind, publico: x.audience, estado: x.status, comoEnlace: !x.id })),
  });
  // Las mismas, completas, para ponerlas en la clase de «piezasSinClave».
  Object.defineProperty(out, 'piezasSinUsar', {
    enumerable: false,
    value: filas.filter((x) => !usadas.has(x.pieza_id)).map((x) => ({
      piezaId: Number(x.pieza_id),
      titulo: String(x.title || '').trim(),
      resumen: String(x.summary || '').trim(),
      ...(x.id ? { fileId: Number(x.id), extension: String(x.extension || '').toLowerCase() } : { url: x.external_url }),
      descargable: Boolean(x.descargable),
    })),
  });
  return out;
}

/**
 * Copia un archivo de Materiales de campo como contenido de clase: otro
 * objeto en el almacenamiento y otra fila, para que borrar o retirar la pieza
 * del material de campo no rompa la clase (y al revés).
 */
async function copiarComoContenido(db, storage, fileId, now) {
  const f = await one(db, 'SELECT original_name, mime_type, extension, storage_key, size_bytes FROM aula_files WHERE id = $1', [fileId]);
  // Una copia anterior del mismo archivo (que quizá no alcanzó a entrar a una clase) se reutiliza.
  const previa = await one(
    db,
    `SELECT id FROM aula_files
      WHERE purpose = 'contenido' AND status = 'listo' AND deleted_at IS NULL
        AND storage_key LIKE 'paquetes/%' AND original_name = $1 AND size_bytes = $2
      ORDER BY id DESC LIMIT 1`,
    [f.original_name, f.size_bytes],
  );
  if (previa) return { id: Number(previa.id), nueva: false };
  const partes = [];
  for await (const parte of storage.readStream(f.storage_key)) partes.push(parte);
  const clave = `paquetes/${newStorageKey(f.extension, now)}`;
  const { sha256, size } = await storage.writeFile(clave, Buffer.concat(partes));
  const fila = await one(
    db,
    `INSERT INTO aula_files (storage_key, original_name, mime_type, extension, size_bytes, received_bytes, sha256, purpose, status, created_at, updated_at)
     VALUES ($1, $2, $3, $4, $5, $5, $6, 'contenido', 'listo', $7, $7) RETURNING id`,
    [clave, f.original_name, f.mime_type, f.extension, size, sha256, now],
  );
  return { id: Number(fila.id), nueva: true };
}

/**
 * Los archivos que usa la revisión: los que ya son contenido de un curso con
 * el mismo título y, si faltan, los de Materiales de campo de la empresa,
 * copiados como contenido (necesita `storage`). Devuelve el mapa clave → id
 * y las claves que el sello de su pieza no deja descargar.
 */
export async function archivosParaRevision(db, paquete, { companyId, storage = null, now = new Date() }) {
  const ids = new Map(Object.entries(await archivosYaSubidos(db, paquete)).map(([k, v]) => [k, Number(v)]));
  const piezas = await materialesDeCampo(db, paquete, companyId);
  const sinDescarga = new Set(Object.entries(piezas).filter(([, p]) => !p.descargable).map(([k]) => k));
  const copiados = [];
  // Clave → enlace de la pieza que no tiene archivo en el aula.
  const enlaces = new Map(Object.entries(piezas).filter(([k, p]) => p.url && !ids.has(k)).map(([k, p]) => [k, p.url]));
  if (storage) {
    for (const [k, pieza] of Object.entries(piezas)) {
      if (ids.has(k) || !pieza.fileId) continue;
      const copia = await copiarComoContenido(db, storage, pieza.fileId, now);
      ids.set(k, copia.id);
      if (copia.nueva) copiados.push(k);
    }
  }
  // Las piezas que no son ningún archivo del paquete van a la clase de
  // «piezasSinClave», con su propio título: un enlace, o su PDF copiado.
  const extras = [];
  const destino = paquete?.piezasSinClave;
  if (destino && destino.clase) {
    const piezasSinUsar = [...(piezas.piezasSinUsar || [])].sort((a, b) => a.titulo.localeCompare(b.titulo, 'es') || a.piezaId - b.piezaId);
    for (const p of piezasSinUsar) {
      const title = `Material de campo · ${p.titulo || 'pieza de visita'}`.slice(0, 200);
      const description = (p.resumen || String(destino.descripcion || '')).slice(0, 500);
      if (p.url) {
        extras.push({ type: 'enlace', deMaterial: true, data: { url: p.url, title, description } });
      } else if (p.fileId && p.extension === 'pdf' && storage) {
        const clave = `pieza-${p.piezaId}`;
        const copia = await copiarComoContenido(db, storage, p.fileId, now);
        ids.set(clave, copia.id);
        if (copia.nueva) copiados.push(clave);
        if (!p.descargable) sinDescarga.add(clave);
        extras.push({ type: 'pdf', archivo: clave, allowDownload: p.descargable, data: { title, description } });
      }
    }
  }
  return { ids, sinDescarga, copiados, enlaces, extras };
}

/** El paquete con las piezas sin clave agregadas al final de su clase. */
export function conPiezasSinClave(paquete, extras) {
  const clase = paquete?.piezasSinClave?.clase;
  if (!extras?.length || !clase) return paquete;
  const t = (x) => String(x || '').normalize('NFC').trim().toLowerCase();
  return {
    ...paquete,
    unidades: paquete.unidades.map((u) => ({
      ...u,
      clases: u.clases.map((c) => (t(c.title) === t(clase) ? { ...c, bloques: [...c.bloques, ...extras] } : c)),
    })),
  };
}

/** La revisión del paquete (2 en adelante), o null si es la primera. */
const revisionDe = (paquete) => (Number.isInteger(paquete?.revision) && paquete.revision > 1 ? paquete.revision : null);
const claveRevision = (clave, revision) => `${clave}@revision-${revision}`;

const GUARDAR_HECHO = `INSERT INTO aula_paquetes_sembrados (clave, course_id, sembrado_at, error, updated_at)
  VALUES ($1, $2, $3, NULL, $3)
  ON CONFLICT (clave) DO UPDATE
    SET course_id = EXCLUDED.course_id, sembrado_at = EXCLUDED.sembrado_at, error = NULL, updated_at = EXCLUDED.updated_at`;
const GUARDAR_ERROR = `INSERT INTO aula_paquetes_sembrados (clave, error, updated_at) VALUES ($1, $2, $3)
  ON CONFLICT (clave) DO UPDATE SET error = EXCLUDED.error, updated_at = EXCLUDED.updated_at`;

/** Crea, publica y asigna el curso de un paquete. Llamar dentro de una transacción. */
export async function sembrarPaquete(tx, paquete, { now = new Date(), revision = null } = {}) {
  if (paquete?.curso?.kind !== 'empresa') {
    throw new Error('Solo se siembran cursos de empresa (curso.kind = "empresa").');
  }
  const dominios = leerDominios(paquete.empresa?.dominios, 'empresa.dominios');
  const ctx = { actor: SISTEMA, ip: null, now };
  const archivos = await archivosYaSubidos(tx, paquete);
  const { course, resumen } = await importarPaquete(tx, paquete, { archivos }, ctx);

  if (dominios.length) {
    await tx.query(
      `UPDATE aula_companies
          SET email_domains = ARRAY(SELECT DISTINCT d FROM unnest(email_domains || $2::text[]) AS d ORDER BY d),
              updated_at = $3
        WHERE id = $1`,
      [course.companyId, dominios, now],
    );
  }
  const { version } = await publishCourse(tx, course.id, {
    changeSummary: revision
      ? `Revisión ${revision}: curso de empresa actualizado desde el repositorio.`
      : 'Primera publicación: curso de empresa sembrado desde el repositorio.',
  }, ctx);
  const asignacion = await createAssignment(tx, {
    courseId: course.id, targetType: 'empresa', targetId: course.companyId, ...ctx,
  });
  return {
    courseId: course.id,
    companyId: course.companyId,
    version: version.number,
    dominios,
    inscritos: asignacion.created + asignacion.reactivated,
    ...resumen,
  };
}

/**
 * Siembra los paquetes pendientes de `dir`. Devuelve los sembrados en
 * este arranque. Nunca lanza: cada error queda en su fila y en el log.
 */
export async function sembrarPaquetes(db, { dir = DIR_PAQUETES, now = new Date(), log = () => {}, storage = null } = {}) {
  let archivos;
  try {
    archivos = readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
  } catch {
    return [];
  }
  const hechos = [];
  for (const archivo of archivos) {
    let paquete;
    let clave;
    try {
      paquete = JSON.parse(readFileSync(path.join(dir, archivo), 'utf8'));
      clave = String(paquete.clave || archivo.replace(/\.json$/, ''));
      if (!CLAVE.test(clave)) throw new Error(`La clave «${clave}» debe ir en minúsculas, números y guiones.`);
    } catch (err) {
      log({ level: 'error', msg: 'Paquete de curso ilegible', archivo, error: err.message });
      continue;
    }
    const revision = revisionDe(paquete);
    const previo = await one(db, 'SELECT sembrado_at FROM aula_paquetes_sembrados WHERE clave = $1', [clave]);
    if (previo?.sembrado_at) {
      if (revision) await aplicarRevision(db, paquete, clave, revision, { now, log, hechos, storage });
      continue;
    }
    try {
      const r = await db.tx(async (tx) => {
        const hecho = await sembrarPaquete(tx, paquete, { now });
        await tx.query(GUARDAR_HECHO, [clave, hecho.courseId, now]);
        // La revisión con que nace el curso ya queda aplicada.
        if (revision) await tx.query(GUARDAR_HECHO, [claveRevision(clave, revision), hecho.courseId, now]);
        return hecho;
      });
      hechos.push({ clave, ...r });
      log({ msg: 'Curso de empresa sembrado', clave, ...r });
    } catch (err) {
      const problemas = (err.extra?.problems || []).slice(0, 3).map((x) => x.message).join(' | ');
      const error = [err.message, problemas].filter(Boolean).join(' — ').slice(0, 1000);
      await db.query(GUARDAR_ERROR, [clave, error, now]).catch(() => {});
      log({ level: 'error', msg: 'No se pudo sembrar un curso de empresa', clave, error });
    }
  }
  return hechos;
}

/**
 * El curso vigente del paquete: el publicado más reciente con el título del
 * sembrado, en la misma empresa (pudo reimportarse desde el panel).
 */
export async function cursoVigente(db, clave) {
  return one(
    db,
    `SELECT n.id, n.company_id
       FROM aula_paquetes_sembrados s
       JOIN aula_courses o ON o.id = s.course_id
       JOIN aula_courses n ON n.kind = 'empresa' AND n.company_id = o.company_id
                          AND lower(btrim(n.title)) = lower(btrim(o.title))
      WHERE s.clave = $1
        AND n.status = 'publicado' AND n.current_version_id IS NOT NULL AND n.deleted_at IS NULL
      ORDER BY n.published_at DESC NULLS LAST, n.id DESC
      LIMIT 1`,
    [clave],
  );
}

/**
 * Aplica una revisión nueva de un paquete ya sembrado: en el curso vigente,
 * o como curso nuevo que reemplaza al anterior (revisionCursoNuevo). Una sola
 * vez por revisión; si falla, no queda nada a medias y se reintenta.
 */
async function aplicarRevision(db, paquete, clave, revision, { now, log, hechos, storage = null }) {
  const fila = claveRevision(clave, revision);
  const hecha = await one(db, 'SELECT sembrado_at FROM aula_paquetes_sembrados WHERE clave = $1', [fila]);
  if (hecha?.sembrado_at) return;
  if (paquete.revisionCursoNuevo !== true) {
    try {
      const r = await db.tx(async (tx) => {
        const vigente = await cursoVigente(tx, clave);
        if (!vigente) throw new Error('No hay un curso publicado de este paquete donde aplicar la revisión.');
        const { ids, sinDescarga, copiados, enlaces, extras } = await archivosParaRevision(tx, paquete, { companyId: vigente.company_id, storage, now });
        const resumen = await aplicarEnElLugar(tx, conPiezasSinClave(paquete, extras), { cursoId: vigente.id, ids, sinDescarga, enlaces, revision, now });
        resumen.copiadosDeMaterialesDeCampo = copiados;
        await tx.query(GUARDAR_HECHO, [fila, vigente.id, now]);
        await tx.query('UPDATE aula_paquetes_sembrados SET course_id = $2, updated_at = $3 WHERE clave = $1', [clave, vigente.id, now]);
        return { courseId: vigente.id, revision, enElLugar: true, ...resumen };
      });
      hechos.push({ clave, ...r });
      log({ msg: 'Revisión aplicada en el curso vigente', clave, ...r });
    } catch (err) {
      const problemas = (err.extra?.problems || []).slice(0, 3).map((x) => x.message).join(' | ');
      const error = [err.message, problemas].filter(Boolean).join(' — ').slice(0, 1000);
      await db.query(GUARDAR_ERROR, [fila, error, now]).catch(() => {});
      log({ level: 'error', msg: 'No se pudo aplicar la revisión en el curso vigente', clave, revision, error });
    }
    return;
  }
  try {
    const r = await db.tx(async (tx) => {
      const hecho = await sembrarPaquete(tx, paquete, { now, revision });
      const reemplazos = await reemplazarAnterioresAlPublicar(tx, hecho.courseId, { now });
      await tx.query(GUARDAR_HECHO, [fila, hecho.courseId, now]);
      await tx.query('UPDATE aula_paquetes_sembrados SET course_id = $2, updated_at = $3 WHERE clave = $1', [clave, hecho.courseId, now]);
      return { ...hecho, revision, reemplazos: reemplazos.map((x) => x.id) };
    });
    hechos.push({ clave, ...r });
    log({ msg: 'Curso de empresa actualizado a una revisión nueva', clave, ...r });
  } catch (err) {
    const problemas = (err.extra?.problems || []).slice(0, 3).map((x) => x.message).join(' | ');
    const error = [err.message, problemas].filter(Boolean).join(' — ').slice(0, 1000);
    await db.query(GUARDAR_ERROR, [fila, error, now]).catch(() => {});
    log({ level: 'error', msg: 'No se pudo aplicar la revisión de un curso de empresa', clave, revision, error });
  }
}

/**
 * Pone al día los archivos de las clases de cada curso sembrado: si una pieza
 * se sube a Materiales de campo después de la revisión, entra a sus clases
 * (y al kit) sin esperar otra revisión. Solo toca bloques con archivo:
 * la experiencia y lo que se editó en el panel no cambian. Publica una
 * versión solo si algo entró. Nunca lanza: cada error queda en el log.
 */
export async function sincronizarArchivosDePaquetes(db, { dir = DIR_PAQUETES, storage, now = new Date(), log = () => {} } = {}) {
  if (!storage) return [];
  let nombres;
  try {
    nombres = readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
  } catch {
    return [];
  }
  const hechos = [];
  for (const nombre of nombres) {
    let clave = nombre.replace(/\.json$/, '');
    try {
      const paquete = JSON.parse(readFileSync(path.join(dir, nombre), 'utf8'));
      clave = String(paquete.clave || clave);
      if (!(Array.isArray(paquete.archivos) && paquete.archivos.length)) continue;
      const r = await db.tx(async (tx) => {
        const vigente = await cursoVigente(tx, clave);
        if (!vigente) return null;
        const { ids, sinDescarga, copiados, enlaces, extras } = await archivosParaRevision(tx, paquete, { companyId: vigente.company_id, storage, now });
        if (!ids.size && !enlaces.size && !extras.length) return null;
        const resumen = await aplicarEnElLugar(tx, conPiezasSinClave(paquete, extras), {
          cursoId: vigente.id, ids, sinDescarga, enlaces, revision: revisionDe(paquete) || 1, now, soloArchivos: true,
        });
        return resumen.agregados || resumen.actualizados ? { courseId: vigente.id, copiados, ...resumen } : null;
      });
      if (r) {
        hechos.push({ clave, ...r });
        log({ msg: 'Archivos de Materiales de campo en las clases', clave, ...r });
      }
    } catch (err) {
      log({ level: 'error', msg: 'No se pusieron al día los archivos de un curso de empresa', clave, error: err.message });
    }
  }
  return hechos;
}
