/**
 * POST /api/paypal-webhook
 *
 * Respaldo del pago con PayPal (lib/paypal.js): si la persona pagó y no
 * volvió a la página, PAYMENT.CAPTURE.COMPLETED aprueba su curso igual.
 * La firma se verifica con PayPal (PAYPAL_WEBHOOK_ID); un aviso que no
 * se puede verificar no aprueba nada. Siempre responde rápido.
 *
 * PAYMENT.CAPTURE.REFUNDED y PAYMENT.CAPTURE.REVERSED bajan o anulan la
 * comisión del afiliado (lib/afiliados.js): hay que marcar los tres eventos
 * en el webhook de la aplicación de PayPal.
 */
import { pool } from '../db.js';
import { fromPgPool } from '../lib/aula/db.js';
import { confirmarPagoPayPal } from '../lib/aula/checkout.js';
import { avisarCertificadosPagados } from '../lib/aula/aviso-pago.js';
import { crearClientePayPal } from '../lib/paypal.js';
import { revertirComision, sinTumbar } from '../lib/afiliados.js';

export function crearWebhookPayPal({ paypal = undefined, db = null, log = console } = {}) {
  return async function paypalWebhookRoute(req, res) {
    try {
      const cliente = paypal !== undefined ? paypal : crearClientePayPal();
      const evento = req.body || {};
      if (!cliente) return res.status(200).send('ok');
      const valido = await cliente.verificarAviso(req.headers || {}, evento).catch((e) => {
        log.error(JSON.stringify({ level: 'error', msg: 'No se pudo verificar el aviso de PayPal', error: e.message }));
        return false;
      });
      if (!valido) return res.status(400).send('aviso no verificado');
      if (['PAYMENT.CAPTURE.REFUNDED', 'PAYMENT.CAPTURE.REVERSED'].includes(evento.event_type)) {
        const d = evento.resource || {};
        // La devolución trae la referencia de la compra, la captura a la que
        // pertenece (enlace «up») y el total devuelto hasta ahora.
        const captura = /\/captures\/([^/?]+)$/.exec((d.links || []).find((l) => l.rel === 'up')?.href || '')?.[1] || null;
        const parcial = evento.event_type === 'PAYMENT.CAPTURE.REFUNDED';
        const total = Number(d.seller_payable_breakdown?.total_refunded_amount?.value ?? d.amount?.value);
        await sinTumbar('No se revirtió la comisión (PayPal)', () => revertirComision(db || fromPgPool(pool), {
          referencia: d.custom_id || d.invoice_id || null, pagoExterno: captura, devuelto: parcial && total > 0 ? total : null,
        }));
        return res.status(200).send('ok');
      }
      if (evento.event_type !== 'PAYMENT.CAPTURE.COMPLETED') return res.status(200).send('ok');

      const captura = evento.resource || {};
      const resumen = { estado: captura.status, capturaId: captura.id || null, referencia: captura.custom_id || null, monto: Number(captura.amount?.value) || null };
      const ordenId = captura?.supplementary_data?.related_ids?.order_id || '';
      const aulaDb = db || fromPgPool(pool);
      const r = await confirmarPagoPayPal(aulaDb, { ordenId, resumen });
      if (r.aprobados.length) {
        log.log(`[paypal-webhook] ${r.aprobados.length} curso(s) pagado(s) con la captura ${resumen.capturaId}`);
        try { await avisarCertificadosPagados(aulaDb, r.aprobados); } catch (e) { log.error('[paypal-webhook] correo:', e.message); }
      }
      return res.status(200).send('ok');
    } catch (e) {
      log.error('[paypal-webhook] Error inesperado:', e);
      return res.status(200).send('ok');
    }
  };
}
