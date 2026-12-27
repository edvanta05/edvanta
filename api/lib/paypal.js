/**
 * ============================================================
 *  paypal.js — Cliente de PayPal (OAuth 2.0 + Orders API v2)
 *
 *  29-nov-2026, decisión de Karla: PayPal al lado de Mercado Pago, en
 *  dólares (PayPal no cobra en pesos colombianos). Desde el 27-dic-2026
 *  cobra toda la tienda (lib/paypal-tienda.js); este archivo solo habla
 *  con PayPal y no decide precios ni entregas.
 *
 *  Ambientes (nunca se mezclan: cada uno con su propia app de PayPal):
 *    sandbox → https://api-m.sandbox.paypal.com   (pruebas, sin cobros)
 *    live    → https://api-m.paypal.com           (cobros reales)
 *
 *  Variables (solo en el servidor; el secreto nunca llega al navegador):
 *    PAYPAL_ENV            sandbox | live (sin valor: sandbox)
 *    PAYPAL_CLIENT_ID      id de la app (público: también lo usa el botón)
 *    PAYPAL_CLIENT_SECRET  secreto de la app
 *    PAYPAL_WEBHOOK_ID     id del webhook registrado en esa app
 *    PAYPAL_MERCHANT_ID    (recomendada) id de comercio que debe recibir
 *    PAYPAL_USD_OFERTA (15) y PAYPAL_USD_LISTA (50): precio fijo de los cursos.
 * ============================================================
 */

export const BASES = Object.freeze({ sandbox: 'https://api-m.sandbox.paypal.com', live: 'https://api-m.paypal.com' });

/** El ambiente: solo «live» cobra de verdad. */
export const ambientePayPal = (env = process.env) => (String(env.PAYPAL_ENV || '').trim().toLowerCase() === 'live' ? 'live' : 'sandbox');

/** ¿Está configurado PayPal? Sin id y secreto el botón no se ofrece. */
export const payPalActivo = (env = process.env) => Boolean(String(env.PAYPAL_CLIENT_ID || '').trim() && String(env.PAYPAL_CLIENT_SECRET || '').trim());

/**
 * Precio fijo en dólares de un curso con certificado (decisión de Karla,
 * 29-nov-2026). El precio en pesos dice si rige la oferta (60.000 o
 * 65.000) o el de lista (199.000). paypal_precios_usd puede fijar otro.
 */
export function precioUsd(precioCop, env = process.env) {
  const oferta = Number(env.PAYPAL_USD_OFERTA) > 0 ? Number(env.PAYPAL_USD_OFERTA) : 15;
  const lista = Number(env.PAYPAL_USD_LISTA) > 0 ? Number(env.PAYPAL_USD_LISTA) : 50;
  return Number(precioCop) >= 100000 ? lista : oferta;
}

/** Dólares con dos decimales, redondeo comercial (mitad hacia arriba). */
export const redondearUsd = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;
const usd = (n) => redondearUsd(n).toFixed(2);

/** El cuerpo de la orden (función pura: la prueban sin red). */
export function cuerpoDeOrden({ referencia, items, returnUrl, cancelUrl, descripcion = null }) {
  const total = items.reduce((s, i) => s + redondearUsd(i.usd) * Number(i.quantity || 1), 0);
  return {
    intent: 'CAPTURE',
    purchase_units: [{
      reference_id: referencia,
      custom_id: referencia,
      invoice_id: referencia,
      description: (descripcion || (items.length === 1 ? String(items[0].title) : 'Compra en Edvanta')).slice(0, 127),
      soft_descriptor: 'EDVANTA',
      amount: { currency_code: 'USD', value: usd(total), breakdown: { item_total: { currency_code: 'USD', value: usd(total) } } },
      items: items.map((i) => ({
        name: String(i.title).slice(0, 127),
        sku: String(i.id).slice(0, 127),
        quantity: String(i.quantity || 1),
        category: 'DIGITAL_GOODS',
        unit_amount: { currency_code: 'USD', value: usd(i.usd) },
      })),
    }],
    payment_source: {
      paypal: {
        experience_context: {
          brand_name: 'Edvanta',
          locale: 'es-XC',
          shipping_preference: 'NO_SHIPPING',
          user_action: 'PAY_NOW',
          // Contenido digital: sin eCheck, que deja el pago pendiente días.
          payment_method_preference: 'IMMEDIATE_PAYMENT_REQUIRED',
          return_url: returnUrl,
          cancel_url: cancelUrl,
        },
      },
    },
  };
}

/** Error de PayPal con lo justo para decidir y registrar (nunca el token). */
export class PayPalError extends Error {
  constructor(status, json, ruta) {
    const issue = json?.details?.[0]?.issue || null;
    super(`PayPal respondió ${status}${json?.name ? ` (${json.name}${issue ? `: ${issue}` : ''})` : ''}`);
    this.name = 'PayPalError';
    this.status = status;
    this.nombre = json?.name || null;
    this.issue = issue;
    this.debugId = json?.debug_id || null;
    this.ruta = ruta;
    this.detalle = json;
  }
}

/** ¿El error dice este problema (issue) de PayPal? */
export const esProblema = (e, issue) => Boolean(e?.detalle?.details?.some?.((d) => d.issue === issue));

/** Cliente de PayPal. `fetchFn` se reemplaza en las pruebas. */
export function crearClientePayPal({ env = process.env, fetchFn = globalThis.fetch, timeoutMs = 15000 } = {}) {
  if (!payPalActivo(env)) return null;
  const ambiente = ambientePayPal(env);
  const base = BASES[ambiente];
  const clientId = String(env.PAYPAL_CLIENT_ID).trim();
  const secreto = String(env.PAYPAL_CLIENT_SECRET).trim();
  let token = null;
  let vence = 0;
  let pidiendoToken = null;

  async function pedir(ruta, { method = 'GET', body, headers = {} } = {}) {
    const r = await fetchFn(`${base}${ruta}`, {
      method,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...headers },
      body: body === undefined ? undefined : (typeof body === 'string' ? body : JSON.stringify(body)),
      signal: AbortSignal.timeout(timeoutMs),
    });
    const texto = await r.text();
    let json = null;
    try { json = texto ? JSON.parse(texto) : null; } catch { json = null; }
    if (!r.ok) throw new PayPalError(r.status, json, ruta);
    return json;
  }

  async function accessToken({ fresco = false } = {}) {
    if (!fresco && token && Date.now() < vence) return token;
    // Dos pedidos a la vez comparten la misma solicitud del token.
    pidiendoToken ||= (async () => {
      const basic = Buffer.from(`${clientId}:${secreto}`).toString('base64');
      const j = await pedir('/v1/oauth2/token', {
        method: 'POST',
        headers: { Authorization: `Basic ${basic}`, 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'grant_type=client_credentials',
      });
      token = j.access_token;
      vence = Date.now() + Math.max(60, Number(j.expires_in || 0) - 120) * 1000;
      return token;
    })().finally(() => { pidiendoToken = null; });
    return pidiendoToken;
  }

  async function autorizado(ruta, opciones = {}) {
    const llamar = async (fresco) => pedir(ruta, {
      ...opciones,
      headers: { Authorization: `Bearer ${await accessToken({ fresco })}`, ...(opciones.headers || {}) },
    });
    try {
      return await llamar(false);
    } catch (e) {
      // Token vencido o revocado: se pide otro una sola vez.
      if (e instanceof PayPalError && e.status === 401) return llamar(true);
      throw e;
    }
  }

  const idSeguro = (id) => encodeURIComponent(String(id));
  const COMPLETA = { Prefer: 'return=representation' };

  return {
    ambiente,
    clientId,
    /** Crea la orden; devuelve { id, estado, aprobarUrl, orden }. */
    async crearOrden(cuerpo, { idempotencia } = {}) {
      const j = await autorizado('/v2/checkout/orders', {
        method: 'POST', body: cuerpo, headers: { ...COMPLETA, ...(idempotencia ? { 'PayPal-Request-Id': String(idempotencia).slice(0, 108) } : {}) },
      });
      const aprobarUrl = (j?.links || []).find((l) => l.rel === 'payer-action' || l.rel === 'approve')?.href || null;
      return { id: j?.id || null, estado: j?.status || null, aprobarUrl, orden: j };
    },
    /** La orden como la tiene PayPal ahora. */
    async verOrden(ordenId) {
      return autorizado(`/v2/checkout/orders/${idSeguro(ordenId)}`);
    },
    /**
     * Captura la orden aprobada y devuelve la orden completa. Si ya estaba
     * capturada (otra pestaña, el webhook), la consulta: nunca cobra dos veces.
     */
    async capturarOrden(ordenId) {
      try {
        return await autorizado(`/v2/checkout/orders/${idSeguro(ordenId)}/capture`, {
          method: 'POST', body: '{}', headers: { ...COMPLETA, 'PayPal-Request-Id': `edv-captura-${ordenId}`.slice(0, 108) },
        });
      } catch (e) {
        if (esProblema(e, 'ORDER_ALREADY_CAPTURED')) return autorizado(`/v2/checkout/orders/${idSeguro(ordenId)}`);
        throw e;
      }
    },
    /** La captura (con su estado de reembolso). */
    async verCaptura(capturaId) {
      return autorizado(`/v2/payments/captures/${idSeguro(capturaId)}`);
    },
    /** Reembolso total (sin `usd`) o parcial. */
    async reembolsar(capturaId, { usd: monto = null, nota = null, idempotencia } = {}) {
      const body = {
        ...(monto ? { amount: { currency_code: 'USD', value: usd(monto) } } : {}),
        ...(nota ? { note_to_payer: String(nota).slice(0, 255) } : {}),
      };
      return autorizado(`/v2/payments/captures/${idSeguro(capturaId)}/refund`, {
        method: 'POST', body, headers: { ...COMPLETA, ...(idempotencia ? { 'PayPal-Request-Id': String(idempotencia).slice(0, 108) } : {}) },
      });
    },
    /**
     * ¿El aviso viene de PayPal? Verificación oficial (postback a
     * /v1/notifications/verify-webhook-signature). El evento va tal como
     * llegó (`cuerpoCrudo`): volver a escribir el JSON puede cambiarlo y
     * entonces PayPal responde FAILURE aunque el aviso sea auténtico.
     */
    async verificarAviso(headers, cuerpoCrudo) {
      const webhookId = String(env.PAYPAL_WEBHOOK_ID || '').trim();
      if (!webhookId) return false;
      const h = (n) => headers?.[n] ?? headers?.[n.toLowerCase()] ?? null;
      const campos = {
        auth_algo: h('paypal-auth-algo'),
        cert_url: h('paypal-cert-url'),
        transmission_id: h('paypal-transmission-id'),
        transmission_sig: h('paypal-transmission-sig'),
        transmission_time: h('paypal-transmission-time'),
        webhook_id: webhookId,
      };
      if (Object.values(campos).some((v) => !v)) return false;
      const crudo = typeof cuerpoCrudo === 'string' ? cuerpoCrudo : JSON.stringify(cuerpoCrudo);
      const body = `${JSON.stringify(campos).slice(0, -1)},"webhook_event":${crudo}}`;
      const j = await autorizado('/v1/notifications/verify-webhook-signature', { method: 'POST', body });
      return j?.verification_status === 'SUCCESS';
    },
    /** ¿Las credenciales sirven en este ambiente? Detecta sandbox y live mezclados. */
    async probarCredenciales() {
      try {
        await accessToken({ fresco: true });
        return { ok: true, ambiente };
      } catch (e) {
        return { ok: false, ambiente, error: e instanceof PayPalError ? (e.detalle?.error || e.nombre || `http_${e.status}`) : 'sin_conexion' };
      }
    },
  };
}

/** La captura que cuenta: la cobrada (o reembolsada) antes que una rechazada. */
export function capturaPrincipal(orden) {
  const capturas = orden?.purchase_units?.[0]?.payments?.captures || [];
  if (!capturas.length) return null;
  const peso = { COMPLETED: 3, PARTIALLY_REFUNDED: 3, REFUNDED: 3, PENDING: 2, DECLINED: 1, FAILED: 1 };
  return [...capturas].sort((a, b) => (peso[b.status] || 0) - (peso[a.status] || 0)
    || String(b.create_time || '').localeCompare(String(a.create_time || '')))[0];
}

/** De una orden de PayPal: estado, captura, referencia, monto, moneda y comercio. */
export function resumenDeOrden(orden) {
  const pu = orden?.purchase_units?.[0] || {};
  const captura = capturaPrincipal(orden);
  return {
    estado: captura?.status || orden?.status || null,
    ordenEstado: orden?.status || null,
    capturaId: captura?.id || null,
    referencia: captura?.custom_id || pu?.custom_id || pu?.reference_id || null,
    monto: captura?.amount?.value ? Number(captura.amount.value) : null,
    moneda: captura?.amount?.currency_code || null,
    comercio: pu?.payee?.merchant_id || null,
    motivo: captura?.status_details?.reason || null,
    // Para la contabilidad: lo que PayPal cobró y lo que llegó a la cuenta.
    comisionPayPal: Number(captura?.seller_receivable_breakdown?.paypal_fee?.value) || null,
    neto: Number(captura?.seller_receivable_breakdown?.net_amount?.value) || null,
  };
}
