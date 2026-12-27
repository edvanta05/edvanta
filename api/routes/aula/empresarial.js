/** Capacitación empresarial (/admin/empresarial): avance de cada empresa, sus materiales de campo y los pedidos de su equipo. */
import express from 'express';
import { detalleEmpresa, equipoCsv, listarEmpresas } from '../../lib/aula/empresarial.js';
import {
  crearPieza, editarPieza, eliminarPieza, listarPedidos, listarPiezas, responderPedido,
} from '../../lib/aula/materiales.js';
import { id as idField, route } from '../../lib/aula/http.js';
import { actorOf } from './middleware.js';

export function adminEmpresarialRouter() {
  const router = express.Router();
  const ctx = (req) => ({ actor: actorOf(req), ip: req.aula.ip, now: req.aula.now });
  const empresa = (req) => idField(req.params.id, 'id', 'La empresa');
  const pieza = (req) => idField(req.params.pieza, 'pieza', 'La pieza');

  router.get('/', route(async (req, res) => res.json(await listarEmpresas(req.aula.db, req.query, ctx(req)))));

  // Antes de /:id, para que no se lea como una empresa.
  router.get('/solicitudes-material', route(async (req, res) => res.json(await listarPedidos(req.aula.db, req.query))));
  router.patch('/solicitudes-material/:id', route(async (req, res) => {
    res.json(await responderPedido(req.aula.db, idField(req.params.id), req.body || {}, ctx(req)));
  }));

  router.get('/:id', route(async (req, res) => res.json(await detalleEmpresa(req.aula.db, empresa(req), ctx(req)))));
  router.get('/:id/equipo.csv', route(async (req, res) => {
    const csv = await equipoCsv(req.aula.db, empresa(req), ctx(req));
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="equipo-de-la-empresa.csv"');
    // Marca para que Excel reconozca las tildes.
    res.send(`\uFEFF${csv}`);
  }));

  router.get('/:id/materiales', route(async (req, res) => res.json(await listarPiezas(req.aula.db, empresa(req), ctx(req)))));
  router.post('/:id/materiales', route(async (req, res) => {
    res.status(201).json(await crearPieza(req.aula.db, empresa(req), req.body || {}, ctx(req)));
  }));
  router.put('/:id/materiales/:pieza', route(async (req, res) => {
    res.json(await editarPieza(req.aula.db, empresa(req), pieza(req), req.body || {}, ctx(req)));
  }));
  router.delete('/:id/materiales/:pieza', route(async (req, res) => {
    await eliminarPieza(req.aula.db, empresa(req), pieza(req), ctx(req));
    res.json({ ok: true });
  }));
  return router;
}
