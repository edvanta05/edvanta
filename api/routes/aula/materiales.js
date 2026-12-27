/** Materiales de campo del equipo de una empresa (/me/materiales). Su administración está en empresarial.js. */
import express from 'express';
import { materialesPara, misPedidos, pedirMaterial } from '../../lib/aula/materiales.js';
import { route } from '../../lib/aula/http.js';

export function materialesRouter() {
  const router = express.Router();
  router.get('/', route(async (req, res) => {
    res.json(await materialesPara(req.aula.db, req.aula.user, { now: req.aula.now }));
  }));
  router.get('/solicitudes', route(async (req, res) => res.json(await misPedidos(req.aula.db, req.aula.user))));
  router.post('/solicitudes', route(async (req, res) => {
    res.status(201).json(await pedirMaterial(req.aula.db, req.aula.user, req.body || {}, { now: req.aula.now }));
  }));
  return router;
}
