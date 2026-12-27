/**
 * Lo que se lee de una empresa cliente: su equipo, sus cursos y su avance.
 *
 * Lo usan los dos paneles, y por eso vive aquí: el de Edvanta
 * (`/admin/empresarial`, todas las empresas) y el de la propia empresa
 * (`/empresa`, solo la suya). Una sola consulta, un solo significado de
 * «atrasado» y de «avance».
 */
import { many, one } from './db.js';
import { notFound } from './http.js';

/**
 * Qué inscripciones le corresponden a la empresa: las de sus cursos privados
 * y las que se asignaron a la empresa o a uno de sus grupos. Lo que alguien
 * estudia por su cuenta (o le asignaron a título personal) no aparece: es
 * información privada de esa persona, y puede hablar de su salud.
 * Pide los alias `e` (inscripción) y `u` (persona).
 */
const DE_LA_EMPRESA = `(
  EXISTS (SELECT 1 FROM aula_courses kp WHERE kp.id = e.course_id AND kp.company_id = u.company_id)
  OR EXISTS (SELECT 1 FROM aula_assignments a
              LEFT JOIN aula_groups ga ON ga.id = a.group_id
             WHERE a.course_id = e.course_id
               AND (a.company_id = u.company_id
                    OR (ga.company_id = u.company_id AND EXISTS (
                          SELECT 1 FROM aula_group_members gm WHERE gm.group_id = ga.id AND gm.user_id = u.id)))))`;

/** Agregados de avance de un conjunto de inscripciones. */
const AGREGADOS = `
  count(e.id)::int AS inscripciones,
  count(*) FILTER (WHERE e.progress_status = 'completado')::int AS completados,
  count(*) FILTER (WHERE e.progress_status IN ('en_progreso', 'pendiente_revision'))::int AS en_progreso,
  count(*) FILTER (WHERE e.progress_status = 'no_iniciado')::int AS sin_iniciar,
  count(*) FILTER (WHERE e.due_at IS NOT NULL AND e.due_at < now() AND e.progress_status <> 'completado')::int AS atrasados,
  COALESCE(round(avg(e.progress_pct), 1), 0)::float AS avance,
  max(e.last_access_at) AS ultima_actividad`;

export const csvCell = (v) => {
  let s = v === null || v === undefined ? '' : String(v);
  // Un nombre que empieza como fórmula no se ejecuta al abrirlo en Excel.
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};


export async function resumenDeEmpresas(db, { q = null, companyId = null } = {}) {
  const params = [];
  const filtros = ['c.deleted_at IS NULL'];
  if (q) { params.push(`%${q}%`); filtros.push(`c.name ILIKE $${params.length}`); }
  if (companyId) { params.push(companyId); filtros.push(`c.id = $${params.length}`); }
  return many(db, `
    SELECT c.id, c.name, c.status, c.contact_name, c.contact_email,
           (SELECT count(*)::int FROM aula_users u
             WHERE u.company_id = c.id AND u.deleted_at IS NULL AND u.role = 'participant') AS personas,
           (SELECT count(*)::int FROM aula_courses k
             WHERE k.company_id = c.id AND k.deleted_at IS NULL AND k.kind = 'empresa') AS cursos_privados,
           (SELECT count(*)::int FROM aula_courses k
             WHERE k.company_id = c.id AND k.deleted_at IS NULL AND k.kind = 'empresa' AND k.status = 'publicado') AS cursos_publicados,
           (SELECT count(*)::int FROM aula_certificates ce
              JOIN aula_enrollments e ON e.id = ce.enrollment_id
              JOIN aula_users u ON u.id = e.user_id
             WHERE u.company_id = c.id AND u.deleted_at IS NULL AND ce.status = 'emitido' AND ${DE_LA_EMPRESA}) AS certificados,
           ${AGREGADOS}
      FROM aula_companies c
      LEFT JOIN aula_users u ON u.company_id = c.id AND u.deleted_at IS NULL AND u.role = 'participant'
      LEFT JOIN aula_enrollments e ON e.user_id = u.id AND e.withdrawn_at IS NULL AND ${DE_LA_EMPRESA}
     WHERE ${filtros.join(' AND ')}
     GROUP BY c.id
     ORDER BY lower(c.name)`, params);
}

export async function empresaOFalla(db, id) {
  const empresa = await one(db,
    `SELECT id, name, status, contact_name, contact_email, contact_phone
       FROM aula_companies WHERE id = $1 AND deleted_at IS NULL`, [id]);
  if (!empresa) throw notFound('No encontramos esa empresa.');
  return empresa;
}

export async function cursosDeEmpresa(db, companyId) {
  return many(db, `
    SELECT k.id, k.title, k.kind, k.status, ${AGREGADOS}
      FROM aula_courses k
      LEFT JOIN aula_enrollments e ON e.course_id = k.id AND e.withdrawn_at IS NULL
       AND EXISTS (SELECT 1 FROM aula_users u
                    WHERE u.id = e.user_id AND u.company_id = $1 AND u.deleted_at IS NULL
                      AND u.role = 'participant' AND ${DE_LA_EMPRESA})
     WHERE k.deleted_at IS NULL
       AND (k.company_id = $1 OR EXISTS (
             SELECT 1 FROM aula_assignments a
               LEFT JOIN aula_groups g ON g.id = a.group_id
              WHERE a.course_id = k.id AND a.revoked_at IS NULL
                AND (a.company_id = $1 OR g.company_id = $1)))
     GROUP BY k.id
     ORDER BY k.kind DESC, lower(k.title)`, [companyId]);
}

export async function equipoDeEmpresa(db, companyId) {
  return many(db, `
    SELECT u.id, u.first_name, u.last_name, u.email, u.job_title, u.status, u.last_login_at,
           (SELECT string_agg(g.name, ', ' ORDER BY g.name) FROM aula_group_members m
              JOIN aula_groups g ON g.id = m.group_id AND g.deleted_at IS NULL
             WHERE m.user_id = u.id AND m.removed_at IS NULL) AS grupos,
           ${AGREGADOS}
      FROM aula_users u
      LEFT JOIN aula_enrollments e ON e.user_id = u.id AND e.withdrawn_at IS NULL AND ${DE_LA_EMPRESA}
     WHERE u.company_id = $1 AND u.deleted_at IS NULL AND u.role = 'participant'
     GROUP BY u.id
     ORDER BY lower(u.first_name), lower(u.last_name)`, [companyId]);
}

/** El equipo, inscripción por inscripción, para descargar. */
export async function equipoCsv(db, companyId) {
  const filas = await many(db, `
    SELECT u.first_name, u.last_name, u.email, u.job_title, k.title AS curso, k.kind,
           e.progress_status, e.progress_pct, e.assigned_at, e.due_at, e.completed_at, e.last_access_at,
           ce.status AS certificado
      FROM aula_users u
      JOIN aula_enrollments e ON e.user_id = u.id AND e.withdrawn_at IS NULL AND ${DE_LA_EMPRESA}
      JOIN aula_courses k ON k.id = e.course_id
      LEFT JOIN aula_certificates ce ON ce.enrollment_id = e.id
     WHERE u.company_id = $1 AND u.deleted_at IS NULL AND u.role = 'participant'
     ORDER BY lower(u.first_name), lower(k.title)`, [companyId]);
  const fecha = (v) => (v ? new Date(v).toISOString().slice(0, 10) : '');
  const cabecera = ['Nombre', 'Apellido', 'Correo', 'Cargo', 'Curso', 'Tipo', 'Estado', 'Avance', 'Asignado', 'Fecha límite', 'Completado', 'Último acceso', 'Certificado'];
  const lineas = [cabecera.join(';')].concat(filas.map((f) => [
    f.first_name, f.last_name, f.email, f.job_title, f.curso,
    f.kind === 'empresa' ? 'Privado' : 'Edvanta',
    f.progress_status, `${Number(f.progress_pct || 0)} %`,
    fecha(f.assigned_at), fecha(f.due_at), fecha(f.completed_at), fecha(f.last_access_at),
    f.certificado || '',
  ].map(csvCell).join(';')));
  return `\uFEFF${lineas.join('\n')}\n`;
}
