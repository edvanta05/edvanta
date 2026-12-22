/**
 * El medio que elige la persona en /carrito/pago decide a dónde va el pago
 * (16-dic-2026): Mercado Pago por /me/checkout, PayPal por /me/paypal/orden.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { iniciarCompra } from '../lib/compra';

const respuesta = (cuerpo, status = 200) => new Response(JSON.stringify(cuerpo), { status, headers: { 'content-type': 'application/json' } });

describe('pagar el curso con el medio elegido', () => {
  let pedidos;
  const items = [{ id: 'certificado-54' }];
  const cobro = () => pedidos.find((p) => p.metodo === 'POST' && !p.url.includes('/enroll'));
  beforeEach(() => {
    pedidos = [];
    vi.stubGlobal('fetch', vi.fn(async (url, init = {}) => {
      const u = String(url);
      pedidos.push({ url: u, metodo: init.method || 'GET', cuerpo: init.body ? JSON.parse(init.body) : null });
      if (u.includes('/me/paypal/orden')) return respuesta({ aprobarUrl: 'https://www.paypal.com/checkoutnow?token=ORDEN1' }, 201);
      if (u.includes('/me/checkout')) return respuesta({ initPoint: 'https://www.mercadopago.com.co/checkout/v1/redirect?pref_id=P1' }, 201);
      return respuesta({}, 404);
    }));
  });
  afterEach(() => vi.unstubAllGlobals());

  it('PayPal abre la orden en dólares y vuelve al resultado de la compra', async () => {
    expect(await iniciarCompra({ items, medio: 'paypal' })).toEqual({ destino: 'https://www.paypal.com/checkoutnow?token=ORDEN1' });
    expect(cobro().url).toMatch(/\/api\/aula\/me\/paypal\/orden$/);
    expect(cobro().cuerpo).toMatchObject({ items: [{ id: 'certificado-54' }], volverA: '/carrito/resultado', aceptaTerminos: true });
  });

  it('los demás medios van por Mercado Pago', async () => {
    const r = await iniciarCompra({ items, medio: 'pse' });
    expect(r.destino).toContain('mercadopago.com.co');
    expect(cobro().url).toMatch(/\/api\/aula\/me\/checkout$/);
  });
});
