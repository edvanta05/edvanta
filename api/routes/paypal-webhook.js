/**
 * POST /api/paypal-webhook   (URL pública: https://api.edvanta.co/api/paypal-webhook)
 *
 * Avisos de PayPal (lib/paypal-tienda.js):
 *   CHECKOUT.ORDER.APPROVED     aprobó y no volvió: se captura aquí
 *   PAYMENT.CAPTURE.COMPLETED   cobro confirmado: se entrega (una vez)
 *   PAYMENT.CAPTURE.PENDING     PayPal revisa el pago
 *   PAYMENT.CAPTURE.DENIED      rechazado: no se entrega
 *   PAYMENT.CAPTURE.REFUNDED    reembolso: se cierra el acceso si es total
 *   PAYMENT.CAPTURE.REVERSED    contracargo: se cierra el acceso
 *
 * Seguridad:
 *  - La firma se verifica con PayPal (verify-webhook-signature y
 *    PAYPAL_WEBHOOK_ID) usando el cuerpo EXACTO que llegó (server.js lo
 *    pasa crudo). Un aviso sin firma válida responde 400 y no cambia nada.
 *  - El aviso solo dice «mira esta orden»: el estado se pide a la API de
 *    PayPal. Un aviso repetido no se procesa dos veces (paypal_eventos).
 *  - En el registro no van correos, nombres ni datos de pago.
 *
 * Respuestas: 200 procesado o ignorado; 400 inválido; 503 sin PayPal
 * configurado y 500 con un error pasajero (PayPal reintenta hasta 3 días).
 *
 * Afiliados (lib/afiliados.js): el cobro confirmado aprueba la comisión y
 * el reembolso o el contracargo la bajan o la anulan, también en los pagos
 * de antes de la migración 292.
 */
import { pool } from '../db.js';
import { fromPgPool } from '../lib/aula/db.js';
import { confirmarPagoPayPal } from '../lib/aula/checkout.js';
import { avisarCertificadosPagados } from '../lib/aula/aviso-pago.js';
import { crearClientePayPal } from '../lib/paypal.js';
import { correoPorDefecto, procesarEventoPayPal } from '../lib/paypal-tienda.js';
import { revertirComision, sinTumbar } from '../lib/afiliados.js';

const textoDelCuerpo = (body) => {
  if (Buffer.isBuffer(body)) return body.toString('utf8');
  if (typeof body === 'string') return body;
  return body && typeof body === 'object' ? JSON.stringify(body) : '';
};

export function crearWebhookPayPal({ paypal = undefined, db = null, mailer = null, log = console, env = process.env } = {}) {
  return async function paypalWebhookRoute(req, res) {
    const registrar = (level, msg, extra = {}) => (log[level] || log.log).call(log, JSON.stringify({ level, msg, ns: 'paypal-webhook', ...extra }));
    try {
      const cliente = paypal !== undefined ? paypal : crearClientePayPal({ env });
      if (!cliente) {
        registrar('error', 'Llegó un aviso de PayPal y PayPal no está configurado (PAYPAL_CLIENT_ID/SECRET)');
        return res.status(503).send('paypal no configurado');
      }
      const crudo = textoDelCuerpo(req.body);
      let evento;
      try {
        evento = JSON.parse(crudo);
      } catch {
        return res.status(400).send('cuerpo inválido');
      }
      const valido = await cliente.verificarAviso(req.headers || {}, crudo).catch((e) => {
        registrar('error', 'No se pudo verificar el aviso de PayPal', { error: e.message, debugId: e.debugId || null });
        return null;
      });
      // null: no se pudo preguntar (PayPal reintenta); false: firma inválida.
      if (valido === null) return res.status(500).send('no se pudo verificar');
      if (!valido) {
        registrar('warn', 'Aviso de PayPal con firma inválida', { tipo: String(evento?.event_type || '').slice(0, 60), transmision: String(req.headers?.['paypal-transmission-id'] || '').slice(0, 60) || null });
        return res.status(400).send('aviso no verificado');
      }

      const aulaDb = db || fromPgPool(pool);
      const entrega = {
        mailer: mailer || correoPorDefecto,
        siteUrl: env.SITE_URL || 'https://edvanta.co',
        apiUrl: env.API_URL || null,
      };
      // Pagos de cursos de antes de la migración 292: como siempre.
      const legado = async (ev, tipo) => {
        const recurso = ev.resource || {};
        if (tipo === 'PAYMENT.CAPTURE.REFUNDED' || tipo === 'PAYMENT.CAPTURE.REVERSED') {
          // La devolución trae la referencia de la compra, la captura (enlace
          // «up») y el total devuelto hasta ahora: baja o anula la comisión.
          const capturaId = /\/captures\/([^/?]+)$/.exec((recurso.links || []).find((l) => l.rel === 'up')?.href || '')?.[1] || null;
          const parcial = tipo === 'PAYMENT.CAPTURE.REFUNDED';
          const devuelto = Number(recurso.seller_payable_breakdown?.total_refunded_amount?.value ?? recurso.amount?.value);
          const c = await sinTumbar('No se revirtió la comisión (PayPal)', () => revertirComision(aulaDb, {
            referencia: recurso.custom_id || recurso.invoice_id || null, pagoExterno: capturaId, devuelto: parcial && devuelto > 0 ? devuelto : null,
          }));
          return c ? 'legado_comision_revertida' : 'legado_sin_cambio';
        }
        if (tipo !== 'PAYMENT.CAPTURE.COMPLETED') return 'legado_sin_cambio';
        const ordenId = recurso?.supplementary_data?.related_ids?.order_id || '';
        const r = await confirmarPagoPayPal(aulaDb, {
          ordenId,
          resumen: { estado: recurso.status, capturaId: recurso.id || null, referencia: recurso.custom_id || null, monto: Number(recurso.amount?.value) || null },
        });
        if (r.aprobados.length) {
          try { await avisarCertificadosPagados(aulaDb, r.aprobados, { mailer: entrega.mailer }); } catch (e) { registrar('error', 'Correo del curso pagado', { error: e.message }); }
        }
        return r.aprobados.length ? 'legado_aprobado' : 'legado_sin_cambio';
      };
      const r = await procesarEventoPayPal(aulaDb, { paypal: cliente, evento, entrega, log, env, legado });
      registrar('info', 'Aviso de PayPal', { tipo: String(evento.event_type || '').slice(0, 60), resultado: r.resultado });
      return res.status(r.codigo).send(r.resultado);
    } catch (e) {
      registrar('error', 'Error inesperado en el webhook de PayPal', { error: e.message });
      // PayPal reintenta: mejor que perder un pago.
      return res.status(500).send('error');
    }
  };
}
