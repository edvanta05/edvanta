/** Agentes de IA de Studio (lib/aula/studio/ia). */
import express from 'express';
import { id as idField, route } from '../../../lib/aula/http.js';
import { many } from '../../../lib/aula/db.js';
import { catalogo } from '../../../lib/aula/studio/ia/agentes.js';
import { guardarAjustes, leerAjustes, verAjustes } from '../../../lib/aula/studio/ia/ajustes.js';
import { ALCANCES } from '../../../lib/aula/studio/ia/alcance.js';
import { MODELOS, proveedorDe } from '../../../lib/aula/studio/ia/proveedor.js';
import { itemsDeContenido, obtenerItem, resolverItem, resolverLote } from '../../../lib/aula/studio/ia/resolver.js';
import { cancelarTrabajo, crearTrabajo, listarItems, listarTrabajos, obtenerTrabajo, reanudarTrabajo, vistaPrevia } from '../../../lib/aula/studio/ia/trabajos.js';
import { conPermiso } from '../../../lib/aula/studio/permisos.js';
import { actorOf } from '../middleware.js';

const param = (req) => idField(req.params.id, 'id', 'El identificador');

export default (deps) => {
  const router = express.Router();
  const ctx = (req) => ({ studio: req.studio, actor: actorOf(req), ip: req.aula.ip, now: req.aula.now, inyectado: deps.studio?.ia });
  router.get('/ajustes', route(async (req, res) => res.json(await verAjustes(req.aula.db, ctx(req)))));
  router.put('/ajustes', route(async (req, res) => res.json(await guardarAjustes(req.aula.db, req.body || {}, ctx(req)))));

  router.use(conPermiso('ia.usar'));
  router.get('/agentes', route(async (req, res) => {
    const p = proveedorDe(deps.studio?.ia); const a = await leerAjustes(req.aula.db);
    // Con cursos asignados no hay artículos ni monografías que ofrecer.
    const categorias = req.studio.cursos ? [] : await many(req.aula.db, "SELECT categoria AS nombre, count(*)::int AS n FROM aula_studio_contenidos WHERE tipo = 'articulo' AND estado <> 'archivado' AND categoria IS NOT NULL GROUP BY 1 ORDER BY 1");
    res.json({ agentes: catalogo(), configurada: Boolean(p), simulado: Boolean(p?.simulado), encendida: process.env.STUDIO_IA !== 'apagado', modelo: MODELOS[a.modelo].nombre, alcances: ALCANCES, categorias });
  }));
  router.post('/vista-previa', route(async (req, res) => res.json(await vistaPrevia(req.aula.db, req.body || {}, ctx(req)))));
  router.get('/trabajos', route(async (req, res) => res.json(await listarTrabajos(req.aula.db, req.query, ctx(req)))));
  router.post('/trabajos', route(async (req, res) => res.status(201).json(await crearTrabajo(req.aula.db, req.body || {}, ctx(req)))));
  router.get('/trabajos/:id', route(async (req, res) => res.json(await obtenerTrabajo(req.aula.db, param(req), ctx(req)))));
  router.get('/trabajos/:id/items', route(async (req, res) => res.json(await listarItems(req.aula.db, param(req), req.query, ctx(req)))));
  router.post('/trabajos/:id/cancelar', route(async (req, res) => res.json(await cancelarTrabajo(req.aula.db, param(req), ctx(req)))));
  router.post('/trabajos/:id/reanudar', route(async (req, res) => res.json(await reanudarTrabajo(req.aula.db, param(req), req.body || {}, ctx(req)))));
  router.post('/trabajos/:id/resolver', route(async (req, res) => res.json(await resolverLote(req.aula.db, param(req), req.body || {}, ctx(req)))));
  router.get('/contenidos/:id', route(async (req, res) => res.json({ items: await itemsDeContenido(req.aula.db, param(req), ctx(req)) })));
  router.get('/items/:id', route(async (req, res) => res.json(await obtenerItem(req.aula.db, param(req), ctx(req)))));
  router.post('/items/:id/resolver', route(async (req, res) => res.json(await resolverItem(req.aula.db, param(req), req.body || {}, ctx(req)))));
  return router;
};
