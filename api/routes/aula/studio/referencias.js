/** Biblioteca de referencias científicas (lib/aula/studio/referencias). */
import express from 'express';
import { badRequest, id as idField, route } from '../../../lib/aula/http.js';
import {
  archivarReferencia, buscarFuera, comprobarEnlaceDe, crearReferencia, declararVerificada, editarReferencia, fusionar, importarReferencia,
  listarReferencias, obtenerReferencia, repetidas, variasReferencias, verificarReferencia,
} from '../../../lib/aula/studio/referencias/biblioteca.js';
import { ORGANISMOS } from '../../../lib/aula/studio/referencias/organismos.js';
import { conPermiso } from '../../../lib/aula/studio/permisos.js';
import { actorOf } from '../middleware.js';

const param = (req) => idField(req.params.id, 'id', 'La referencia');

export default (deps) => {
  const router = express.Router();
  const ctx = (req) => ({ studio: req.studio, actor: actorOf(req), ip: req.aula.ip, now: req.aula.now, red: deps.studio });

  router.get('/', route(async (req, res) => res.json(await listarReferencias(req.aula.db, req.query))));
  router.get('/varias', route(async (req, res) => {
    const ids = [...new Set(String(req.query.ids || '').split(',').map(Number).filter((n) => Number.isSafeInteger(n) && n > 0))];
    if (ids.length > 500) throw badRequest('Pide como máximo 500 referencias.');
    res.json({ referencias: await variasReferencias(req.aula.db, ids) });
  }));
  router.get('/organismos', (_req, res) => res.json({ organismos: ORGANISMOS }));
  router.get('/buscar', conPermiso('referencias.editar'), route(async (req, res) => res.json({ resultados: await buscarFuera(req.aula.db, req.query.fuente, req.query.q, deps.studio) })));
  router.get('/repetidas', conPermiso('referencias.editar'), route(async (req, res) => res.json({ grupos: await repetidas(req.aula.db) })));
  router.post('/', route(async (req, res) => res.status(201).json(await crearReferencia(req.aula.db, req.body || {}, ctx(req)))));
  router.post('/importar', route(async (req, res) => { const r = await importarReferencia(req.aula.db, req.body || {}, ctx(req)); res.status(r.nueva ? 201 : 200).json(r); }));
  router.get('/:id', route(async (req, res) => res.json(await obtenerReferencia(req.aula.db, param(req), req.studio))));
  router.put('/:id', route(async (req, res) => res.json(await editarReferencia(req.aula.db, param(req), req.body || {}, ctx(req)))));
  router.post('/:id/verificar', route(async (req, res) => res.json(await verificarReferencia(req.aula.db, param(req), { aceptar: req.body?.aceptar === true }, ctx(req)))));
  router.post('/:id/declarar', route(async (req, res) => res.json(await declararVerificada(req.aula.db, param(req), req.body || {}, ctx(req)))));
  router.post('/:id/enlace', route(async (req, res) => res.json(await comprobarEnlaceDe(req.aula.db, param(req), ctx(req)))));
  router.post('/:id/fusionar', route(async (req, res) => res.json(await fusionar(req.aula.db, param(req), req.body?.otras, ctx(req)))));
  router.post('/:id/archivar', route(async (req, res) => res.json(await archivarReferencia(req.aula.db, param(req), req.body?.archivar !== false, ctx(req)))));
  return router;
};
