/**
 * El medio que elige la persona en el diálogo decide a dónde va el pago
 * (16-dic-2026): Mercado Pago por /me/checkout, PayPal por /me/paypal/orden.
 * PayPal solo se ofrece si la API lo informa en el precio del certificado.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { pedirAceptacion } = vi.hoisted(() => ({ pedirAceptacion: vi.fn() }));
vi.mock('../lib/aceptacionCompra.jsx', () => ({ pedirAceptacion }));

const { pagarCertificado } = await import('../lib/misCursos.js');

const respuesta = (cuerpo, status = 200) => new Response(JSON.stringify(cuerpo), { status, headers: { 'content-type': 'application/json' } });

describe('pagar el curso con el medio elegido', () => {
  let pedidos;
  beforeEach(() => {
    pedidos = [];
    vi.stubGlobal('fetch', vi.fn(async (url, init = {}) => {
      const u = String(url);
      pedidos.push({ url: u, metodo: init.method || 'GET', cuerpo: init.body ? JSON.parse(init.body) : null });
      if (u.includes('/precio-certificado/')) return respuesta({ precio: 60000, paypal: { activo: true, usd: 15 } });
      if (u.includes('/me/paypal/orden')) return respuesta({ aprobarUrl: 'https://www.paypal.com/checkoutnow?token=ORDEN1' }, 201);
      if (u.includes('/me/checkout')) return respuesta({ initPoint: 'https://www.mercadopago.com.co/checkout/v1/redirect?pref_id=P1' }, 201);
      return respuesta({}, 404);
    }));
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    pedirAceptacion.mockReset();
  });

  it('le pasa al diálogo el PayPal que informa la API', async () => {
    pedirAceptacion.mockResolvedValue(false);
    const r = await pagarCertificado(54, '/aula/curso/54/certificado');
    expect(pedirAceptacion).toHaveBeenCalledWith({ paypal: { activo: true, usd: 15 } });
    expect(r).toMatchObject({ ok: false, motivo: 'cancelado' });
    expect(pedidos.filter((p) => p.metodo === 'POST')).toHaveLength(0);
  });

  it('PayPal abre la orden en dólares y vuelve a «Tu certificado»', async () => {
    pedirAceptacion.mockResolvedValue('paypal');
    const r = await pagarCertificado(54, '/aula/curso/54/certificado');
    expect(r).toEqual({ ok: true, destino: 'https://www.paypal.com/checkoutnow?token=ORDEN1', medio: 'paypal' });
    const post = pedidos.find((p) => p.metodo === 'POST');
    expect(post.url).toMatch(/\/api\/aula\/me\/paypal\/orden$/);
    expect(post.cuerpo).toEqual({ items: [{ id: 'certificado-54' }], volverA: '/aula/curso/54/certificado', aceptaTerminos: true });
  });

  it('Mercado Pago sigue por el checkout de siempre', async () => {
    pedirAceptacion.mockResolvedValue('mercadopago');
    const r = await pagarCertificado(54, '/aula/curso/54/certificado');
    expect(r).toMatchObject({ ok: true, medio: 'mercadopago', destino: expect.stringContaining('mercadopago.com.co') });
    expect(pedidos.find((p) => p.metodo === 'POST').url).toMatch(/\/api\/aula\/me\/checkout$/);
  });

  it('sin precio de la API el diálogo no ofrece PayPal', async () => {
    fetch.mockImplementationOnce(async () => respuesta({}, 500));
    pedirAceptacion.mockResolvedValue(false);
    await pagarCertificado(54, '/x');
    expect(pedirAceptacion).toHaveBeenCalledWith({ paypal: undefined });
  });
});
