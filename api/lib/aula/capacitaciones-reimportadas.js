/**
 * Una sola capacitación vigente cuando un curso sembrado se reimporta.
 *
 * Un curso de empresa sembrado desde el repositorio (paquetes-sembrados.js)
 * no trae los PDF de la empresa: esos se suben desde el panel importando el
 * mismo paquete con sus archivos. Así quedan dos cursos con el mismo nombre
 * en la misma empresa, y el equipo veía uno, el otro o ninguno según cuál
 * estuviera asignado o archivado.
 *
 * Al arrancar, para cada curso sembrado que ya tiene una versión reimportada
 * (otro curso publicado, de la misma empresa, con el mismo título y creado
 * después):
 *   1. la reimportada recibe las asignaciones vigentes de la sembrada que le
 *      falten, con su fecha límite, y con eso inscribe al equipo;
 *   2. la sembrada se archiva; su enlace abre la reimportada
 *      (reemplazoDe en routes/aula/me.js).
 * Se hace una sola vez por curso (fila «<clave>@reemplazo» en
 * aula_paquetes_sembrados). Si todavía no hay versión reimportada
 * publicada, no toca nada y lo revisa en el próximo arranque.
 *
 * Lo mismo pasa al publicar cualquier curso de empresa importado desde un
 * paquete (reemplazarAnterioresAlPublicar): los cursos publicados antes,
 * de la misma empresa y con el mismo título, le pasan sus asignaciones y
 * se archivan. Así un paquete actualizado se reimporta sin duplicar.
 */
import { many, one } from './db.js';
import { setCourseStatus } from './courses.js';
import { createAssignment } from './enrollments.js';

const SISTEMA = { id: null, email: null, role: 'admin' };

/** La reimportada más reciente de un curso sembrado, o null. */
export async function versionReimportada(db, courseId) {
  return one(
    db,
    `SELECT n.id, n.title
       FROM aula_courses o
       JOIN aula_courses n
         ON n.id > o.id AND n.kind = o.kind AND n.company_id = o.company_id
        AND lower(btrim(n.title)) = lower(btrim(o.title))
      WHERE o.id = $1 AND o.kind = 'empresa' AND o.deleted_at IS NULL
        AND n.status = 'publicado' AND n.deleted_at IS NULL AND n.current_version_id IS NOT NULL
      ORDER BY n.published_at DESC NULLS LAST, n.id DESC
      LIMIT 1`,
    [courseId],
  );
}

const MISMO_DESTINO = `
  b.target_type = a.target_type
  AND b.user_id IS NOT DISTINCT FROM a.user_id
  AND b.group_id IS NOT DISTINCT FROM a.group_id
  AND b.company_id IS NOT DISTINCT FROM a.company_id`;

/** Pasa las asignaciones del curso viejo al nuevo y archiva el viejo. Devuelve lo que hizo. */
export async function reemplazarCurso(db, viejoId, nuevoId, { now = new Date() } = {}) {
  return db.tx(async (tx) => {
    const faltan = await many(
      tx,
      `SELECT a.target_type, a.user_id, a.group_id, a.company_id, a.starts_at, a.due_at
         FROM aula_assignments a
        WHERE a.course_id = $1 AND a.revoked_at IS NULL
          AND NOT EXISTS (
            SELECT 1 FROM aula_assignments b
             WHERE b.course_id = $2 AND b.revoked_at IS NULL AND ${MISMO_DESTINO}
          )
        ORDER BY a.id`,
      [viejoId, nuevoId],
    );
    let inscritos = 0;
    for (const a of faltan) {
      const targetId = a.target_type === 'empresa' ? a.company_id : a.target_type === 'grupo' ? a.group_id : a.user_id;
      const r = await createAssignment(tx, {
        courseId: nuevoId,
        targetType: a.target_type,
        targetId: Number(targetId),
        startsAt: a.starts_at,
        dueAt: a.due_at,
        actor: SISTEMA,
        ip: null,
        now,
      });
      inscritos += r.created + r.reactivated;
    }
    const viejo = await one(tx, 'SELECT status FROM aula_courses WHERE id = $1', [viejoId]);
    let archivado = false;
    if (viejo && viejo.status !== 'archivado') {
      await setCourseStatus(tx, viejoId, 'archivado', {
        actor: SISTEMA,
        ip: null,
        reason: `Reemplazado por el curso ${nuevoId}, importado con sus archivos.`,
      });
      archivado = true;
    }
    return { asignaciones: faltan.length, inscritos, archivado };
  });
}

/** Revisa todos los cursos sembrados. Nunca lanza: cada error queda en el log. */
export async function ordenarCapacitacionesReimportadas(db, { now = new Date(), log = () => {} } = {}) {
  const sembrados = await many(
    db,
    `SELECT p.clave, p.course_id
       FROM aula_paquetes_sembrados p
      WHERE p.course_id IS NOT NULL AND p.sembrado_at IS NOT NULL AND position('@' in p.clave) = 0
        AND NOT EXISTS (
          SELECT 1 FROM aula_paquetes_sembrados r WHERE r.clave = p.clave || '@reemplazo' AND r.sembrado_at IS NOT NULL
        )
      ORDER BY p.clave`,
    [],
  );
  const hechos = [];
  for (const s of sembrados) {
    try {
      const nuevo = await versionReimportada(db, Number(s.course_id));
      if (!nuevo) continue;
      const r = await reemplazarCurso(db, Number(s.course_id), Number(nuevo.id), { now });
      await db.query(
        `INSERT INTO aula_paquetes_sembrados (clave, course_id, sembrado_at, error, updated_at)
         VALUES ($1, $2, $3, NULL, $3)
         ON CONFLICT (clave) DO UPDATE SET course_id = EXCLUDED.course_id, sembrado_at = EXCLUDED.sembrado_at, error = NULL, updated_at = EXCLUDED.updated_at`,
        [`${s.clave}@reemplazo`, Number(nuevo.id), now],
      );
      const hecho = { clave: s.clave, sembrado: Number(s.course_id), vigente: Number(nuevo.id), ...r };
      hechos.push(hecho);
      log({ msg: 'Capacitación reimportada: queda una sola vigente', ...hecho });
    } catch (error) {
      log({ level: 'error', msg: 'No se pudo ordenar una capacitación reimportada', clave: s.clave, error: error.message });
    }
  }
  return hechos;
}

/**
 * Al publicar `courseId`: si es un curso de empresa importado desde un
 * paquete, reemplaza a los publicados antes con el mismo título en la misma
 * empresa. Devuelve los cursos que archivó.
 */
export async function reemplazarAnterioresAlPublicar(db, courseId, { now = new Date() } = {}) {
  const nuevo = await one(
    db,
    `SELECT id, kind, company_id, title, status FROM aula_courses WHERE id = $1 AND deleted_at IS NULL`,
    [courseId],
  );
  if (!nuevo || nuevo.kind !== 'empresa' || nuevo.status !== 'publicado' || !nuevo.company_id) return [];
  const importado = await one(
    db,
    `SELECT 1 AS si FROM aula_audit_log WHERE action = 'curso.importar' AND entity_type = 'curso' AND entity_id = $1 LIMIT 1`,
    [courseId],
  );
  if (!importado) return [];
  const anteriores = await many(
    db,
    `SELECT id, title FROM aula_courses
      WHERE id < $1 AND kind = 'empresa' AND company_id = $2 AND deleted_at IS NULL
        AND status = 'publicado' AND lower(btrim(title)) = lower(btrim($3))
      ORDER BY id`,
    [courseId, nuevo.company_id, nuevo.title],
  );
  const hechos = [];
  for (const viejo of anteriores) {
    const r = await reemplazarCurso(db, Number(viejo.id), Number(courseId), { now });
    hechos.push({ id: Number(viejo.id), title: viejo.title, ...r });
  }
  return hechos;
}
