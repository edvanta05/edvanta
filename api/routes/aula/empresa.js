/**
 * El panel de la empresa cliente.
 *
 *  GET   /api/aula/empresa                     su resumen, su equipo y sus cursos
 *  GET   /api/aula/empresa/equipo.csv          el equipo, para la dirección
 *  GET   /api/aula/empresa/materiales          su material de campo
 *  GET   /api/aula/empresa/solicitudes         lo que pide su gente
 *  PATCH /api/aula/empresa/solicitudes/:id     responderle a su gente
 *
 * Quien entra aquí administra la capacitación de **una** empresa. Todas las
 * consultas salen de su `company_id`, nunca de un parámetro: no hay forma de
 * pedir los datos de otra empresa cambiando un número en la dirección.
 *
 * Es un panel de lectura y de respuesta. Crear cursos, inscribir gente y
 * publicar material sigue siendo de Edvanta: el cliente ve y pide.
 */
import express from 'express';
import {
  cursosDeEmpresa, empresaOFalla, equipoCsv, equipoDeEmpresa, resumenDeEmpresas,
} from '../../lib/aula/empresarial.js';
import { listMaterials, listRequests, publicMaterial, publicRequest, answerRequest } from '../../lib/aula/materiales.js';
import { id as idField, route, str } from '../../lib/aula/http.js';
import { audit } from '../../lib/aula/audit.js';
import { clientIp } from '../../lib/aula/security.js';

export function empresaRouter() {
  const router = express.Router();

  /** Su empresa, siempre la de su cuenta. */
  const miEmpresa = (req) => req.aula.user.companyId;

  router.get('/', route(async (req, res) => {
    const { db } = req.aula;
    const companyId = miEmpresa(req);
    const [resumen] = await resumenDeEmpresas(db, { companyId });
    const empresa = await empresaOFalla(db, companyId);
    res.json({
      empresa: { id: empresa.id, name: empresa.name, status: empresa.status },
      resumen: resumen || null,
      cursos: await cursosDeEmpresa(db, companyId),
      personas: await equipoDeEmpresa(db, companyId),
    });
  }));

  router.get('/equipo.csv', route(async (req, res) => {
    const companyId = miEmpresa(req);
    const empresa = await empresaOFalla(req.aula.db, companyId);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="equipo-${empresa.id}-${new Date().toISOString().slice(0, 10)}.csv"`);
    res.send(await equipoCsv(req.aula.db, companyId));
  }));

  router.get('/materiales', route(async (req, res) => {
    const rows = await listMaterials(req.aula.db, miEmpresa(req), { soloPublicados: true });
    res.json({ items: rows.map((r) => publicMaterial(r)) });
  }));

  router.get('/solicitudes', route(async (req, res) => {
    const rows = await listRequests(req.aula.db, { companyId: miEmpresa(req) });
    res.json({ items: rows.map(publicRequest) });
  }));

  /** Responder a su propia gente: el estado y una nota. */
  router.patch('/solicitudes/:id', route(async (req, res) => {
    const { db } = req.aula;
    const companyId = miEmpresa(req);
    const requestId = idField(req.params.id, 'id', 'La solicitud');
    const mias = await listRequests(db, { companyId });
    if (!mias.some((r) => Number(r.id) === requestId)) {
      // Misma respuesta que si no existiera: no se puede averiguar qué hay en otras empresas.
      res.status(404).json({ error: { code: 'no_encontrado', message: 'No encontramos esa solicitud.' } });
      return;
    }
    const row = await answerRequest(db, requestId, {
      status: req.body?.status,
      response: str(req.body?.response, 'response', 'La respuesta', { max: 1200, optional: true }),
    }, { actor: req.aula.user, now: req.aula.now });
    await audit(db, {
      actor: req.aula.user, action: 'material.solicitud', entityType: 'solicitud_material', entityId: row.id,
      companyId, summary: `Solicitud de material marcada como ${row.status} por la empresa`, ip: clientIp(req),
    });
    res.json(row);
  }));

  return router;
}
