/**
 * Edvanta Docs · quién puede abrir y cambiar qué.
 *
 * - `admin`: todos los cursos del Aula (los ya publicados incluidos).
 * - `redactor`: solo los cursos que tiene asignados (como redactor o como
 *   revisor). Lo demás no existe para él: responde 404, no 403, para no
 *   revelar qué cursos hay.
 * - Revisor (asignación `revisor`): lo del redactor en ese curso, más
 *   aprobar o devolver clases.
 *
 * Contrato: docs/docs-edvanta/CONTRATO.md, puntos 2 y 4.
 */
import { one } from './db.js';
import { conflict, forbidden, notFound } from './http.js';

export const esAdmin = (user) => user?.role === 'admin';

/** «Nombre Apellido» de una fila con first_name/last_name (o con prefijo). */
export function nombreDe(row, prefix = '') {
  if (!row) return '';
  const first = row[`${prefix}first_name`] ?? '';
  const last = row[`${prefix}last_name`] ?? '';
  return `${first} ${last}`.trim() || row[`${prefix}email`] || '';
}

/** `{ id, nombre }` de quien hizo algo, o null. */
export function personaDe(row, prefix) {
  const id = row?.[`${prefix}id`];
  if (!id) return null;
  return { id, nombre: nombreDe(row, prefix) };
}

const ROLES_SQL = `
  EXISTS (SELECT 1 FROM aula_docs_asignaciones a WHERE a.course_id = c.id AND a.user_id = $2 AND a.rol = 'redactor') AS es_redactor,
  EXISTS (SELECT 1 FROM aula_docs_asignaciones a WHERE a.course_id = c.id AND a.user_id = $2 AND a.rol = 'revisor') AS es_revisor`;

/** Permisos sobre un curso según el rol de la persona y sus asignaciones. */
export function permisosDeCurso(user, roles, course) {
  const admin = esAdmin(user);
  const asignado = admin || roles.redactor || roles.revisor;
  const abierto = course.status !== 'archivado';
  return {
    editar: asignado && abierto,
    estructura: asignado && abierto,
    enviar: asignado && abierto,
    asignar: admin,
    aprobar: (admin || roles.revisor) && abierto,
    publicar: admin && abierto,
  };
}

function conAcceso(user, row, mensaje) {
  if (!row) throw notFound(mensaje);
  const roles = { redactor: Boolean(row.es_redactor), revisor: Boolean(row.es_revisor) };
  if (!esAdmin(user) && !roles.redactor && !roles.revisor) throw notFound(mensaje);
  const course = {
    id: row.course_id, title: row.course_title, status: row.course_status,
    companyId: row.company_id, currentVersionId: row.current_version_id, kind: row.course_kind,
  };
  return { row, course, roles, permisos: permisosDeCurso(user, roles, course) };
}

const CURSO_NO_ENCONTRADO = 'No encontramos ese curso o no lo tienes asignado.';
const UNIDAD_NO_ENCONTRADA = 'No encontramos esa unidad o su curso no lo tienes asignado.';
const CLASE_NO_ENCONTRADA = 'No encontramos esa clase o su curso no lo tienes asignado.';

/** Un curso que la persona puede abrir en Docs. */
export async function cursoConAcceso(db, user, courseId) {
  const row = await one(
    db,
    `SELECT c.id AS course_id, c.title AS course_title, c.status AS course_status, c.company_id,
            c.current_version_id, c.kind AS course_kind, ${ROLES_SQL}
       FROM aula_courses c
      WHERE c.id = $1 AND c.deleted_at IS NULL`,
    [courseId, user.id],
  );
  return conAcceso(user, row, CURSO_NO_ENCONTRADO);
}

/** Una unidad (módulo) cuyo curso la persona puede abrir. */
export async function unidadConAcceso(db, user, moduleId) {
  const row = await one(
    db,
    `SELECT m.id, m.title, m.description, m.sort_order,
            c.id AS course_id, c.title AS course_title, c.status AS course_status, c.company_id,
            c.current_version_id, c.kind AS course_kind, ${ROLES_SQL}
       FROM aula_modules m
       JOIN aula_courses c ON c.id = m.course_id AND c.deleted_at IS NULL
      WHERE m.id = $1 AND m.deleted_at IS NULL`,
    [moduleId, user.id],
  );
  return conAcceso(user, row, UNIDAD_NO_ENCONTRADA);
}

/** Una clase cuyo curso la persona puede abrir (con su unidad y su curso). */
export async function claseConAcceso(db, user, lessonId) {
  const row = await one(
    db,
    `SELECT l.id, l.title, l.subtitle, l.duration_minutes, l.module_id, l.sort_order, l.updated_at,
            m.title AS module_title,
            c.id AS course_id, c.title AS course_title, c.status AS course_status, c.company_id,
            c.current_version_id, c.kind AS course_kind, ${ROLES_SQL}
       FROM aula_lessons l
       JOIN aula_modules m ON m.id = l.module_id AND m.deleted_at IS NULL
       JOIN aula_courses c ON c.id = l.course_id AND c.deleted_at IS NULL
      WHERE l.id = $1 AND l.deleted_at IS NULL`,
    [lessonId, user.id],
  );
  return conAcceso(user, row, CLASE_NO_ENCONTRADA);
}

/** Lanza si no se puede escribir en el curso (archivado o sin permiso). */
export function exigir(acceso, permiso, mensaje) {
  if (acceso.course.status === 'archivado') {
    throw conflict('El curso está archivado. Pídele a la administración que lo restaure para editarlo.');
  }
  if (!acceso.permisos[permiso]) throw forbidden(mensaje || 'No tienes permiso para hacer esto en este curso.');
}

/** Solo la administración. */
export function soloAdmin(user, mensaje = 'Esto lo hace la administración de Edvanta.') {
  if (!esAdmin(user)) throw forbidden(mensaje);
}

/**
 * ¿Lo que se va a borrar está en la versión publicada? Entonces solo lo
 * borra la administración (lo están viendo participantes).
 */
export async function exigirBorrable(db, user, acceso, { lessonIds = [], moduleId = null }) {
  if (esAdmin(user) || !acceso.course.currentVersionId) return;
  const v = await one(db, 'SELECT snapshot FROM aula_course_versions WHERE id = $1', [acceso.course.currentVersionId]);
  const modules = v?.snapshot?.modules || [];
  const publicadas = new Set(modules.flatMap((m) => (m.lessons || []).map((l) => l.id)));
  const enVersion = (moduleId && modules.some((m) => m.id === moduleId)) || lessonIds.some((id) => publicadas.has(id));
  if (enVersion) {
    throw forbidden('Esto ya está publicado en el Aula y lo están viendo participantes. Solo la administración puede borrarlo.');
  }
}
