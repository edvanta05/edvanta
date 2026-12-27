/**
 * Simulador de PayPal para las pruebas: guarda órdenes, capturas y
 * reembolsos con la misma forma que la API de PayPal (Orders v2 y
 * Payments v2) y responde con los mismos errores. Sin red ni cobros.
 *
 * Lo que la prueba controla:
 *   sim.aprobar(id)                el comprador aprueba en PayPal
 *   sim.modo(id, 'rechazo')        la captura responde INSTRUMENT_DECLINED
 *   sim.modo(id, 'pendiente')      la captura queda PENDING (revisión)
 *   sim.modo(id, 'monto', 1)       PayPal captura otro monto (manipulación)
 *   sim.modo(id, 'corte')          la captura se hace en PayPal pero la
 *                                  respuesta se pierde (y verOrden también
 *                                  falla una vez)
 *   sim.completarPendiente(id)     la revisión termina: COMPLETED
 *   sim.evento(tipo, id)           arma el aviso que mandaría PayPal
 */
import { PayPalError } from '../lib/paypal.js';

const clonar = (o) => JSON.parse(JSON.stringify(o));
const problema = (status, name, issue) => new PayPalError(status, { name, details: issue ? [{ issue }] : [], debug_id: 'dbg-prueba' }, '/simulador');

export function crearSimuladorPayPal({ ambiente = 'sandbox', comercio = 'COMERCIO-EDVANTA' } = {}) {
  const ordenes = new Map();
  const porSolicitud = new Map();
  const modos = new Map();
  const llamadas = [];
  let n = 0;
  let caidas = 0;
  let cobros = 0;

  const ordenDe = (id) => {
    const o = ordenes.get(String(id));
    if (!o) throw problema(404, 'RESOURCE_NOT_FOUND', 'INVALID_RESOURCE_ID');
    return o;
  };
  const capturaDe = (capturaId) => {
    for (const o of ordenes.values()) {
      const c = (o.purchase_units[0].payments?.captures || []).find((x) => x.id === capturaId);
      if (c) return { o, c };
    }
    throw problema(404, 'RESOURCE_NOT_FOUND', 'INVALID_RESOURCE_ID');
  };

  const sim = {
    ambiente,
    clientId: `cliente-${ambiente}`,
    ordenes,
    llamadas,
    /** Cuántas veces PayPal cobró de verdad (no debe pasar de 1 por orden). */
    get cobros() { return cobros; },
    /** Las próximas `k` llamadas fallan como si se cortara la conexión. */
    caer(k = 1) { caidas = k; },

    aprobar(id) {
      const o = ordenDe(id);
      if (o.status === 'PAYER_ACTION_REQUIRED' || o.status === 'CREATED') o.status = 'APPROVED';
      o.payer = { payer_id: 'COMPRADOR1', email_address: 'comprador@personal.example.com' };
    },
    modo(id, cual, valor = null) { modos.set(String(id), { cual, valor }); },
    vencer(id) { ordenes.delete(String(id)); },
    completarPendiente(id) {
      const c = ordenDe(id).purchase_units[0].payments.captures[0];
      c.status = 'COMPLETED';
      delete c.status_details;
    },

    async crearOrden(cuerpo, { idempotencia } = {}) {
      llamadas.push(['crearOrden', idempotencia]);
      if (caidas > 0) { caidas -= 1; throw new TypeError('fetch failed'); }
      if (idempotencia && porSolicitud.has(idempotencia)) {
        const o = ordenes.get(porSolicitud.get(idempotencia));
        return { id: o.id, estado: o.status, aprobarUrl: o.links[1].href, orden: clonar(o) };
      }
      n += 1;
      const id = `${ambiente === 'live' ? 'LIVE' : 'SBX'}${String(n).padStart(13, '0')}`;
      const pu = clonar(cuerpo.purchase_units[0]);
      const o = {
        id,
        intent: cuerpo.intent,
        status: 'PAYER_ACTION_REQUIRED',
        create_time: new Date().toISOString(),
        payment_source: { paypal: {} },
        purchase_units: [{ ...pu, payee: { merchant_id: comercio, email_address: 'ventas@edvanta.example' } }],
        links: [
          { rel: 'self', href: `https://api-m.sandbox.paypal.com/v2/checkout/orders/${id}`, method: 'GET' },
          { rel: 'payer-action', href: `https://www.sandbox.paypal.com/checkoutnow?token=${id}`, method: 'GET' },
        ],
        _cuerpo: cuerpo,
      };
      ordenes.set(id, o);
      if (idempotencia) porSolicitud.set(idempotencia, id);
      return { id, estado: o.status, aprobarUrl: o.links[1].href, orden: clonar(o) };
    },

    async verOrden(id) {
      llamadas.push(['verOrden', id]);
      if (caidas > 0) { caidas -= 1; throw new TypeError('fetch failed'); }
      return clonar(ordenDe(id));
    },

    async capturarOrden(id) {
      llamadas.push(['capturarOrden', id]);
      if (caidas > 0) { caidas -= 1; throw new TypeError('fetch failed'); }
      const o = ordenDe(id);
      if (o.status === 'COMPLETED') return clonar(o); // ORDER_ALREADY_CAPTURED → GET (como lib/paypal.js)
      if (o.status !== 'APPROVED') throw problema(422, 'UNPROCESSABLE_ENTITY', 'ORDER_NOT_APPROVED');
      const m = modos.get(String(id));
      if (m?.cual === 'rechazo') {
        modos.delete(String(id));
        throw problema(422, 'UNPROCESSABLE_ENTITY', 'INSTRUMENT_DECLINED');
      }
      const pu = o.purchase_units[0];
      const valor = m?.cual === 'monto' ? Number(m.valor).toFixed(2) : pu.amount.value;
      const pendiente = m?.cual === 'pendiente';
      o.status = 'COMPLETED';
      cobros += 1;
      pu.payments = {
        captures: [{
          id: `CAP${id.slice(-10)}`,
          status: pendiente ? 'PENDING' : 'COMPLETED',
          ...(pendiente ? { status_details: { reason: 'PENDING_REVIEW' } } : {}),
          amount: { currency_code: pu.amount.currency_code, value: valor },
          final_capture: true,
          custom_id: pu.custom_id,
          invoice_id: pu.invoice_id,
          seller_receivable_breakdown: {
            gross_amount: { currency_code: 'USD', value: valor },
            paypal_fee: { currency_code: 'USD', value: (Math.round((Number(valor) * 0.054 + 0.3) * 100) / 100).toFixed(2) },
            net_amount: { currency_code: 'USD', value: (Number(valor) - Math.round((Number(valor) * 0.054 + 0.3) * 100) / 100).toFixed(2) },
          },
          create_time: new Date().toISOString(),
          links: [{ rel: 'up', href: `https://api-m.sandbox.paypal.com/v2/checkout/orders/${id}`, method: 'GET' }],
        }],
      };
      if (m?.cual === 'corte') {
        modos.delete(String(id));
        caidas = 1; // también falla la consulta que sigue
        throw new TypeError('fetch failed');
      }
      return clonar(o);
    },

    async verCaptura(capturaId) {
      llamadas.push(['verCaptura', capturaId]);
      const { o, c } = capturaDe(capturaId);
      return { ...clonar(c), supplementary_data: { related_ids: { order_id: o.id } } };
    },

    async reembolsar(capturaId, { usd = null, idempotencia } = {}) {
      llamadas.push(['reembolsar', idempotencia]);
      const { o, c } = capturaDe(capturaId);
      const payments = o.purchase_units[0].payments;
      payments.refunds ||= [];
      const previo = payments.refunds.find((r) => r._solicitud === idempotencia);
      if (previo) return clonar(previo);
      const ya = payments.refunds.reduce((s, r) => s + Number(r.amount.value), 0);
      const disponible = Number(c.amount.value) - ya;
      const monto = usd == null ? disponible : Number(usd);
      if (!(monto > 0) || monto > disponible + 0.001) throw problema(422, 'UNPROCESSABLE_ENTITY', 'REFUND_AMOUNT_EXCEEDED');
      const r = {
        id: `REF${payments.refunds.length + 1}${capturaId.slice(-6)}`,
        status: 'COMPLETED',
        amount: { currency_code: 'USD', value: monto.toFixed(2) },
        links: [{ rel: 'up', href: `https://api-m.sandbox.paypal.com/v2/payments/captures/${capturaId}`, method: 'GET' }],
        _solicitud: idempotencia,
      };
      payments.refunds.push(r);
      c.status = Math.abs(ya + monto - Number(c.amount.value)) < 0.001 ? 'REFUNDED' : 'PARTIALLY_REFUNDED';
      return clonar(r);
    },

    /** La firma «válida» de las pruebas; la real la verifica PayPal. */
    async verificarAviso(headers, crudo) {
      llamadas.push(['verificarAviso', typeof crudo]);
      return headers?.['paypal-transmission-sig'] === 'firma-valida';
    },
    async probarCredenciales() { return { ok: true, ambiente }; },

    /** El aviso que mandaría PayPal para esa orden. */
    evento(tipo, ordenId, { id = null } = {}) {
      const o = ordenes.get(String(ordenId));
      const c = o?.purchase_units?.[0]?.payments?.captures?.[0];
      const eventoId = id || `WH-${tipo.replace(/\W/g, '')}-${ordenId}-${Math.random().toString(36).slice(2, 8)}`;
      let resource;
      if (tipo.startsWith('CHECKOUT.ORDER.')) {
        resource = { id: ordenId, status: o?.status, purchase_units: o ? clonar(o.purchase_units) : [] };
      } else if (tipo === 'PAYMENT.CAPTURE.REFUNDED' || tipo === 'PAYMENT.CAPTURE.REVERSED') {
        const r = o?.purchase_units?.[0]?.payments?.refunds?.at(-1);
        resource = r ? { ...clonar(r) } : { id: `REV-${c?.id}`, status: 'COMPLETED', links: [{ rel: 'up', href: `https://api-m.sandbox.paypal.com/v2/payments/captures/${c?.id}` }] };
      } else {
        resource = { ...clonar(c || {}), supplementary_data: { related_ids: { order_id: ordenId } } };
      }
      return { id: eventoId, event_version: '1.0', create_time: new Date().toISOString(), resource_type: 'capture', event_type: tipo, resource };
    },
  };
  return sim;
}
