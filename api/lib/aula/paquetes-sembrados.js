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
    const nombres = [a.nombre, ...(Array.isArray(a.buscar) ? a.buscar : [])].map(nombreBase);
    const ids = nombres.map((n) => porNombre.get(n)).filter(Boolean);
    if (ids.length) out[a.clave] = Math.max(...ids);
  }
  return out;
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
export async function sembrarPaquetes(db, { dir = DIR_PAQUETES, now = new Date(), log = () => {} } = {}) {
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
      if (revision) await aplicarRevision(db, paquete, clave, revision, { now, log, hechos });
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
    `SELECT n.id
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
async function aplicarRevision(db, paquete, clave, revision, { now, log, hechos }) {
  const fila = claveRevision(clave, revision);
  const hecha = await one(db, 'SELECT sembrado_at FROM aula_paquetes_sembrados WHERE clave = $1', [fila]);
  if (hecha?.sembrado_at) return;
  if (paquete.revisionCursoNuevo !== true) {
    try {
      const r = await db.tx(async (tx) => {
        const vigente = await cursoVigente(tx, clave);
        if (!vigente) throw new Error('No hay un curso publicado de este paquete donde aplicar la revisión.');
        const archivos = await archivosYaSubidos(tx, paquete);
        const ids = new Map(Object.entries(archivos).map(([k, v]) => [k, Number(v)]));
        const resumen = await aplicarEnElLugar(tx, paquete, { cursoId: vigente.id, ids, revision, now });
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
