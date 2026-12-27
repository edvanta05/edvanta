/**
 * Capacitación empresarial, vista de Edvanta: cómo va cada empresa cliente,
 * con sus cursos y su equipo. Solo para administración: suma todo lo que
 * estudia el equipo, privado o abierto.
 */
import { many, one } from './db.js';
import { bogotaYmd, notFound, str } from './http.js';
import { audit } from './audit.js';

/** Inscripciones vigentes `e` de las personas `u` de una empresa. */
const INSCRIPCIONES = `aula_users u
  JOIN aula_enrollments e ON e.user_id = u.id AND e.withdrawn_at IS NULL
  JOIN aula_courses c ON c.id = e.course_id AND c.deleted_at IS NULL`;
/** Atrasada: pasó su fecha límite sin completarse. $1 es siempre «ahora». */
const ATRASADA = "e.due_at < $1 AND e.progress_status <> 'completado'";
const CIFRAS = `count(e.id)::int AS inscripciones,
  count(e.id) FILTER (WHERE e.progress_status = 'completado')::int AS completados,
  count(e.id) FILTER (WHERE ${ATRASADA})::int AS atrasados,
  coalesce(round(avg(e.progress_pct), 1), 0)::float8 AS avance`;

export async function listarEmpresas(db, { q } = {}, { now = new Date() } = {}) {
  const texto = str(q, 'q', 'La búsqueda', { max: 120, optional: true });
  const items = await many(
    db,
    `SELECT co.id, co.name, co.status, co.contact_name, co.contact_email,
            (SELECT count(*)::int FROM aula_users p WHERE p.company_id = co.id AND p.deleted_at IS NULL) AS personas,
            (SELECT count(*)::int FROM aula_courses k WHERE k.company_id = co.id AND k.deleted_at IS NULL) AS cursos_privados,
            (SELECT count(*)::int FROM aula_courses k WHERE k.company_id = co.id AND k.deleted_at IS NULL AND k.status = 'publicado') AS cursos_publicados,
            n.*
       FROM aula_companies co
       CROSS JOIN LATERAL (
         SELECT ${CIFRAS}, max(e.last_access_at) AS ultimo_ingreso
           FROM ${INSCRIPCIONES} WHERE u.company_id = co.id AND u.deleted_at IS NULL) n
      WHERE co.deleted_at IS NULL AND ($2::text IS NULL OR strpos(lower(co.name), lower($2)) > 0)
      ORDER BY (co.status = 'activa') DESC, lower(co.name), co.id LIMIT 500`,
    [now, texto],
  );
  return { items };
}

export async function empresaPorId(db, id) {
  const co = await one(
    db,
    'SELECT id, name, status, contact_name, contact_email, contact_phone FROM aula_companies WHERE id = $1 AND deleted_at IS NULL',
    [id],
  );
  if (!co) throw notFound('No encontramos esa empresa.');
  return co;
}

export async function detalleEmpresa(db, id, { now = new Date() } = {}) {
  const empresa = await empresaPorId(db, id);
  // Los privados salen aunque nadie esté inscrito; los demás, si alguien del equipo los toma.
  const cursos = await many(
    db,
    `SELECT c.id, c.title, c.kind, c.status, ${CIFRAS}
       FROM aula_courses c
       LEFT JOIN (aula_enrollments e JOIN aula_users u ON u.id = e.user_id AND u.company_id = $2 AND u.deleted_at IS NULL)
         ON e.course_id = c.id AND e.withdrawn_at IS NULL
      WHERE c.deleted_at IS NULL AND (c.company_id = $2 OR e.id IS NOT NULL)
      GROUP BY c.id ORDER BY (c.company_id IS NOT DISTINCT FROM $2) DESC, lower(c.title), c.id`,
    [now, id],
  );
  const personas = await many(
    db,
    `SELECT u.id, btrim(u.first_name || ' ' || u.last_name) AS nombre, u.email, u.job_title, u.status, ${CIFRAS},
            max(e.last_access_at) AS ultimo_ingreso
       FROM aula_users u
       LEFT JOIN (aula_enrollments e JOIN aula_courses c ON c.id = e.course_id AND c.deleted_at IS NULL)
         ON e.user_id = u.id AND e.withdrawn_at IS NULL
      WHERE u.company_id = $2 AND u.deleted_at IS NULL
      GROUP BY u.id ORDER BY lower(u.first_name), lower(u.last_name), u.id`,
    [now, id],
  );
  return { empresa, cursos, personas };
}

/**
 * Celda de CSV. Los nombres y cargos los escribe cada persona: un texto que
 * empieza por = + - @ lleva un apóstrofo para que Excel no lo ejecute.
 */
function celda(valor) {
  let t = String(valor ?? '');
  if (typeof valor === 'string' && /^[=+\-@\t\r]/.test(t)) t = `'${t}`;
  return /[";\r\n]/.test(t) ? `"${t.replaceAll('"', '""')}"` : t;
}
const dia = (v) => (v ? bogotaYmd(v) : '');
const ESTADO = {
  no_iniciado: 'No iniciado', en_progreso: 'En progreso', pendiente_revision: 'Pendiente de revisión',
  completado: 'Completado', no_aprobado: 'No aprobado',
};

/** Una fila por inscripción. La descarga queda en la bitácora. */
export async function equipoCsv(db, id, { actor, ip, now = new Date() }) {
  const co = await empresaPorId(db, id);
  const filas = await many(
    db,
    `SELECT u.first_name, u.last_name, u.email, u.job_title, c.title, c.kind, e.progress_status, e.progress_pct,
            e.assigned_at, e.due_at, e.last_access_at, e.completed_at, (${ATRASADA}) AS atrasada
       FROM ${INSCRIPCIONES}
      WHERE u.company_id = $2 AND u.deleted_at IS NULL
      ORDER BY lower(u.first_name), lower(u.last_name), u.id, lower(c.title), c.id`,
    [now, id],
  );
  const columnas = [
    ['Nombre', (r) => r.first_name], ['Apellido', (r) => r.last_name], ['Correo', (r) => r.email], ['Cargo', (r) => r.job_title],
    ['Curso', (r) => r.title], ['Tipo de curso', (r) => (r.kind === 'empresa' ? 'Privado' : 'Abierto')],
    ['Estado', (r) => ESTADO[r.progress_status]], ['Avance (%)', (r) => Math.round(Number(r.progress_pct))],
    ['Atrasado', (r) => (r.atrasada ? 'Sí' : 'No')], ['Asignado', (r) => dia(r.assigned_at)], ['Fecha límite', (r) => dia(r.due_at)],
    ['Último ingreso', (r) => dia(r.last_access_at)], ['Completado', (r) => dia(r.completed_at)],
  ];
  await audit(db, {
    actor, ip, action: 'reporte.exportar', entityType: 'empresa', entityId: co.id, companyId: co.id,
    summary: `Equipo de «${co.name}» descargado (${filas.length} ${filas.length === 1 ? 'fila' : 'filas'}).`,
  });
  return [columnas.map(([t]) => t), ...filas.map((r) => columnas.map(([, de]) => de(r)))]
    .map((linea) => linea.map(celda).join(';')).join('\r\n');
}
