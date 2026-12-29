/**
 * Lectura pública de lo publicado desde Edvanta Studio (/api/contenido).
 *
 *   GET /api/contenido                    índice (tipo opcional)
 *   GET /api/contenido/redirecciones      direcciones movidas
 *   GET /api/contenido/medio/:clave       archivo público de la biblioteca
 *   GET /api/contenido/:tipo/:slug        { contenido } o { contenido: null }
 *   GET /api/contenido/p/:slug            lo mismo, por su dirección /p/<slug>
 *
 * «No hay nada» responde 200 con null: la página muestra su versión de
 * siempre sin errores en la consola. Un minuto de caché: publicar se ve
 * enseguida sin que cada visita llegue a la base.
 */
import express from 'express';
import { indicePublico, publicadoDe, redirecciones } from '../lib/aula/studio/publico.js';
import { enlazadoDesde } from '../lib/aula/studio/seo/relacionesPublicas.js';
import { medioPublico } from '../lib/aula/studio/medios.js';
import { parseRange } from '../lib/aula/storage.js';

const SEGUROS = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'application/pdf', 'audio/mpeg', 'audio/mp4', 'audio/ogg', 'audio/wav', 'audio/x-wav', 'audio/x-m4a']);

export function crearRutaDeContenido({ db, storage }) {
  const router = express.Router();
  const leer = (fn, segundos = 60) => async (req, res) => {
    try {
      res.set('Cache-Control', `public, max-age=${segundos}, stale-while-revalidate=600`);
      res.json(await fn(req));
    } catch (e) {
      console.error(JSON.stringify({ level: 'error', ns: 'studio', msg: 'Lectura pública', error: e.message }));
      res.set('Cache-Control', 'no-store').status(503).json({ error: 'No disponible por ahora.' });
    }
  };
  router.get('/', leer(async (req) => ({ contenidos: await indicePublico(db, { tipo: typeof req.query.tipo === 'string' ? req.query.tipo : null }) })));
  router.get('/redirecciones', leer(async () => ({ redirecciones: await redirecciones(db) })));
  router.get('/medio/:clave', async (req, res, next) => {
    try {
      const m = await medioPublico(db, req.params.clave);
      if (!m || !(await storage.exists(m.storage_key))) return res.status(404).json({ error: 'No encontrado' });
      const enLinea = SEGUROS.has(m.mime_type);
      res.set({
        'Content-Type': enLinea ? m.mime_type : 'application/octet-stream', 'X-Content-Type-Options': 'nosniff', 'Accept-Ranges': 'bytes',
        'Cache-Control': 'public, max-age=86400', 'Cross-Origin-Resource-Policy': 'cross-origin', 'Content-Security-Policy': "default-src 'none'; sandbox",
        'Content-Disposition': `${enLinea ? 'inline' : 'attachment'}; filename*=UTF-8''${encodeURIComponent(m.original_name)}`,
      });
      const rango = parseRange(req.headers.range, m.size_bytes);
      if (rango === 'invalid') return res.status(416).set('Content-Range', `bytes */${m.size_bytes}`).end();
      if (rango) res.status(206).set({ 'Content-Range': `bytes ${rango.start}-${rango.end}/${m.size_bytes}`, 'Content-Length': rango.end - rango.start + 1 });
      else res.set('Content-Length', m.size_bytes);
      const s = storage.readStream(m.storage_key, rango);
      s.on('error', (e) => res.destroy(e));
      return s.pipe(res);
    } catch (e) { return next(e); }
  });
  // El slug puede llevar una barra (cursos/…): se toma todo lo que sigue.
  router.get(/^\/([a-z_]+)\/(.+)$/, leer(async (req) => {
    const r = await publicadoDe(db, req.params[0], req.params[1]);
    // La dirección pudo cambiar después de publicar: manda la de ahora.
    return { contenido: r ? { ...r.publico, slug: r.slug, ruta: r.ruta, publicadoEn: r.publicado_en, enlazadoDesde: await enlazadoDesde(db, r.ruta) } : null };
  }));
  return router;
}
