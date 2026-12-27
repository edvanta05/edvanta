/**
 * POST /api/afiliados/clic — Alguien abrió un enlace de afiliado.
 *
 *   Body: { codigo, visitante, referrer }   (src/lib/afiliado.js)
 *
 * Responde { ok }: false si el enlace no existe o está suspendido, y el
 * navegador entonces no guarda nada. No se guarda la IP: solo se usa, en
 * memoria, para frenar a quien repita clics por programa.
 */
import { Router } from 'express';
import { clientIp, createRateLimiter } from '../lib/aula/security.js';
import { registrarClic } from '../lib/afiliados.js';
import { paisDeSolicitud } from '../lib/precio-certificado.js';

export function crearRutaDeClics({ db, limite = createRateLimiter({ windowMs: 60_000, max: 40 }) }) {
  const router = Router();
  router.post('/clic', async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    if (!limite.hit(clientIp(req) || 'sin-ip')) return res.status(429).json({ ok: false });
    try {
      const r = await registrarClic(db, {
        codigo: req.body?.codigo, visitante: req.body?.visitante, referrer: req.body?.referrer,
        agente: req.headers['user-agent'] || '', pais: paisDeSolicitud(req),
      });
      return res.json({ ok: r.ok });
    } catch (e) {
      console.error(JSON.stringify({ level: 'error', ns: 'afiliados', msg: 'No se guardó el clic', error: e.message }));
      // 500: el navegador lo reintenta en la próxima página.
      return res.status(500).json({ ok: false });
    }
  });
  return router;
}
