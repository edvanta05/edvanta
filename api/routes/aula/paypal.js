/**
 * ============================================================
 *  PayPal en la tienda y el aula (lib/paypal-tienda.js)
 *
 *  Públicas (con o sin cuenta; las que cambian algo piden X-Aula-Request):
 *    GET  /api/aula/paypal/config                 ¿activo?, client id (público) y ambiente
 *    POST /api/aula/paypal/cotizacion             { items } → precio en USD antes de pagar
 *    POST /api/aula/paypal/ordenes                crea (o reutiliza) la orden
 *    POST /api/aula/paypal/ordenes/:id/capturar   captura tras aprobar en PayPal
 *    GET  /api/aula/paypal/ordenes/:id            estado de la orden (para /carrito/resultado)
 *  Las compras sin cuenta prueban que la orden es suya con la cabecera
 *  X-Paypal-Clave (la clave que recibió ese navegador al crearla): nunca
 *  en la dirección.
 *
 *  Panel (solo administradores del aula):
 *    GET  /api/aula/admin/paypal/ordenes
 *    POST /api/aula/admin/paypal/ordenes/:id/reembolso   { motivo, usd? }
 *    POST /api/aula/admin/paypal/conciliar
 *    GET  /api/aula/admin/paypal/precios
 *    PUT  /api/aula/admin/paypal/precios/:productoId     { usd, activo, nota }
 *    GET  /api/aula/admin/paypal/diagnostico             credenciales, webhook, TRM (sin valores)
 * ============================================================
 */
import express from 'express';
import { id as idField, route, tooMany } from '../../lib/aula/http.js';
import { createRateLimiter } from '../../lib/aula/security.js';
import { crearClientePayPal } from '../../lib/paypal.js';
import { obtenerTrm } from '../../lib/paypal-precios.js';
import {
  capturarOrdenPayPal, consultarOrdenPayPal, conciliarPayPal, cotizarPayPal, crearOrdenPayPal,
  guardarPrecioUsd, listarOrdenesPayPal, listarPreciosUsd, reembolsarOrdenPayPal,
} from '../../lib/paypal-tienda.js';
import { paisDeSolicitud } from '../../lib/precio-certificado.js';
import { actorOf } from './middleware.js';

/** El cliente: el de las pruebas o el de las variables de entorno (uno por proceso). */
export function clienteDe(deps) {
  if (deps.paypal !== undefined) return () => deps.paypal;
  let cache = null;
  let firma = null;
  return () => {
    const actual = `${process.env.PAYPAL_ENV}|${process.env.PAYPAL_CLIENT_ID}|${Boolean(process.env.PAYPAL_CLIENT_SECRET)}`;
    if (firma !== actual) { cache = crearClientePayPal(); firma = actual; }
    return cache;
  };
}

/** Lo que necesita la entrega: correo, sitio y API (para los enlaces de descarga). */
export const entregaDe = (deps) => ({
  mailer: deps.mailer || undefined,
  siteUrl: process.env.SITE_URL || deps.siteUrl || 'https://edvanta.co',
  apiUrl: process.env.API_URL || deps.apiUrl || null,
});

const trmDe = (deps) => deps.trm || (() => obtenerTrm());

// Límites por IP (y por cuenta o correo al crear). Un proceso cada uno.
const limites = () => ({
  cotizar: createRateLimiter({ windowMs: 60_000, max: 60 }),
  crear: createRateLimiter({ windowMs: 60_000, max: 10 }),
  crearPorDuenio: createRateLimiter({ windowMs: 10 * 60_000, max: 15 }),
  capturar: createRateLimiter({ windowMs: 60_000, max: 20 }),
  consultar: createRateLimiter({ windowMs: 60_000, max: 90 }),
});

const DEMASIADOS = 'Hubo demasiados intentos de pago seguidos. Espera un minuto y vuelve a intentarlo.';

export function paypalRouter(deps = {}) {
  const router = express.Router();
  const paypal = clienteDe(deps);
  const lim = deps.limites || limites();
  const ip = (req) => req.aula?.ip || 'sin-ip';
  const limitar = (limite, clave) => { if (!limite.hit(clave)) throw tooMany(DEMASIADOS); };
  const clave = (req) => String(req.headers['x-paypal-clave'] || '').slice(0, 100) || null;

  router.get('/config', (_req, res) => {
    const cli = paypal();
    res.set('Cache-Control', 'no-store');
    // El client id es público (va en el botón de PayPal); el secreto nunca sale del servidor.
    res.json(cli
      ? { activo: true, clientId: cli.clientId || null, ambiente: cli.ambiente, moneda: 'USD', locale: 'es_XC' }
      : { activo: false });
  });

  router.post('/cotizacion', route(async (req, res) => {
    limitar(lim.cotizar, ip(req));
    if (!paypal()) return res.json({ disponible: false, motivo: 'PayPal no está activo.' });
    const r = await cotizarPayPal(req.aula.db, {
      user: req.aula.user, items: req.body?.items, pais: paisDeSolicitud(req), trmFn: trmDe(deps), ahora: req.aula.now,
    });
    return res.json(r);
  }));

  router.post('/ordenes', route(async (req, res) => {
    limitar(lim.crear, ip(req));
    const duenio = req.aula.user ? `u${req.aula.user.id}` : `c${String(req.body?.correo || '').trim().toLowerCase()}`;
    limitar(lim.crearPorDuenio, duenio);
    const orden = await crearOrdenPayPal(req.aula.db, {
      paypal: paypal(),
      user: req.aula.user,
      items: req.body?.items,
      correo: req.body?.correo,
      intento: req.body?.intento,
      visitante: req.body?.visitante,
      aceptaTerminos: req.body?.aceptaTerminos === true,
      volverA: req.body?.volverA,
      pais: paisDeSolicitud(req),
      ip: req.aula.ip,
      siteUrl: entregaDe(deps).siteUrl,
      trmFn: trmDe(deps),
      ahora: req.aula.now,
      log: deps.log || console,
    });
    res.status(orden.reutilizada ? 200 : 201).json(orden);
  }));

  router.post('/ordenes/:ordenId/capturar', route(async (req, res) => {
    limitar(lim.capturar, ip(req));
    const r = await capturarOrdenPayPal(req.aula.db, {
      paypal: paypal(), ordenId: req.params.ordenId, user: req.aula.user, clave: clave(req), entrega: entregaDe(deps), log: deps.log || console,
    });
    res.status(r.estado === 'verificando' ? 202 : 200).json(r);
  }));

  router.get('/ordenes/:ordenId', route(async (req, res) => {
    limitar(lim.consultar, ip(req));
    res.json(await consultarOrdenPayPal(req.aula.db, { ordenId: req.params.ordenId, user: req.aula.user, clave: clave(req) }));
  }));

  return router;
}

export function adminPayPalRouter(deps = {}) {
  const router = express.Router();
  const paypal = clienteDe(deps);

  router.get('/ordenes', route(async (req, res) => {
    res.json({ ordenes: await listarOrdenesPayPal(req.aula.db, { estado: req.query.estado || null, q: req.query.q || null, limite: req.query.limite }) });
  }));

  router.post('/ordenes/:id/reembolso', route(async (req, res) => {
    const r = await reembolsarOrdenPayPal(req.aula.db, {
      paypal: paypal(), actor: actorOf(req), id: idField(req.params.id, 'id', 'La orden'),
      usd: req.body?.usd ?? null, motivo: req.body?.motivo, ip: req.aula.ip, log: deps.log || console,
    });
    res.json(r);
  }));

  router.post('/conciliar', route(async (req, res) => {
    res.json(await conciliarPayPal(req.aula.db, { paypal: paypal(), entrega: entregaDe(deps), log: deps.log || console }));
  }));

  router.get('/precios', route(async (req, res) => {
    res.json({ precios: await listarPreciosUsd(req.aula.db) });
  }));

  router.put('/precios/:productoId', route(async (req, res) => {
    res.json(await guardarPrecioUsd(req.aula.db, actorOf(req), req.params.productoId, {
      usd: req.body?.usd, activo: req.body?.activo !== false, nota: req.body?.nota || null,
    }));
  }));

  // Diagnóstico sin valores: dice qué falta y si las credenciales sirven en
  // el ambiente elegido (sandbox y live mezclados responden «invalid_client»).
  router.get('/diagnostico', route(async (_req, res) => {
    const env = process.env;
    const cli = paypal();
    const credenciales = cli ? await cli.probarCredenciales() : { ok: false, error: 'faltan_credenciales' };
    const trm = await trmDe(deps)().catch(() => null);
    res.json({
      ambiente: cli?.ambiente || (String(env.PAYPAL_ENV || '').trim().toLowerCase() === 'live' ? 'live' : 'sandbox'),
      clientId: env.PAYPAL_CLIENT_ID ? 'configured' : 'missing',
      clientSecret: env.PAYPAL_CLIENT_SECRET ? 'configured' : 'missing',
      webhookId: env.PAYPAL_WEBHOOK_ID ? 'configured' : 'missing',
      merchantId: env.PAYPAL_MERCHANT_ID ? 'configured' : 'missing',
      credenciales,
      trm: trm ? { valor: trm.valor, desde: trm.desde, hasta: trm.hasta, fuente: trm.fuente } : null,
      conversion: String(env.PAYPAL_CONVERSION || '').trim().toLowerCase() === 'apagada' ? 'apagada' : 'trm',
    });
  }));

  return router;
}
