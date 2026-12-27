/** Administración de la comunidad: proyectos, inscripciones y reportes. */
import express from 'express';
import { audit } from '../../lib/aula/audit.js';
import { cerrarReportes, colaDeReportes, restaurar, retirar, tipoReportable } from '../../lib/aula/comunidad.js';
import { id as idField, oneOf, route } from '../../lib/aula/http.js';
import * as concurso from '../../lib/aula/concurso.js';
import * as iniciativas from '../../lib/aula/iniciativas.js';
import * as proyectos from '../../lib/aula/proyectos.js';
import { metricasDeComunidad } from '../../lib/aula/red.js';
import { actorOf } from './middleware.js';

export function adminComunidadRouter() {
  const r = express.Router();
  const num = (req, clave = 'id') => idField(req.params[clave], clave, 'El identificador');
  const anotar = (req, entityId, metadata) => audit(req.aula.db, {
    actor: actorOf(req), action: 'comunidad.moderar', entityType: 'comunidad', entityId, ip: req.aula.ip,
    summary: `Comunidad: ${metadata.que}`, after: metadata,
  });
  const proyectosDe = async (req, res) => res.json({ proyectos: await proyectos.proyectosParaAdmin(req.aula.db) });
  const cambia = (que, fn) => route(async (req, res) => {
    const extra = await fn(req, req.aula);
    await anotar(req, num(req), { que, ...extra });
    await proyectosDe(req, res);
  });

  r.get('/comunidad/proyectos', route(proyectosDe));
  r.patch('/comunidad/proyectos/:id', cambia('estado', async (req, { db, now }) => {
    await proyectos.cambiarEstado(db, num(req), req.body?.estado, now);
    return { estado: req.body.estado };
  }));
  r.put('/comunidad/proyectos/:id/equipo', cambia('equipo', async (req, { db, now }) => {
    await proyectos.asignar(db, num(req), req.body, now);
    return { userId: req.body.userId, rol: req.body.rol };
  }));
  r.delete('/comunidad/proyectos/:id/equipo/:uid', cambia('quitar', async (req, { db }) => {
    await proyectos.quitarDelEquipo(db, num(req), num(req, 'uid'));
    return { userId: num(req, 'uid') };
  }));
  r.post('/comunidad/proyectos/:id/inscripciones/:iid/rechazar', cambia('rechazar', async (req, { db, now }) => {
    await proyectos.resolverInscripcion(db, num(req), num(req, 'iid'), now);
    return { inscripcion: num(req, 'iid') };
  }));

  const concursoDe = async (req, res) => res.json(await concurso.concursoParaAdmin(req.aula.db, req.aula.now));
  const enConcurso = (que, fn) => route(async (req, res) => {
    await fn(req, req.aula);
    await anotar(req, req.params.id ? num(req) : null, { que });
    await concursoDe(req, res);
  });
  r.get('/comunidad/concurso', route(concursoDe));
  r.post('/comunidad/concurso/abrir', enConcurso('abrir el concurso', (req, { db, now }) => concurso.abrirConcurso(db, req.body, now)));
  r.put('/comunidad/concurso/:id/puntaje', enConcurso('calificar un artículo', (req, { db, now }) => concurso.calificar(db, num(req), req.body, now)));
  r.post('/comunidad/concurso/:id/premiar', enConcurso('premiar un artículo', (req, { db, now }) => concurso.premiar(db, num(req), now)));

  // Edvanta en territorio: iniciativas, su convocatoria y la lista de interés (solo cifras).
  const iniciativasDe = async (req, res) => res.json(await iniciativas.iniciativasParaAdmin(req.aula.db));
  const enIniciativas = (que, fn) => route(async (req, res) => {
    const extra = await fn(req, req.aula);
    await anotar(req, req.params.id ? num(req) : extra?.id ?? null, { que, ...extra });
    await iniciativasDe(req, res);
  });
  r.get('/comunidad/iniciativas', route(iniciativasDe));
  r.post('/comunidad/iniciativas', enIniciativas('crear una iniciativa', async (req, { db, user, now }) => iniciativas.crearIniciativa(db, user, req.body, now)));
  r.put('/comunidad/iniciativas/:id', enIniciativas('editar una iniciativa', async (req, { db, now }) => {
    await iniciativas.editarIniciativa(db, num(req), req.body, now);
  }));
  r.patch('/comunidad/iniciativas/:id', enIniciativas('cambiar el estado de una iniciativa', async (req, { db, now }) => {
    await iniciativas.cambiarEstadoDeIniciativa(db, num(req), req.body, now);
    return { estado: req.body?.estado };
  }));

  r.get('/comunidad/metricas', route(async (req, res) => res.json(await metricasDeComunidad(req.aula.db, req.aula.now))));
  r.get('/comunidad/reportes', route(async (req, res) => res.json({ reportes: await colaDeReportes(req.aula.db) })));
  r.post('/comunidad/reportes/:tipo/:id', route(async (req, res) => {
    const { db, user, now } = req.aula;
    const { tipo } = req.params;
    tipoReportable(tipo);
    const accion = oneOf(req.body?.accion, 'accion', 'La acción', ['retirar', 'restaurar', 'dejar']);
    if (accion === 'retirar') await retirar(db, tipo, num(req), user, now);
    if (accion === 'restaurar') await restaurar(db, tipo, num(req));
    await cerrarReportes(db, tipo, num(req), now);
    await anotar(req, num(req), { que: 'reporte', tipo, accion });
    res.json({ reportes: await colaDeReportes(db) });
  }));
  return r;
}
