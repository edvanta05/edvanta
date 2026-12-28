/**
 * Perfil, avisos, muro, salas de estudio y salas de proyectos.
 * Aquí solo se leen los datos de la petición; las reglas viven en
 * lib/aula/{perfil,muro,salas,proyectos}.js.
 */
import express from 'express';
import { reportar, retirar } from '../../lib/aula/comunidad.js';
import { one } from '../../lib/aula/db.js';
import { bool, id as idField, notFound, route, str } from '../../lib/aula/http.js';
import * as concurso from '../../lib/aula/concurso.js';
import * as mensajes from '../../lib/aula/mensajes.js';
import * as muro from '../../lib/aula/muro.js';
import { listNotifications } from '../../lib/aula/notify.js';
import * as perfil from '../../lib/aula/perfil.js';
import * as proyectos from '../../lib/aula/proyectos.js';
import * as red from '../../lib/aula/red.js';
import * as salas from '../../lib/aula/salas.js';

const ok = { ok: true };
const num = (req, clave = 'id', etiqueta = 'El identificador') => idField(req.params[clave], clave, etiqueta);
const motivoDe = (req) => str(req.body?.motivo, 'motivo', 'El motivo', { max: 300, optional: true });
// Cada visita a la comunidad deja el día anotado: con eso se mide si la gente vuelve.
const actividad = (req, _res, next) => { red.anotarActividad(req.aula.db, req.aula.user.id, req.aula.now).finally(next); };

export function perfilRouter() {
  const r = express.Router();
  r.get('/', route(async (req, res) => res.json(await perfil.resumenDePerfil(req.aula.db, req.aula.user))));
  r.put('/', route(async (req, res) => res.json(await perfil.guardarPerfil(req.aula.db, req.aula.user, req.body, req.aula.now))));

  r.get('/semana', route(async (req, res) => {
    const { db, user, now } = req.aula;
    const [semana, repaso, guardados, proximaSesion] = await Promise.all([
      perfil.semanaDe(db, user, now), perfil.estadoDeRepaso(db, user, now), perfil.cursosGuardados(db, user), salas.proximaSesion(db, user, now),
    ]);
    res.json({ semana, repaso, guardados, proximaSesion });
  }));
  r.post('/metas', route(async (req, res) => {
    const { db, user, now } = req.aula;
    await perfil.agregarMeta(db, user, req.body?.texto, now);
    res.status(201).json(await perfil.semanaDe(db, user, now));
  }));
  r.patch('/metas/:id', route(async (req, res) => {
    const { db, user, now } = req.aula;
    await perfil.marcarMeta(db, user, num(req), bool(req.body?.hecha, 'hecha', 'El estado'), now);
    res.json(await perfil.semanaDe(db, user, now));
  }));
  r.delete('/metas/:id', route(async (req, res) => {
    const { db, user, now } = req.aula;
    await perfil.quitarMeta(db, user, num(req));
    res.json(await perfil.semanaDe(db, user, now));
  }));
  r.post('/repaso', route(async (req, res) => res.json(await perfil.responderRepaso(req.aula.db, req.aula.user, req.body, req.aula.now))));
  r.put('/guardados/:id', route(async (req, res) => {
    const { db, user, now } = req.aula;
    await perfil.guardarCurso(db, user, num(req), bool(req.body?.guardado, 'guardado', 'El estado'), now);
    res.json({ guardados: await perfil.cursosGuardados(db, user) });
  }));
  // Las secciones del perfil, como en una hoja de vida.
  r.post('/experiencia', route(async (req, res) => res.status(201).json(await perfil.agregarExperiencia(req.aula.db, req.aula.user, req.body, req.aula.now))));
  r.put('/experiencia/:id', route(async (req, res) => res.json(await perfil.editarExperiencia(req.aula.db, req.aula.user, num(req), req.body, req.aula.now))));
  r.delete('/experiencia/:id', route(async (req, res) => { await perfil.quitarExperiencia(req.aula.db, req.aula.user, num(req)); res.json(ok); }));
  r.post('/educacion', route(async (req, res) => res.status(201).json(await perfil.agregarEducacion(req.aula.db, req.aula.user, req.body, req.aula.now))));
  r.put('/educacion/:id', route(async (req, res) => res.json(await perfil.editarEducacion(req.aula.db, req.aula.user, num(req), req.body, req.aula.now))));
  r.delete('/educacion/:id', route(async (req, res) => { await perfil.quitarEducacion(req.aula.db, req.aula.user, num(req)); res.json(ok); }));
  r.put('/aptitudes', route(async (req, res) => res.json({ aptitudes: await perfil.guardarAptitudes(req.aula.db, req.aula.user, req.body?.aptitudes, req.aula.now) })));
  r.put('/:id/aptitudes/:aptitud/validacion', route(async (req, res) => {
    const { db, user, now } = req.aula;
    res.json(await perfil.validarAptitud(db, user, num(req), num(req, 'aptitud', 'La aptitud'), bool(req.body?.activo, 'activo', 'El estado'), now));
  }));

  r.patch('/constancias/:codigo', route(async (req, res) => {
    res.json(await perfil.ponerConstanciaEnPerfil(req.aula.db, req.aula.user.id, req.params.codigo, bool(req.body?.enPerfil, 'enPerfil', 'El estado')));
  }));
  r.get('/:id', route(async (req, res) => {
    const { db, user } = req.aula;
    const colega = await perfil.perfilDeColega(db, num(req), user.id);
    // Solo cuenta si el perfil se pudo ver: una cuenta cerrada ya respondió 404.
    await red.anotarVisitaPerfil(db, user, colega.id, req.query, req.aula.now);
    res.json({ ...colega, red: await red.relacion(db, user, colega.id) });
  }));
  return r;
}

export function avisosRouter() {
  const r = express.Router();
  const lista = async ({ db, user }) => {
    const items = await listNotifications(db, user.id, { limit: 30 });
    const { n } = await one(db, 'SELECT count(*)::int AS n FROM aula_notifications WHERE user_id = $1 AND read_at IS NULL', [user.id]);
    return {
      sinLeer: n,
      items: items.map((a) => ({ id: a.id, titulo: a.title, detalle: a.body || '', enlace: a.link, leido: Boolean(a.read_at), creadoEl: a.created_at })),
    };
  };
  r.get('/', route(async (req, res) => res.json(await lista(req.aula))));
  r.post('/leidos', route(async (req, res) => {
    const { db, user, now } = req.aula;
    const uno = req.body?.id ? idField(req.body.id, 'id', 'El aviso') : null;
    await db.query(
      'UPDATE aula_notifications SET read_at = $2 WHERE user_id = $1 AND read_at IS NULL AND ($3::bigint IS NULL OR id = $3)',
      [user.id, now, uno],
    );
    res.json(await lista(req.aula));
  }));
  return r;
}

export function muroRouter() {
  const r = express.Router();
  r.use(actividad);
  r.get('/', route(async (req, res) => res.json(await muro.listarMuro(req.aula.db, req.aula.user, req.query, req.aula.now))));
  r.get('/nuevas', route(async (req, res) => res.json(await muro.nuevasDesde(req.aula.db, req.aula.user, req.query.despues))));
  r.get('/estadisticas', route(async (req, res) => res.json(await red.estadisticasDeCreador(req.aula.db, req.aula.user, req.query, req.aula.now))));
  r.post('/', route(async (req, res) => res.status(201).json(await muro.publicar(req.aula.db, req.aula.user, req.body, req.aula.now))));
  r.post('/vistas', route(async (req, res) => res.json(await muro.anotarVistas(req.aula.db, req.aula.user, req.body, req.aula.now))));
  r.post('/respuestas/:id/reporte', route(async (req, res) => {
    const { db, user } = req.aula;
    if (!(await one(db, 'SELECT 1 FROM aula_muro_respuestas WHERE id = $1 AND retirada_at IS NULL', [num(req)]))) throw notFound('Esa respuesta ya no está.');
    await reportar(db, user.id, 'muro_respuesta', num(req), motivoDe(req));
    res.json(ok);
  }));
  r.put('/respuestas/:id/sirve', route(async (req, res) => {
    res.json({ items: await muro.sirveRespuesta(req.aula.db, req.aula.user, num(req), bool(req.body?.activo, 'activo', 'El estado'), req.aula.now) });
  }));
  r.delete('/respuestas/:id', route(async (req, res) => {
    await retirar(req.aula.db, 'muro_respuesta', num(req), req.aula.user, req.aula.now);
    res.json(ok);
  }));
  r.get('/:id', route(async (req, res) => res.json(await muro.verPublicacion(req.aula.db, req.aula.user, num(req)))));
  r.patch('/:id', route(async (req, res) => res.json(await muro.editar(req.aula.db, req.aula.user, num(req), req.body, req.aula.now))));
  r.delete('/:id', route(async (req, res) => {
    await retirar(req.aula.db, 'muro', num(req), req.aula.user, req.aula.now);
    res.json(ok);
  }));
  for (const [ruta, tipo] of [['sirve', 'sirve'], ['guardar', 'guardado']]) {
    r.put(`/:id/${ruta}`, route(async (req, res) => {
      res.json(await muro.reaccionar(req.aula.db, req.aula.user, num(req), tipo, bool(req.body?.activo, 'activo', 'El estado'), req.aula.now));
    }));
  }
  r.put('/:id/reaccion', route(async (req, res) => {
    res.json(await muro.reaccionar(req.aula.db, req.aula.user, num(req), req.body?.tipo, bool(req.body?.activo, 'activo', 'El estado'), req.aula.now));
  }));
  r.put('/:id/voto', route(async (req, res) => res.json(await muro.votar(req.aula.db, req.aula.user, num(req), req.body?.opcion, req.aula.now))));
  r.put('/:id/ocultar', route(async (req, res) => {
    res.json(await muro.ocultar(req.aula.db, req.aula.user, num(req), bool(req.body?.activo, 'activo', 'El estado'), req.aula.now));
  }));
  r.put('/:id/resuelta', route(async (req, res) => res.json(await muro.marcarResuelta(req.aula.db, req.aula.user, num(req), req.body?.respuestaId ?? null, req.aula.now))));
  r.post('/:id/apertura', route(async (req, res) => res.json(await muro.anotarApertura(req.aula.db, req.aula.user, num(req), req.aula.now))));
  r.get('/:id/estadisticas', route(async (req, res) => res.json(await red.estadisticasDePublicacion(req.aula.db, req.aula.user, num(req), req.aula.now))));
  r.get('/:id/respuestas', route(async (req, res) => res.json({ items: await muro.respuestasDe(req.aula.db, req.aula.user, num(req)) })));
  r.post('/:id/respuestas', route(async (req, res) => {
    res.status(201).json({ items: await muro.responder(req.aula.db, req.aula.user, num(req), req.body?.cuerpo, req.aula.now, req.body?.respuestaA || null) });
  }));
  r.post('/:id/reporte', route(async (req, res) => {
    const { db, user } = req.aula;
    await muro.verPublicacion(db, user, num(req));
    await reportar(db, user.id, 'muro', num(req), motivoDe(req));
    res.json(ok);
  }));
  return r;
}

/** La red: seguir, a quién seguir y lo que acompaña al muro. */
export function redRouter() {
  const r = express.Router();
  r.use(actividad);
  r.get('/inicio', route(async (req, res) => res.json(await red.inicio(req.aula.db, req.aula.user, req.aula.now))));
  r.get('/sugerencias', route(async (req, res) => res.json({ items: await red.sugerencias(req.aula.db, req.aula.user, req.aula.now, { limite: 12 }) })));
  r.get('/colegas', route(async (req, res) => res.json(await red.colegas(req.aula.db, req.aula.user, req.query))));
  r.put('/seguir/:id', route(async (req, res) => {
    res.json(await red.seguir(req.aula.db, req.aula.user, num(req), bool(req.body?.activo, 'activo', 'El estado'), req.aula.now));
  }));
  r.get('/personas/:id', route(async (req, res) => res.json(await red.relacion(req.aula.db, req.aula.user, num(req)))));
  // Las estadísticas de cada quien: solo las ve esa persona.
  r.get('/estadisticas/resumen', route(async (req, res) => res.json(await red.resumenDeEstadisticas(req.aula.db, req.aula.user, req.aula.now))));
  r.get('/estadisticas/seguidores', route(async (req, res) => res.json(await red.estadisticasDeSeguidores(req.aula.db, req.aula.user, req.query, req.aula.now))));
  r.get('/estadisticas/visitas', route(async (req, res) => res.json(await red.visitasAlPerfil(req.aula.db, req.aula.user, req.query, req.aula.now))));
  return r;
}

export function salasRouter() {
  const r = express.Router();
  r.use(actividad);
  // Los cambios devuelven la sala completa: la pantalla queda al día sin otra consulta.
  const cambia = (fn, estado = 200) => route(async (req, res) => {
    const { db, user, now } = req.aula;
    await fn(req, req.aula);
    res.status(estado).json(await salas.verSala(db, user, num(req), now));
  });
  r.get('/', route(async (req, res) => res.json({ items: await salas.listarSalas(req.aula.db, req.aula.user, req.query, req.aula.now) })));
  r.post('/', route(async (req, res) => res.status(201).json(await salas.crearSala(req.aula.db, req.aula.user, req.body, req.aula.now))));
  r.get('/:id', route(async (req, res) => res.json(await salas.verSala(req.aula.db, req.aula.user, num(req), req.aula.now))));
  r.patch('/:id', route(async (req, res) => {
    const { db, user, now } = req.aula;
    await salas.editarSala(db, user, num(req), req.body, now);
    res.json(req.body?.archivar === true ? { archivada: true } : await salas.verSala(db, user, num(req), now));
  }));
  r.post('/:id/unirme', cambia((req, { db, user, now }) => salas.unirse(db, user, num(req), now)));
  r.post('/:id/salir', route(async (req, res) => { await salas.salir(req.aula.db, req.aula.user, num(req)); res.json(ok); }));

  // El cuarto de estudio: temas vistos, artículos leídos y minutos.
  const alEstudio = (fn) => route(async (req, res) => {
    const { db, user, now } = req.aula;
    if (fn) await fn(req, req.aula);
    res.json(await salas.estudio(db, user, num(req), now));
  });
  r.get('/:id/estudio', alEstudio());
  r.put('/:id/avance', alEstudio((req, { db, user, now }) => salas.marcarAvance(db, user, num(req), req.body, now)));
  r.post('/:id/foco', alEstudio((req, { db, user, now }) => salas.sumarFoco(db, user, num(req), req.body?.minutos, now)));

  r.get('/:id/mensajes', route(async (req, res) => res.json(await salas.mensajes(req.aula.db, req.aula.user, num(req), req.query))));
  r.post('/:id/mensajes', route(async (req, res) => res.status(201).json(await salas.escribir(req.aula.db, req.aula.user, num(req), req.body, req.aula.now))));
  r.post('/:id/mensajes/:mid/respuesta', route(async (req, res) => {
    res.json(await salas.responderPregunta(req.aula.db, req.aula.user, num(req), num(req, 'mid'), req.body?.opcion, req.aula.now));
  }));
  r.post('/:id/mensajes/:mid/reporte', route(async (req, res) => {
    const { db, user } = req.aula;
    await salas.miembro(db, user, num(req));
    await salas.perteneceALaSala(db, num(req), num(req, 'mid'));
    await reportar(db, user.id, 'sala_mensaje', num(req, 'mid'), motivoDe(req));
    res.json(ok);
  }));
  r.delete('/:id/mensajes/:mid', route(async (req, res) => {
    const { db, user, now } = req.aula;
    await salas.miembro(db, user, num(req));
    await salas.perteneceALaSala(db, num(req), num(req, 'mid'));
    await retirar(db, 'sala_mensaje', num(req, 'mid'), user, now);
    res.json(ok);
  }));

  r.post('/:id/sesiones', cambia((req, { db, user, now }) => salas.crearSesion(db, user, num(req), req.body, now), 201));
  r.put('/:id/sesiones/:sid/voy', cambia((req, { db, user, now }) => salas.confirmar(db, user, num(req), num(req, 'sid'), bool(req.body?.voy, 'voy', 'Tu asistencia'), now)));
  r.delete('/:id/sesiones/:sid', cambia((req, { db, user, now }) => salas.cancelarSesion(db, user, num(req), num(req, 'sid'), now)));
  r.post('/:id/archivos', cambia((req, { db, user, now }) => salas.agregarArchivo(db, user, num(req), idField(req.body?.fileId, 'fileId', 'El archivo'), now), 201));
  r.delete('/:id/archivos/:aid', cambia((req, { db, user, now }) => salas.quitarArchivo(db, user, num(req), num(req, 'aid'), now)));
  return r;
}

export function proyectosRouter() {
  const r = express.Router();
  const p = proyectos;
  const lista = async (req, res, estado = 200) => res.status(estado).json({
    items: await p.listarProyectos(req.aula.db, req.aula.user), tipos: Object.entries(p.TIPOS).map(([clave, nombre]) => ({ clave, nombre })),
  });
  const enLista = (fn, estado) => route(async (req, res) => { await fn(req, req.aula); await lista(req, res, estado); });
  const cambia = (fn, estado = 200) => route(async (req, res) => {
    const { db, user, now } = req.aula;
    await fn(req, req.aula);
    res.status(estado).json(await p.verProyecto(db, user, num(req), now));
  });

  r.get('/', route((req, res) => lista(req, res)));
  r.post('/', enLista((req, { db, user, now }) => p.proponer(db, user, req.body, now), 201));
  r.delete('/:id', enLista((req, { db, user, now }) => p.retirarPropuesta(db, user, num(req), now)));
  r.put('/:id/avisarme', enLista((req, { db, user, now }) => p.avisarme(db, user, num(req), bool(req.body?.activo, 'activo', 'El estado'), now)));
  r.post('/:id/inscripcion', enLista((req, { db, user, now }) => p.inscribirse(db, user, num(req), req.body, now), 201));

  r.get('/:id', route(async (req, res) => res.json(await p.verProyecto(req.aula.db, req.aula.user, num(req), req.aula.now))));
  r.patch('/:id', cambia((req, { db, user, now }) => p.ajustar(db, user, num(req), req.body, now)));
  r.post('/:id/tareas', cambia((req, { db, user, now }) => p.crearTarea(db, user, num(req), req.body, now), 201));
  r.patch('/:id/tareas/:tid', cambia((req, { db, user, now }) => p.moverTarea(db, user, num(req), num(req, 'tid'), req.body?.estado, now)));
  r.delete('/:id/tareas/:tid', cambia((req, { db, user }) => p.borrarTarea(db, user, num(req), num(req, 'tid'))));
  r.put('/:id/secciones/:clave', cambia((req, { db, user, now }) => p.guardarSeccion(db, user, num(req), req.params.clave, req.body, now)));
  r.post('/:id/secciones/:clave/comentarios', cambia((req, { db, user, now }) => p.comentar(db, user, num(req), req.params.clave, req.body?.cuerpo, now), 201));
  r.post('/:id/fuentes', cambia((req, { db, user, now }) => p.agregarFuente(db, user, num(req), req.body, now), 201));
  r.put('/:id/fuentes/:fid/verificada', cambia((req, { db, user, now }) => p.verificarFuente(db, user, num(req), num(req, 'fid'), bool(req.body?.verificada, 'verificada', 'El estado'), now)));
  r.delete('/:id/fuentes/:fid', cambia((req, { db, user }) => p.quitarFuente(db, user, num(req), num(req, 'fid'))));
  r.put('/:id/mi-aporte', cambia((req, { db, user, now }) => p.miAporte(db, user, num(req), req.body, now)));
  r.post('/:id/enviar', cambia((req, { db, user, now }) => p.enviarARevision(db, user, num(req), now)));
  r.post('/:id/revisiones', cambia((req, { db, user, now }) => p.revisar(db, user, num(req), req.body, now), 201));
  return r;
}

export function concursoRouter() {
  const r = express.Router();
  r.use(actividad);
  const ver = (fn, estado = 200) => route(async (req, res) => {
    const { db, user, now } = req.aula;
    if (fn) await fn(req, req.aula);
    res.status(estado).json(await concurso.verConcurso(db, user, now));
  });
  r.get('/', ver());
  r.post('/', ver((req, { db, user, now }) => concurso.participar(db, user, req.body, now), 201));
  r.post('/equipo', ver((req, { db, user, now }) => concurso.unirseAlEquipo(db, user, req.body, now), 201));
  r.post('/entrega', ver((req, { db, user, now }) => concurso.entregar(db, user, now)));
  return r;
}

/** Sin sesión: lo que el equipo ya publicó y la verificación de constancias. */
export function publicacionesRouter({ db }) {
  const r = express.Router();
  r.get('/', route(async (_req, res) => res.json({ items: await proyectos.proyectosPublicados(db) })));
  r.get('/constancias/:codigo', route(async (req, res) => {
    const c = await proyectos.verificarConstancia(db, req.params.codigo);
    if (!c) throw notFound('No encontramos una constancia con ese código.');
    res.json(c);
  }));
  r.get('/:slug', route(async (req, res) => {
    const p = await proyectos.proyectoPublicado(db, req.params.slug);
    if (!p) throw notFound('No encontramos esa publicación.');
    res.json(p);
  }));
  return r;
}

/** Mensajes 1:1 entre colegas. Las reglas viven en lib/aula/mensajes.js. */
export function mensajesRouter() {
  const r = express.Router();
  r.get('/', route(async (req, res) => res.json(await mensajes.bandeja(req.aula.db, req.aula.user))));
  r.get('/sin-leer', route(async (req, res) => res.json(await mensajes.sinLeer(req.aula.db, req.aula.user))));
  r.get('/con/:id', route(async (req, res) => res.json(await mensajes.hilo(req.aula.db, req.aula.user, num(req), req.query))));
  r.post('/con/:id', route(async (req, res) => {
    const { db, user, now } = req.aula;
    res.status(201).json(await mensajes.enviar(db, user, num(req), req.body, now));
  }));
  r.put('/bloqueos/:id', route(async (req, res) => {
    const { db, user, now } = req.aula;
    res.json(await mensajes.bloquear(db, user, num(req), bool(req.body?.activo, 'activo', 'El estado'), now));
  }));
  r.delete('/mensaje/:id', route(async (req, res) => {
    await mensajes.borrar(req.aula.db, req.aula.user, num(req), req.aula.now);
    res.json(ok);
  }));
  r.post('/mensaje/:id/reportar', route(async (req, res) => {
    await mensajes.reportarMensaje(req.aula.db, req.aula.user, num(req), motivoDe(req));
    res.status(201).json(ok);
  }));
  return r;
}
