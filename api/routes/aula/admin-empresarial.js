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
import {
  cursosDeEmpresa, empresaOFalla, equipoCsv, equipoDeEmpresa, resumenDeEmpresas,
} from '../../lib/aula/empresarial.js';
import { id as idField, oneOf, route, str } from '../../lib/aula/http.js';
import {
  answerRequest, createMaterial, deleteMaterial, listMaterials, listRequests,
  publicMaterial, publicRequest, updateMaterial,
} from '../../lib/aula/materiales.js';
import { audit } from '../../lib/aula/audit.js';
import { clientIp } from '../../lib/aula/security.js';

export function adminEmpresarialRouter() {
  const router = express.Router();

  /** Una fila por empresa, con su equipo y su avance. */
  router.get('/', route(async (req, res) => {
    const items = await resumenDeEmpresas(req.aula.db, { q: String(req.query.q || '').trim() || null });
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
    const empresa = await empresaOFalla(db, Number(req.params.id));
    res.json({
      empresa,
      cursos: await cursosDeEmpresa(db, empresa.id),
      personas: await equipoDeEmpresa(db, empresa.id),
    });
  }));

  /** El equipo de una empresa, inscripción por inscripción. */
  router.get('/:id/equipo.csv', route(async (req, res) => {
    const empresa = await empresaOFalla(req.aula.db, Number(req.params.id));
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="equipo-${empresa.id}-${new Date().toISOString().slice(0, 10)}.csv"`);
    res.send(await equipoCsv(req.aula.db, empresa.id));
  }));

  // ── Materiales de campo ───────────────────────────────────

  const empresaDe = (req) => empresaOFalla(req.aula.db, idField(req.params.id, 'id', 'La empresa'));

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
