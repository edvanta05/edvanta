/**
 * ============================================================
 *  correo-eventos.js — POST /api/correos/eventos
 *
 *  El webhook de Resend (eventos de correo). Configuración en Resend:
 *  Webhooks → Add endpoint → https://api.edvanta.co/api/correos/eventos,
 *  eventos email.* ; su «Signing secret» (whsec_…) va en Coolify como
 *  RESEND_WEBHOOK_SECRET. Sin esa variable responde 503 y no guarda nada.
 *
 *  Lee el cuerpo crudo: la firma se calcula sobre los bytes exactos, por
 *  eso server.js no pasa esta ruta por el parser JSON general.
 *
 *  Respuestas: 200 registrado o ignorado · 401 firma no válida ·
 *  400 JSON no válido · 503 sin secreto · 500 si la base falla (Resend
 *  reintenta). Nunca devuelve datos.
 * ============================================================
 */
import express from 'express';
import {
  huellaDe, registrarEvento, registrarEventoBrevo, verificarFirmaSvix, verificarTokenBrevo,
} from '../lib/aula/correo-eventos.js';

export function crearRutaDeEventos({ db, secreto, ahora = () => Date.now() }) {
  const router = express.Router();

  router.post('/', express.raw({ type: () => true, limit: '256kb' }), async (req, res) => {
    if (!secreto) return res.status(503).json({ error: 'Webhook sin configurar' });
    const cuerpo = Buffer.isBuffer(req.body) ? req.body : Buffer.alloc(0);
    const eventoId = req.get('svix-id');
    const firma = verificarFirmaSvix({
      secreto,
      id: eventoId,
      timestamp: req.get('svix-timestamp'),
      firma: req.get('svix-signature'),
      cuerpo,
      ahora: ahora(),
    });
    if (!firma.ok) {
      console.warn(JSON.stringify({ level: 'warn', msg: 'Evento de correo rechazado', motivo: firma.motivo }));
      return res.status(401).json({ error: 'Firma no válida' });
    }
    let aviso;
    try {
      aviso = JSON.parse(cuerpo.toString('utf8'));
    } catch {
      return res.status(400).json({ error: 'JSON no válido' });
    }
    try {
      await registrarEvento(db, aviso, { eventoId, huella: huellaDe(cuerpo) });
      return res.json({ ok: true });
    } catch (e) {
      console.error(JSON.stringify({ level: 'error', msg: 'No se registró un evento de correo', error: e.message }));
      return res.status(500).json({ error: 'No se registró' });
    }
  });

  return router;
}

/**
 *  POST /api/correos/brevo — el webhook de Brevo (eventos transaccionales).
 *  Se crea por la API de Brevo con el token BREVO_WEBHOOK_TOKEN, que llega
 *  como «Authorization: Bearer …» o en X-Webhook-Token. Sin token configurado
 *  responde 503 y no guarda nada.
 *
 *  Respuestas: 200 registrado o ignorado · 401 token no válido ·
 *  400 JSON no válido · 503 sin token · 500 si la base falla (Brevo
 *  reintenta). Nunca devuelve datos.
 */
export function crearRutaDeEventosBrevo({ db, token }) {
  const router = express.Router();

  router.post('/', express.raw({ type: () => true, limit: '1mb' }), async (req, res) => {
    if (!token) return res.status(503).json({ error: 'Webhook sin configurar' });
    const acceso = verificarTokenBrevo({ token, autorizacion: req.get('authorization'), encabezado: req.get('x-webhook-token') });
    if (!acceso.ok) {
      console.warn(JSON.stringify({ level: 'warn', msg: 'Evento de Brevo rechazado', motivo: acceso.motivo }));
      return res.status(401).json({ error: 'Token no válido' });
    }
    const cuerpo = Buffer.isBuffer(req.body) ? req.body : Buffer.alloc(0);
    let aviso;
    try {
      aviso = JSON.parse(cuerpo.toString('utf8'));
    } catch {
      return res.status(400).json({ error: 'JSON no válido' });
    }
    try {
      await registrarEventoBrevo(db, aviso, { huella: huellaDe(cuerpo) });
      return res.json({ ok: true });
    } catch (e) {
      console.error(JSON.stringify({ level: 'error', msg: 'No se registró un evento de Brevo', error: e.message }));
      return res.status(500).json({ error: 'No se registró' });
    }
  });

  return router;
}
