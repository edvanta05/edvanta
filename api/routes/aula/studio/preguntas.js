/**
 * /api/aula/studio/preguntas: banco de preguntas, evaluaciones y
 * actividades con rúbrica. Permisos y alcance por curso, en la librería.
 */
import express from 'express';
import { id as idField, oneOf, route } from '../../../lib/aula/http.js';
import {
  accionDeEvaluacion, crearActividad, crearEvaluacion, guardarActividad, guardarEvaluacion, listarEvaluaciones, obtenerActividad, obtenerEvaluacion,
} from '../../../lib/aula/studio/evaluaciones.js';
import { conPermiso } from '../../../lib/aula/studio/permisos.js';
import { archivarPregunta, clasificarPregunta, duplicarPregunta, guardarPregunta, listarPreguntas, obtenerPregunta } from '../../../lib/aula/studio/preguntas.js';
import { actorOf } from '../middleware.js';

const ctx = (req) => ({ studio: req.studio, actor: actorOf(req), ip: req.aula.ip, now: req.aula.now });
const param = (req) => idField(req.params.id, 'id', 'El identificador');
const accion = (req) => oneOf(req.params.accion, 'accion', 'La acción', ['publicar', 'archivar', 'duplicar']);

export default () => {
  const r = express.Router();
  r.use(conPermiso('contenido.ver'));

  r.get('/evaluaciones', route(async (req, res) => res.json(await listarEvaluaciones(req.aula.db, req.query, req.studio))));
  r.post('/evaluaciones', route(async (req, res) => res.status(201).json(await crearEvaluacion(req.aula.db, req.body || {}, ctx(req)))));
  r.get('/evaluaciones/:id', route(async (req, res) => res.json(await obtenerEvaluacion(req.aula.db, param(req), req.studio))));
  r.put('/evaluaciones/:id', route(async (req, res) => res.json(await guardarEvaluacion(req.aula.db, param(req), req.body || {}, ctx(req)))));
  r.post('/evaluaciones/:id/:accion', route(async (req, res) => res.json(await accionDeEvaluacion(req.aula.db, 'quiz', param(req), accion(req), req.body, ctx(req)))));

  r.post('/actividades', route(async (req, res) => res.status(201).json(await crearActividad(req.aula.db, req.body || {}, ctx(req)))));
  r.get('/actividades/:id', route(async (req, res) => res.json(await obtenerActividad(req.aula.db, param(req), req.studio))));
  r.put('/actividades/:id', route(async (req, res) => res.json(await guardarActividad(req.aula.db, param(req), req.body || {}, ctx(req)))));
  r.post('/actividades/:id/:accion', route(async (req, res) => res.json(await accionDeEvaluacion(req.aula.db, 'actividad', param(req), accion(req), req.body, ctx(req)))));

  r.get('/', route(async (req, res) => res.json(await listarPreguntas(req.aula.db, req.query, req.studio))));
  r.post('/', route(async (req, res) => res.status(201).json(await guardarPregunta(req.aula.db, null, req.body || {}, ctx(req)))));
  r.get('/:id', route(async (req, res) => res.json(await obtenerPregunta(req.aula.db, param(req), req.studio))));
  r.put('/:id', route(async (req, res) => res.json(await guardarPregunta(req.aula.db, param(req), req.body || {}, ctx(req)))));
  r.put('/:id/clasificacion', route(async (req, res) => res.json(await clasificarPregunta(req.aula.db, param(req), req.body || {}, ctx(req)))));
  r.post('/:id/duplicar', route(async (req, res) => res.status(201).json(await duplicarPregunta(req.aula.db, param(req), ctx(req)))));
  r.delete('/:id', route(async (req, res) => { await archivarPregunta(req.aula.db, param(req), ctx(req)); res.json({ ok: true }); }));
  return r;
};
