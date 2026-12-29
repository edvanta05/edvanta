/**
 * ============================================================
 *  analitica.js — Analítica propia del sitio (docs/ANALITICA.md)
 *
 *  Recolector (público, sin X-Aula-Request: lo envía navigator.sendBeacon)
 *    POST /api/aula/analitica/eventos        un lote del rastreador
 *
 *  Administración (requireAdmin en routes/aula/index.js)
 *    GET  /api/aula/admin/analitica/resumen?dias=      KPIs, serie diaria, conversiones
 *    GET  /api/aula/admin/analitica/trafico?dias=      canales, fuentes, páginas, países…
 *    GET  /api/aula/admin/analitica/comportamiento?dias=&tipo=   eventos y su detalle
 *    GET  /api/aula/admin/analitica/embudo?dias=       de la visita a la compra, por canal
 *    GET  /api/aula/admin/analitica/en-vivo            últimos 5 minutos
 *    GET  /api/aula/admin/analitica/sesiones?dias=&canal=&identificadas=
 *    GET  /api/aula/admin/analitica/sesiones/:id       recorrido de una visita
 *    GET  /api/aula/admin/analitica/opciones           valores para los filtros
 *    GET  /api/aula/admin/analitica/personas?reglas=&pagina=     buscar con reglas
 *    GET  /api/aula/admin/analitica/personas.csv?reglas=&nombre= exportar (bitácora)
 *    POST /api/aula/admin/analitica/personas/etiquetar {reglas, etiqueta} (bitácora)
 *    GET  /api/aula/admin/analitica/persona?correo=|visitante=   ficha completa
 *    GET  /api/aula/admin/analitica/segmentos          guardados
 *    POST /api/aula/admin/analitica/segmentos          crear {nombre, descripcion, reglas}
 *    PUT  /api/aula/admin/analitica/segmentos/:id      editar
 *    POST /api/aula/admin/analitica/segmentos/:id/contar
 *    DELETE /api/aula/admin/analitica/segmentos/:id
 * ============================================================
 */
import express from 'express';
import {
  borrarSegmento, buscarPersonas, comportamiento, detalleSesion, embudo, enVivo, etiquetarSegmento, guardarSegmento, listarSegmentos,
  listarSesiones, opciones, persona, recontarSegmento, registrarLote, resumen, segmentoCsv, trafico,
} from '../../lib/aula/analitica.js';
import { id as idField, route } from '../../lib/aula/http.js';
import { clientIp, createRateLimiter } from '../../lib/aula/security.js';

/**
 * El recolector: acepta texto (sendBeacon manda text/plain, sin
 * verificación CORS previa) y responde 204 siempre que el cuerpo se pudo
 * leer, aunque el lote se descarte (bots, administración): el navegador
 * no necesita saber más.
 */
export function recolectorRouter({ now = () => new Date() } = {}) {
  const router = express.Router();
  const limite = createRateLimiter({ windowMs: 60_000, max: 90 });
  router.post('/eventos', express.text({ type: () => true, limit: '48kb' }), route(async (req, res) => {
    const ip = clientIp(req) || 'sin-ip';
    if (!limite.hit(ip)) return res.status(429).end();
    let cuerpo = null;
    try { cuerpo = typeof req.body === 'string' && req.body ? JSON.parse(req.body) : req.body; } catch { cuerpo = null; }
    if (!cuerpo || typeof cuerpo !== 'object') return res.status(400).end();
    await registrarLote(req.aula.db, cuerpo, {
      usuario: req.aula.user, agente: String(req.headers['user-agent'] || ''), headers: req.headers, now: now(),
    });
    return res.status(204).end();
  }));
  return router;
}

const dias = (q) => Number.parseInt(q.dias, 10) || undefined;

export function adminAnaliticaRouter({ now = () => new Date() } = {}) {
  const router = express.Router();

  router.get('/resumen', route(async (req, res) => {
    res.json(await resumen(req.aula.db, { dias: dias(req.query), now: now() }));
  }));
  router.get('/trafico', route(async (req, res) => {
    res.json(await trafico(req.aula.db, { dias: dias(req.query), now: now() }));
  }));
  router.get('/comportamiento', route(async (req, res) => {
    res.json(await comportamiento(req.aula.db, { dias: dias(req.query), tipo: req.query.tipo ? String(req.query.tipo) : null, now: now() }));
  }));
  router.get('/embudo', route(async (req, res) => {
    res.json(await embudo(req.aula.db, { dias: dias(req.query), now: now() }));
  }));
  router.get('/en-vivo', route(async (req, res) => {
    res.json(await enVivo(req.aula.db, { now: now() }));
  }));
  router.get('/sesiones', route(async (req, res) => {
    res.json({
      sesiones: await listarSesiones(req.aula.db, {
        dias: dias(req.query) || 1, canal: req.query.canal ? String(req.query.canal) : null,
        soloIdentificadas: req.query.identificadas === '1', now: now(),
      }),
    });
  }));
  router.get('/sesiones/:id', route(async (req, res) => {
    res.json(await detalleSesion(req.aula.db, String(req.params.id)));
  }));
  router.get('/opciones', route(async (req, res) => {
    res.json(await opciones(req.aula.db, { now: now() }));
  }));

  router.get('/personas', route(async (req, res) => {
    res.json(await buscarPersonas(req.aula.db, req.query.reglas || {}, { pagina: req.query.pagina, now: now() }));
  }));
  router.get('/personas.csv', route(async (req, res) => {
    const { csv } = await segmentoCsv(req.aula.db, req.query.reglas || {}, {
      actor: req.aula.user, ip: clientIp(req), now: now(), nombre: req.query.nombre ? String(req.query.nombre).slice(0, 80) : null,
    });
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="segmento-edvanta-${new Date().toISOString().slice(0, 10)}.csv"`);
    res.setHeader('Cache-Control', 'no-store');
    res.send(`\uFEFF${csv}`);
  }));
  router.post('/personas/etiquetar', route(async (req, res) => {
    res.json(await etiquetarSegmento(req.aula.db, req.body?.reglas || {}, req.body?.etiqueta, {
      actor: req.aula.user, ip: clientIp(req), now: now(),
    }));
  }));
  router.get('/persona', route(async (req, res) => {
    res.json(await persona(req.aula.db, {
      correo: req.query.correo ? String(req.query.correo) : null,
      visitante: req.query.visitante ? String(req.query.visitante) : null,
      now: now(),
    }));
  }));

  router.get('/segmentos', route(async (req, res) => {
    res.json({ segmentos: await listarSegmentos(req.aula.db) });
  }));
  router.post('/segmentos', route(async (req, res) => {
    res.status(201).json(await guardarSegmento(req.aula.db, req.body || {}, { actor: req.aula.user, ip: clientIp(req), now: now() }));
  }));
  router.put('/segmentos/:id', route(async (req, res) => {
    res.json(await guardarSegmento(req.aula.db, req.body || {}, {
      id: idField(req.params.id), actor: req.aula.user, ip: clientIp(req), now: now(),
    }));
  }));
  router.post('/segmentos/:id/contar', route(async (req, res) => {
    res.json(await recontarSegmento(req.aula.db, idField(req.params.id), now()));
  }));
  router.delete('/segmentos/:id', route(async (req, res) => {
    res.json(await borrarSegmento(req.aula.db, idField(req.params.id), { actor: req.aula.user, ip: clientIp(req) }));
  }));

  return router;
}
