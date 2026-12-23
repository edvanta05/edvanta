/**
 * Correos automáticos y campañas (/api/aula/admin/correos) — solo administradores.
 *
 *   GET    /                        automáticos, campañas y a cuántas personas se puede escribir
 *   PATCH  /automaticos/:clave      { encendido }
 *   GET    /automaticos/:clave/vista
 *   POST   /automaticos/:clave/prueba
 *   POST   /campanas                crea un borrador
 *   POST   /campanas/vista          el correo como queda, sin guardar nada
 *   PATCH  /campanas/:id            cambia un borrador
 *   DELETE /campanas/:id            borra un borrador
 *   POST   /campanas/:id/prueba     el correo, solo a quien administra
 *   POST   /campanas/:id/enviar     { personas }  la confirma o la reanuda
 *   POST   /campanas/:id/pausar
 */
import express from 'express';
import { audit } from '../../lib/aula/audit.js';
import { secretoDeBajas } from '../../lib/aula/bajas.js';
import {
  AUTOMATICOS, IMAGENES, RITMO, borrarBorrador, campanaPorId, confirmarCampana, contarAudiencia, correoDeCampana, encenderAutomatico,
  enviarPrueba, guardarCampana, listarAutomaticos, listarCampanas, pausarCampana,
} from '../../lib/aula/correos-panel.js';
import { PUBLICOS } from '../../lib/aula/crm-contactos.js';
import { badRequest, bool, id as idField, int, notFound, oneOf, route, str, strList } from '../../lib/aula/http.js';
import { actorOf } from './middleware.js';

function leerUrl(v) {
  const t = str(v, 'botonUrl', 'La dirección del botón', { min: 10, max: 500 });
  try {
    const u = new URL(t);
    if (u.protocol === 'https:' && !u.username && u.hostname.includes('.')) return u.toString();
  } catch { /* cae al error */ }
  throw badRequest('La dirección del botón debe ser completa y empezar por https://', { field: 'botonUrl' });
}

function leerCampana(b = {}) {
  const publicos = strList(b.publicos ?? [], 'publicos', 'El público', { maxItems: 6, maxLength: 40 });
  if (publicos.some((p) => !PUBLICOS[p])) throw badRequest('Ese público no existe.', { field: 'publicos' });
  return {
    asunto: str(b.asunto, 'asunto', 'El asunto', { min: 5, max: 120 }),
    resumen: str(b.resumen, 'resumen', 'El resumen', { max: 160, optional: true }),
    titulo: str(b.titulo, 'titulo', 'El título', { min: 5, max: 120 }),
    texto: str(b.texto, 'texto', 'El texto', { min: 20, max: 5000 }),
    botonTexto: str(b.botonTexto, 'botonTexto', 'El texto del botón', { min: 2, max: 40 }),
    botonUrl: leerUrl(b.botonUrl),
    imagen: oneOf(b.imagen || null, 'imagen', 'La imagen', Object.keys(IMAGENES), { optional: true }),
    publicos,
  };
}

export function adminCorreosRouter({ mailer = null, siteUrl = 'https://edvanta.co' } = {}) {
  const router = express.Router();
  const sitio = String(siteUrl).replace(/\/+$/, '');
  // La bitácora guarda ids numéricos: los automáticos se reconocen por el resumen.
  const anotar = (req, action, entityId, summary) => audit(req.aula.db, {
    actor: actorOf(req), action, entityType: 'correo', entityId: Number(entityId) || null, summary, ip: req.aula.ip,
  });

  router.get('/', route(async (req, res) => {
    const { db, now } = req.aula;
    const secreto = secretoDeBajas();
    const porPublico = {};
    for (const p of Object.keys(PUBLICOS)) porPublico[p] = await contarAudiencia(db, [p]);
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      automaticos: await listarAutomaticos(db, { now, siteUrl: sitio, secreto }),
      campanas: await listarCampanas(db),
      audiencia: { total: await contarAudiencia(db), porPublico },
      publicos: PUBLICOS, imagenes: IMAGENES, ritmo: RITMO, correo: req.aula.user.email,
      listo: Boolean(mailer && secreto),
    });
  }));

  const automatico = (req) => {
    const a = Object.hasOwn(AUTOMATICOS, req.params.clave) ? AUTOMATICOS[req.params.clave] : null;
    if (!a) throw notFound('Ese correo automático no existe.');
    return a;
  };
  const conEjemplo = (req) => {
    const a = automatico(req);
    if (!a.ejemplo) throw badRequest('Este correo se arma con la clase de cada persona y no tiene una muestra única.');
    return a;
  };

  router.patch('/automaticos/:clave', route(async (req, res) => {
    const a = automatico(req);
    const encendido = bool(req.body?.encendido, 'encendido', 'El interruptor');
    if (encendido && !(mailer && secretoDeBajas())) throw badRequest('El servidor no tiene listo el servicio de correo o la firma de las bajas.');
    await encenderAutomatico(req.aula.db, req.params.clave, encendido, actorOf(req));
    await anotar(req, 'correos.automatico', req.params.clave, `«${a.nombre}»: ${encendido ? 'encendido' : 'apagado'}`);
    res.json({ clave: req.params.clave, encendido });
  }));
  router.get('/automaticos/:clave/vista', route(async (req, res) => {
    const m = conEjemplo(req).ejemplo(sitio, req.aula.user.firstName);
    res.json({ asunto: m.subject, html: m.html });
  }));
  router.post('/automaticos/:clave/prueba', route(async (req, res) => {
    const a = conEjemplo(req);
    const { db, user, now } = req.aula;
    const r = await enviarPrueba(db, mailer, { correo: user.email, clave: req.params.clave, siteUrl: sitio, secreto: secretoDeBajas(), now, armar: (bajaUrl) => a.ejemplo(sitio, user.firstName, bajaUrl) });
    await anotar(req, 'correos.prueba', req.params.clave, `Prueba de «${a.nombre}» enviada a su correo`);
    res.json(r);
  }));

  router.post('/campanas/vista', route(async (req, res) => {
    const m = correoDeCampana(leerCampana(req.body), { nombre: req.aula.user.firstName, siteUrl: sitio });
    res.json({ asunto: m.subject, html: m.html });
  }));
  router.post('/campanas', route(async (req, res) => {
    const c = await guardarCampana(req.aula.db, null, leerCampana(req.body), actorOf(req));
    await anotar(req, 'correos.campana_guardar', c.id, `Borrador «${c.asunto}»`);
    res.status(201).json(c);
  }));
  router.patch('/campanas/:id', route(async (req, res) => {
    const c = await guardarCampana(req.aula.db, idField(req.params.id), leerCampana(req.body), actorOf(req));
    await anotar(req, 'correos.campana_guardar', c.id, `Borrador «${c.asunto}»`);
    res.json(c);
  }));
  router.delete('/campanas/:id', route(async (req, res) => {
    const c = await campanaPorId(req.aula.db, idField(req.params.id));
    await borrarBorrador(req.aula.db, c.id);
    await anotar(req, 'correos.campana_borrar', c.id, `Borrador «${c.asunto}»`);
    res.json({ borrado: true });
  }));
  router.post('/campanas/:id/prueba', route(async (req, res) => {
    const { db, user, now } = req.aula;
    const c = await campanaPorId(db, idField(req.params.id));
    const r = await enviarPrueba(db, mailer, { correo: user.email, clave: `campana-${c.id}`, siteUrl: sitio, secreto: secretoDeBajas(), now, armar: (bajaUrl) => correoDeCampana(c, { nombre: user.firstName, siteUrl: sitio, bajaUrl }) });
    await anotar(req, 'correos.prueba', c.id, `Prueba de la campaña «${c.asunto}» enviada a su correo`);
    res.json(r);
  }));
  router.post('/campanas/:id/enviar', route(async (req, res) => {
    const personas = int(req.body?.personas, 'personas', 'El número de personas', { min: 1, max: 1_000_000 });
    const c = await confirmarCampana(req.aula.db, idField(req.params.id), { personas, secreto: secretoDeBajas(), hayCorreo: Boolean(mailer) }, actorOf(req));
    await anotar(req, 'correos.campana_enviar', c.id, `Campaña «${c.asunto}» confirmada para ${personas} personas con permiso`);
    res.json(c);
  }));
  router.post('/campanas/:id/pausar', route(async (req, res) => {
    const c = await pausarCampana(req.aula.db, idField(req.params.id));
    await anotar(req, 'correos.campana_pausar', c.id, `Campaña «${c.asunto}» pausada`);
    res.json(c);
  }));
  return router;
}
