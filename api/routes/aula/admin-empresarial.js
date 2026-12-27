/**
 * Capacitación empresarial: cómo va cada empresa cliente.
 *
 *  GET /api/aula/admin/empresarial               una fila por empresa
 *  GET /api/aula/admin/empresarial/:id           cursos y personas de una
 *  GET /api/aula/admin/empresarial/:id/equipo.csv  el equipo, para enviar
 *
 * Solo lee. El avance sale de `aula_enrollments` y el estado de la vista
 * `aula_enrollments_v`, que es la fuente del resto del panel. Un curso
 * privado es `kind = 'empresa'` y nunca sale del aula de su empresa.
 */
import express from 'express';
import { many, one } from '../../lib/aula/db.js';
import { id as idField, notFound, oneOf, route, str } from '../../lib/aula/http.js';
import {
  answerRequest, createMaterial, deleteMaterial, listMaterials, listRequests,
  publicMaterial, publicRequest, updateMaterial,
} from '../../lib/aula/materiales.js';
import { audit } from '../../lib/aula/audit.js';
import { clientIp } from '../../lib/aula/security.js';

/** Agregados de avance de un conjunto de inscripciones. */
const AGREGADOS = `
  count(e.id)::int AS inscripciones,
  count(*) FILTER (WHERE e.progress_status = 'completado')::int AS completados,
  count(*) FILTER (WHERE e.progress_status IN ('en_progreso', 'pendiente_revision'))::int AS en_progreso,
  count(*) FILTER (WHERE e.progress_status = 'no_iniciado')::int AS sin_iniciar,
  count(*) FILTER (WHERE e.due_at IS NOT NULL AND e.due_at < now() AND e.progress_status <> 'completado')::int AS atrasados,
  COALESCE(round(avg(e.progress_pct), 1), 0)::float AS avance,
  max(e.last_access_at) AS ultima_actividad`;

const csvCell = (v) => {
  const s = v === null || v === undefined ? '' : String(v);
  return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export function adminEmpresarialRouter() {
  const router = express.Router();

  /** Una fila por empresa, con su equipo y su avance. */
  router.get('/', route(async (req, res) => {
    const { db } = req.aula;
    const q = String(req.query.q || '').trim();
    const items = await many(db, `
      SELECT c.id, c.name, c.status, c.contact_name, c.contact_email,
             (SELECT count(*)::int FROM aula_users u
               WHERE u.company_id = c.id AND u.deleted_at IS NULL AND u.role = 'participant') AS personas,
             (SELECT count(*)::int FROM aula_courses k
               WHERE k.company_id = c.id AND k.deleted_at IS NULL AND k.kind = 'empresa') AS cursos_privados,
             (SELECT count(*)::int FROM aula_courses k
               WHERE k.company_id = c.id AND k.deleted_at IS NULL AND k.kind = 'empresa' AND k.status = 'publicado') AS cursos_publicados,
             (SELECT count(*)::int FROM aula_certificates ce
                JOIN aula_enrollments en ON en.id = ce.enrollment_id
                JOIN aula_users u2 ON u2.id = en.user_id
               WHERE u2.company_id = c.id AND ce.status = 'emitido') AS certificados,
             ${AGREGADOS}
        FROM aula_companies c
        LEFT JOIN aula_users u ON u.company_id = c.id AND u.deleted_at IS NULL AND u.role = 'participant'
        LEFT JOIN aula_enrollments e ON e.user_id = u.id AND e.withdrawn_at IS NULL
       WHERE c.deleted_at IS NULL ${q ? 'AND c.name ILIKE $1' : ''}
       GROUP BY c.id
       ORDER BY lower(c.name)`, q ? [`%${q}%`] : []);
    res.json({ items });
  }));

  // ── Solicitudes de material ───────────────────────────────

  router.get('/solicitudes-material', route(async (req, res) => {
    const rows = await listRequests(req.aula.db, {
      companyId: req.query.companyId ? idField(req.query.companyId, 'companyId', 'La empresa') : null,
      status: req.query.status ? oneOf(req.query.status, 'status', 'El estado', ['nueva', 'en_proceso', 'entregada', 'rechazada']) : null,
    });
    res.json({ items: rows.map(publicRequest) });
  }));

  router.patch('/solicitudes-material/:requestId', route(async (req, res) => {
    const requestId = idField(req.params.requestId, 'requestId', 'La solicitud');
    const row = await answerRequest(req.aula.db, requestId, {
      status: req.body?.status,
      response: str(req.body?.response, 'response', 'La respuesta', { max: 1200, optional: true }),
    }, { actor: req.aula.user, now: req.aula.now });
    await audit(req.aula.db, {
      actor: req.aula.user, action: 'material.solicitud', entityType: 'solicitud_material', entityId: row.id,
      companyId: row.companyId, summary: `Solicitud de material marcada como ${row.status}`, ip: clientIp(req),
    });
    res.json(row);
  }));

  /** Una empresa: sus cursos y su equipo. */
  router.get('/:id', route(async (req, res) => {
    const { db } = req.aula;
    const id = Number(req.params.id);
    const empresa = await one(db,
      `SELECT id, name, status, contact_name, contact_email, contact_phone
         FROM aula_companies WHERE id = $1 AND deleted_at IS NULL`, [id]);
    if (!empresa) throw notFound('No encontramos esa empresa.');

    const cursos = await many(db, `
      SELECT k.id, k.title, k.kind, k.status, ${AGREGADOS}
        FROM aula_courses k
        LEFT JOIN aula_enrollments e ON e.course_id = k.id AND e.withdrawn_at IS NULL
         AND e.user_id IN (SELECT id FROM aula_users WHERE company_id = $1 AND deleted_at IS NULL)
       WHERE k.deleted_at IS NULL
         AND (k.company_id = $1 OR EXISTS (
               SELECT 1 FROM aula_enrollments e2
                 JOIN aula_users u2 ON u2.id = e2.user_id
                WHERE e2.course_id = k.id AND e2.withdrawn_at IS NULL AND u2.company_id = $1))
       GROUP BY k.id
       ORDER BY k.kind DESC, lower(k.title)`, [id]);

    const personas = await many(db, `
      SELECT u.id, u.first_name, u.last_name, u.email, u.job_title, u.status, u.last_login_at,
             (SELECT string_agg(g.name, ', ' ORDER BY g.name) FROM aula_group_members m
                JOIN aula_groups g ON g.id = m.group_id AND g.deleted_at IS NULL
               WHERE m.user_id = u.id AND m.removed_at IS NULL) AS grupos,
             ${AGREGADOS}
        FROM aula_users u
        LEFT JOIN aula_enrollments e ON e.user_id = u.id AND e.withdrawn_at IS NULL
       WHERE u.company_id = $1 AND u.deleted_at IS NULL AND u.role = 'participant'
       GROUP BY u.id
       ORDER BY lower(u.first_name), lower(u.last_name)`, [id]);

    res.json({ empresa, cursos, personas });
  }));

  /** El equipo de una empresa, inscripción por inscripción. */
  router.get('/:id/equipo.csv', route(async (req, res) => {
    const { db } = req.aula;
    const id = Number(req.params.id);
    const empresa = await one(db, 'SELECT id, name FROM aula_companies WHERE id = $1 AND deleted_at IS NULL', [id]);
    if (!empresa) throw notFound('No encontramos esa empresa.');
    const filas = await many(db, `
      SELECT u.first_name, u.last_name, u.email, u.job_title, k.title AS curso, k.kind,
             e.progress_status, e.progress_pct, e.assigned_at, e.due_at, e.completed_at, e.last_access_at,
             ce.status AS certificado
        FROM aula_users u
        JOIN aula_enrollments e ON e.user_id = u.id AND e.withdrawn_at IS NULL
        JOIN aula_courses k ON k.id = e.course_id
        LEFT JOIN aula_certificates ce ON ce.enrollment_id = e.id
       WHERE u.company_id = $1 AND u.deleted_at IS NULL
       ORDER BY lower(u.first_name), lower(k.title)`, [id]);
    const fecha = (v) => (v ? new Date(v).toISOString().slice(0, 10) : '');
    const cabecera = ['Nombre', 'Apellido', 'Correo', 'Cargo', 'Curso', 'Tipo', 'Estado', 'Avance', 'Asignado', 'Fecha límite', 'Completado', 'Último acceso', 'Certificado'];
    const lineas = [cabecera.join(';')].concat(filas.map((f) => [
      f.first_name, f.last_name, f.email, f.job_title, f.curso,
      f.kind === 'empresa' ? 'Privado' : 'Edvanta',
      f.progress_status, `${Number(f.progress_pct || 0)} %`,
      fecha(f.assigned_at), fecha(f.due_at), fecha(f.completed_at), fecha(f.last_access_at),
      f.certificado || '',
    ].map(csvCell).join(';')));
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="equipo-${empresa.id}-${new Date().toISOString().slice(0, 10)}.csv"`);
    res.send(`\uFEFF${lineas.join('\n')}\n`);
  }));

  // ── Materiales de campo ───────────────────────────────────

  const empresaDe = async (req) => {
    const id = idField(req.params.id, 'id', 'La empresa');
    const row = await one(req.aula.db, 'SELECT id, name FROM aula_companies WHERE id = $1 AND deleted_at IS NULL', [id]);
    if (!row) throw notFound('No encontramos esa empresa.');
    return row;
  };

  router.get('/:id/materiales', route(async (req, res) => {
    const empresa = await empresaDe(req);
    const rows = await listMaterials(req.aula.db, empresa.id, { status: req.query.status || null });
    res.json({ items: rows.map((r) => publicMaterial(r, { admin: true })) });
  }));

  router.post('/:id/materiales', route(async (req, res) => {
    const empresa = await empresaDe(req);
    const row = await createMaterial(req.aula.db, empresa.id, req.body, { actor: req.aula.user });
    await audit(req.aula.db, {
      actor: req.aula.user, action: 'material.crear', entityType: 'material', entityId: row.id,
      companyId: empresa.id, summary: `Material «${row.title}» creado para ${empresa.name}`, ip: clientIp(req),
    });
    res.status(201).json(publicMaterial(row, { admin: true }));
  }));

  router.patch('/materiales/:materialId', route(async (req, res) => {
    const materialId = idField(req.params.materialId, 'materialId', 'El material');
    const row = await updateMaterial(req.aula.db, materialId, req.body);
    await audit(req.aula.db, {
      actor: req.aula.user, action: 'material.editar', entityType: 'material', entityId: row.id,
      companyId: row.company_id, summary: `Material «${row.title}» actualizado`, ip: clientIp(req),
    });
    res.json(publicMaterial(row, { admin: true }));
  }));

  router.delete('/materiales/:materialId', route(async (req, res) => {
    const materialId = idField(req.params.materialId, 'materialId', 'El material');
    await deleteMaterial(req.aula.db, materialId);
    await audit(req.aula.db, {
      actor: req.aula.user, action: 'material.eliminar', entityType: 'material', entityId: materialId,
      summary: 'Material de campo retirado', ip: clientIp(req),
    });
    res.json({ ok: true });
  }));

  return router;
}
