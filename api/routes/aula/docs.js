/**
 * Edvanta Docs (docs.edvanta.co) · /api/aula/docs
 *
 * El estudio donde la administración y el equipo de redacción escriben
 * los cursos del Aula. Contrato: docs/docs-edvanta/CONTRATO.md, punto 4.
 * Todo pasa por requireUser + requireEstudio (index.js); los permisos
 * finos (qué curso, qué acción) se comprueban en lib/aula/docs-*.js.
 */
import express from 'express';
import { one } from '../../lib/aula/db.js';
import { id as idParam, route } from '../../lib/aula/http.js';
import { DEFAULT_DOCS_URL } from '../../lib/aula/emails.js';
import { esAdmin, soloAdmin } from '../../lib/aula/docs-acceso.js';
import {
  actualizarClase, actualizarCurso, actualizarUnidad, asignarCurso, asignarEnLote, borrarClase, borrarUnidad, buscar,
  colaDeRevision, crearClase, crearCurso, crearUnidad, duplicarClase, enviarCurso, leerCurso, listarCursos, listarLotes,
  moverClase, ordenarClases, ordenarUnidades, publicarCurso, revisarPublicacion, tablero,
} from '../../lib/aula/docs-cursos.js';
import {
  actualizarComentario, borrarComentario, cambiarEstado, comentar, comentariosDeClase, dejarClase, guardarContenido,
  historialDeClase, latido, leerClase, versionDeHistorial,
} from '../../lib/aula/docs-clases.js';
import {
  actualizarPersona, crearPersona, importarEquipo, invitarPersona, listarEquipo,
} from '../../lib/aula/docs-equipo.js';
import { importarCursos, revisarImportacion } from '../../lib/aula/docs-importar.js';
import {
  actualizarPlantilla, borrarPlantilla, crearPlantilla, listarPlantillas,
} from '../../lib/aula/docs-plantillas.js';

export function docsRouter(deps) {
  const router = express.Router();
  const docsUrl = deps.docsUrl || DEFAULT_DOCS_URL;
  const n = (req, name = 'id') => idParam(req.params[name], name);
  const ctx = (req) => ({
    now: req.aula.now, ip: req.aula.ip, mailer: deps.mailer, siteUrl: deps.siteUrl, docsUrl,
  });
  const yo = (req) => req.aula.user;
  const db = (req) => req.aula.db;

  // ── 4.1 Sesión y tablero ──────────────────────────────────
  router.get('/yo', route(async (req, res) => {
    const user = yo(req);
    const admin = esAdmin(user);
    const revisa = admin || Boolean(await one(db(req),
      "SELECT 1 FROM aula_docs_asignaciones WHERE user_id = $1 AND rol = 'revisor' LIMIT 1", [user.id]));
    res.json({
      user,
      permisos: {
        admin, publicar: admin, equipo: admin, importar: admin, plantillas: admin, revisar: revisa,
      },
      docsUrl,
    });
  }));
  router.get('/tablero', route(async (req, res) => res.json(await tablero(db(req), yo(req), ctx(req)))));

  // ── 4.2 Cursos ────────────────────────────────────────────
  router.get('/cursos', route(async (req, res) => res.json(await listarCursos(db(req), yo(req), req.query, ctx(req)))));
  router.post('/cursos', route(async (req, res) => res.status(201).json(await crearCurso(db(req), yo(req), req.body, ctx(req)))));
  router.get('/cursos/:id', route(async (req, res) => res.json(await leerCurso(db(req), yo(req), n(req), ctx(req)))));
  router.patch('/cursos/:id', route(async (req, res) => res.json(await actualizarCurso(db(req), yo(req), n(req), req.body, ctx(req)))));
  router.put('/cursos/:id/asignaciones', route(async (req, res) => res.json(await asignarCurso(db(req), yo(req), n(req), req.body, ctx(req)))));
  router.post('/asignaciones/lote', route(async (req, res) => res.json(await asignarEnLote(db(req), yo(req), req.body, ctx(req)))));
  router.post('/cursos/:id/enviar', route(async (req, res) => res.json(await enviarCurso(db(req), yo(req), n(req), req.body, ctx(req)))));
  router.get('/cursos/:id/publicar', route(async (req, res) => res.json(await revisarPublicacion(db(req), yo(req), n(req)))));
  router.post('/cursos/:id/publicar', route(async (req, res) => {
    res.status(201).json(await publicarCurso(db(req), yo(req), n(req), req.body, ctx(req)));
  }));

  // ── 4.3 Estructura ────────────────────────────────────────
  router.post('/cursos/:id/unidades', route(async (req, res) => res.status(201).json(await crearUnidad(db(req), yo(req), n(req), req.body, ctx(req)))));
  router.put('/cursos/:id/unidades/orden', route(async (req, res) => res.json(await ordenarUnidades(db(req), yo(req), n(req), req.body, ctx(req)))));
  router.patch('/unidades/:id', route(async (req, res) => res.json(await actualizarUnidad(db(req), yo(req), n(req), req.body, ctx(req)))));
  router.delete('/unidades/:id', route(async (req, res) => res.json(await borrarUnidad(db(req), yo(req), n(req), ctx(req)))));
  router.post('/unidades/:id/clases', route(async (req, res) => res.status(201).json(await crearClase(db(req), yo(req), n(req), req.body, ctx(req)))));
  router.put('/unidades/:id/clases/orden', route(async (req, res) => res.json(await ordenarClases(db(req), yo(req), n(req), req.body, ctx(req)))));
  router.patch('/clases/:id', route(async (req, res) => res.json(await actualizarClase(db(req), yo(req), n(req), req.body, ctx(req)))));
  router.delete('/clases/:id', route(async (req, res) => res.json(await borrarClase(db(req), yo(req), n(req), ctx(req)))));
  router.post('/clases/:id/mover', route(async (req, res) => res.json(await moverClase(db(req), yo(req), n(req), req.body, ctx(req)))));
  router.post('/clases/:id/duplicar', route(async (req, res) => res.status(201).json(await duplicarClase(db(req), yo(req), n(req), ctx(req)))));

  // ── 4.4 Una clase en el editor ────────────────────────────
  router.get('/clases/:id', route(async (req, res) => res.json(await leerClase(db(req), yo(req), n(req), ctx(req)))));
  router.put('/clases/:id/contenido', route(async (req, res) => res.json(await guardarContenido(db(req), yo(req), n(req), req.body, ctx(req)))));
  router.post('/clases/:id/presencia', route(async (req, res) => res.json(await latido(db(req), yo(req), n(req), req.body, ctx(req)))));
  router.delete('/clases/:id/presencia', route(async (req, res) => res.json(await dejarClase(db(req), yo(req), n(req)))));
  router.get('/clases/:id/historial', route(async (req, res) => res.json(await historialDeClase(db(req), yo(req), n(req)))));
  router.get('/historial/:id', route(async (req, res) => res.json(await versionDeHistorial(db(req), yo(req), n(req)))));
  router.post('/clases/:id/estado', route(async (req, res) => res.json(await cambiarEstado(db(req), yo(req), n(req), req.body, ctx(req)))));
  router.get('/clases/:id/comentarios', route(async (req, res) => res.json(await comentariosDeClase(db(req), yo(req), n(req)))));
  router.post('/clases/:id/comentarios', route(async (req, res) => res.status(201).json(await comentar(db(req), yo(req), n(req), req.body, ctx(req)))));
  router.patch('/comentarios/:id', route(async (req, res) => res.json(await actualizarComentario(db(req), yo(req), n(req), req.body, ctx(req)))));
  router.delete('/comentarios/:id', route(async (req, res) => res.json(await borrarComentario(db(req), yo(req), n(req), ctx(req)))));

  // ── 4.5 Revisión ──────────────────────────────────────────
  router.get('/revision', route(async (req, res) => res.json(await colaDeRevision(db(req), yo(req), req.query))));

  // ── 4.6 Equipo ────────────────────────────────────────────
  router.get('/equipo', route(async (req, res) => res.json(await listarEquipo(db(req), yo(req), req.query, ctx(req)))));
  router.post('/equipo', route(async (req, res) => res.status(201).json(await crearPersona(db(req), yo(req), req.body, ctx(req)))));
  router.post('/equipo/importar', route(async (req, res) => res.json(await importarEquipo(db(req), yo(req), req.body, ctx(req)))));
  router.post('/equipo/:id/invitar', route(async (req, res) => res.json(await invitarPersona(db(req), yo(req), n(req), ctx(req)))));
  router.patch('/equipo/:id', route(async (req, res) => res.json(await actualizarPersona(db(req), yo(req), n(req), req.body, ctx(req)))));

  // ── 4.7 Importación masiva ────────────────────────────────
  router.post('/importar/revisar', route(async (req, res) => res.json(await revisarImportacion(db(req), yo(req), req.body))));
  router.post('/importar', route(async (req, res) => res.json(await importarCursos(db(req), yo(req), req.body, ctx(req)))));
  router.get('/lotes', route(async (req, res) => res.json(await listarLotes(db(req), yo(req)))));

  // ── 4.8 Plantillas ────────────────────────────────────────
  router.get('/plantillas', route(async (req, res) => res.json(await listarPlantillas(db(req)))));
  router.post('/plantillas', route(async (req, res) => {
    soloAdmin(yo(req), 'Las plantillas las administra la administración.');
    res.status(201).json(await crearPlantilla(db(req), req.body, { actor: { id: yo(req).id, email: yo(req).email }, ip: req.aula.ip }));
  }));
  router.patch('/plantillas/:id', route(async (req, res) => {
    soloAdmin(yo(req), 'Las plantillas las administra la administración.');
    res.json(await actualizarPlantilla(db(req), req.params.id, req.body, { actor: { id: yo(req).id, email: yo(req).email }, ip: req.aula.ip }));
  }));
  router.delete('/plantillas/:id', route(async (req, res) => {
    soloAdmin(yo(req), 'Las plantillas las administra la administración.');
    res.json(await borrarPlantilla(db(req), req.params.id, { actor: { id: yo(req).id, email: yo(req).email }, ip: req.aula.ip }));
  }));

  // ── 4.9 Búsqueda ──────────────────────────────────────────
  router.get('/buscar', route(async (req, res) => res.json(await buscar(db(req), yo(req), req.query))));

  return router;
}
