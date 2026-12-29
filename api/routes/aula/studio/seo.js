/**
 * SEO de Studio (/api/aula/studio/seo): metadatos, enlaces, redirecciones y
 * relaciones entre contenidos. Lo repetido se analiza en el navegador, que
 * tiene el catálogo completo del sitio; aquí está lo que vive en Studio.
 */
import express from 'express';
import { id as idField, route } from '../../../lib/aula/http.js';
import { conPermiso, exigirCurso } from '../../../lib/aula/studio/permisos.js';
import { listarEnlaces, resumenDeEnlaces, revisarTanda } from '../../../lib/aula/studio/seo/enlaces.js';
import { paginasDeStudio } from '../../../lib/aula/studio/seo/paginas.js';
import { borrarRedireccion, crearRedireccion } from '../../../lib/aula/studio/seo/redirecciones.js';
import { guardarRelaciones, leerRelaciones } from '../../../lib/aula/studio/seo/relaciones.js';
import { actorOf } from '../middleware.js';

const ctx = (req) => ({ studio: req.studio, actor: actorOf(req), ip: req.aula.ip, now: req.aula.now });
const param = (req) => idField(req.params.id, 'id', 'El contenido');
/** Son datos de todo el sitio: quien solo tiene cursos asignados no entra. */
const deTodoElSitio = (req, _res, next) => { try { exigirCurso(req.studio, null); next(); } catch (e) { next(e); } };

export default ({ siteUrl, studio = {} } = {}) => {
  const router = express.Router();
  const comprobarEnlace = async (url) => (studio.comprobarEnlace || (await import('../../../lib/aula/studio/referencias/enlaces.js')).comprobarEnlace)(url);

  // Una relación pertenece a su contenido: el alcance lo comprueba `cargar`.
  router.get('/relaciones/:id', route(async (req, res) => res.json(await leerRelaciones(req.aula.db, param(req), req.studio))));
  router.put('/relaciones/:id', conPermiso('contenido.editar'), route(async (req, res) => res.json(await guardarRelaciones(req.aula.db, param(req), req.body || {}, ctx(req)))));

  router.use(deTodoElSitio);
  router.get('/paginas', route(async (req, res) => res.json({ paginas: await paginasDeStudio(req.aula.db) })));
  router.get('/enlaces', route(async (req, res) => res.json({ ...(await listarEnlaces(req.aula.db, req.query)), resumen: await resumenDeEnlaces(req.aula.db) })));
  router.post('/enlaces/revisar', conPermiso('seo.editar'), route(async (req, res) => res.json(await revisarTanda(req.aula.db, {
    comprobarEnlace, pedir: studio.fetch || globalThis.fetch, sitio: String(studio.sitio || siteUrl || 'https://edvanta.co').replace(/\/+$/, ''), now: req.aula.now, url: req.body?.url || null,
  }))));
  router.post('/redirecciones', conPermiso('seo.editar'), route(async (req, res) => res.status(201).json(await crearRedireccion(req.aula.db, req.body || {}, ctx(req)))));
  router.delete('/redirecciones', conPermiso('seo.editar'), route(async (req, res) => { await borrarRedireccion(req.aula.db, req.query.desde, ctx(req)); res.json({ ok: true }); }));
  return router;
};
