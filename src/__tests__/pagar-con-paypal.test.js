/**
 * El medio que elige la persona en /carrito/pago decide a dónde va el pago:
 * Mercado Pago por /me/checkout o /api/create-preference; PayPal (USD) por
 * /api/aula/paypal/ordenes, para cursos, ebooks y guías (27-dic-2026).
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { iniciarCompra } from '../lib/compra';
import {
  capturarOrdenPayPal, claveDe, configPayPal, confirmarPayPal, direccionDelSdk, estadoDeResultado, olvidarConfigPayPal,
} from '../lib/paypal';

const respuesta = (cuerpo, status = 200) => new Response(JSON.stringify(cuerpo), { status, headers: { 'content-type': 'application/json' } });
const ORDEN = '5O190127TN364715T';

describe('pagar con el medio elegido', () => {
  let pedidos;
  let responder;
  const cobro = () => pedidos.find((p) => p.metodo === 'POST' && !p.url.includes('/enroll'));
  beforeEach(() => {
    pedidos = [];
    responder = (u) => {
      if (u.includes('/paypal/ordenes')) return respuesta({ ordenId: ORDEN, clave: 'clave-del-navegador', aprobarUrl: `https://www.paypal.com/checkoutnow?token=${ORDEN}`, totalUsd: 15 }, 201);
      if (u.includes('/me/checkout')) return respuesta({ initPoint: 'https://www.mercadopago.com.co/checkout/v1/redirect?pref_id=P1' }, 201);
      if (u.includes('/create-preference')) return respuesta({ init_point: 'https://www.mercadopago.com.co/checkout/v1/redirect?pref_id=P2' });
      return respuesta({}, 404);
    };
    vi.stubGlobal('fetch', vi.fn(async (url, init = {}) => {
      const u = String(url);
      pedidos.push({ url: u, metodo: init.method || 'GET', cuerpo: init.body ? JSON.parse(init.body) : null, headers: init.headers || {} });
      return responder(u, init);
    }));
  });
  afterEach(() => { vi.unstubAllGlobals(); sessionStorage.clear(); olvidarConfigPayPal(); });

  it('PayPal abre la orden en dólares para el curso y vuelve al resultado', async () => {
    const r = await iniciarCompra({ items: [{ id: 'certificado-54' }], medio: 'paypal', intento: 'intento-de-prueba-1' });
    expect(r.destino).toBe(`https://www.paypal.com/checkoutnow?token=${ORDEN}`);
    expect(cobro().url).toMatch(/\/api\/aula\/paypal\/ordenes$/);
    expect(cobro().cuerpo).toEqual({ items: [{ id: 'certificado-54' }], intento: 'intento-de-prueba-1', aceptaTerminos: true, volverA: '/carrito/resultado' });
    // La clave queda solo en esta pestaña, nunca en la dirección.
    expect(claveDe(ORDEN)).toBe('clave-del-navegador');
    expect(r.destino).not.toContain('clave');
  });

  it('un ebook sin cuenta va a PayPal con el correo y sin precio del navegador', async () => {
    await iniciarCompra({ items: [{ id: 'mi-ebook', price: 1 }], medio: 'paypal', correo: ' ana@correo.co ', intento: 'intento-de-prueba-2' });
    expect(cobro().cuerpo).toEqual({ items: [{ id: 'mi-ebook' }], correo: 'ana@correo.co', intento: 'intento-de-prueba-2', aceptaTerminos: false, volverA: '/carrito/resultado' });
  });

  it('el error del servidor se muestra tal cual', async () => {
    responder = () => respuesta({ error: { code: 'sin_precio_usd', message: '«X» todavía no se puede pagar en dólares.' } }, 409);
    expect(await iniciarCompra({ items: [{ id: 'mi-ebook' }], medio: 'paypal', correo: 'a@b.co' })).toEqual({ motivo: 'sin_precio_usd', mensaje: '«X» todavía no se puede pagar en dólares.' });
  });

  it('los demás medios van por Mercado Pago', async () => {
    const r = await iniciarCompra({ items: [{ id: 'certificado-54' }], medio: 'mercadopago' });
    expect(r.destino).toContain('mercadopago.com.co');
    expect(cobro().url).toMatch(/\/api\/aula\/me\/checkout$/);
    const sinCuenta = await iniciarCompra({ items: [{ id: 'mi-ebook' }], medio: 'mercadopago', correo: 'a@b.co' });
    expect(sinCuenta.destino).toContain('pref_id=P2');
  });

  it('capturar manda la clave en la cabecera X-Paypal-Clave', async () => {
    sessionStorage.setItem('edv_paypal_v1', JSON.stringify({ [ORDEN]: 'clave-guardada' }));
    responder = () => respuesta({ estado: 'completada', entregada: true });
    await capturarOrdenPayPal(ORDEN);
    const p = pedidos.at(-1);
    expect(p.url).toMatch(new RegExp(`/api/aula/paypal/ordenes/${ORDEN}/capturar$`));
    expect(p.headers['X-Paypal-Clave']).toBe('clave-guardada');
    expect(p.url).not.toContain('clave');
  });
});

describe('PayPal en el navegador', () => {
  afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); olvidarConfigPayPal(); });

  it('el SDK oficial: USD, captura, botones y español', () => {
    const u = new URL(direccionDelSdk({ clientId: 'ABC123' }));
    expect(u.origin + u.pathname).toBe('https://www.paypal.com/sdk/js');
    expect(Object.fromEntries(u.searchParams)).toEqual({ 'client-id': 'ABC123', currency: 'USD', intent: 'capture', components: 'buttons', locale: 'es_XC', commit: 'true' });
  });

  it('si el client id del sitio no coincide con el del servidor (Sandbox y Live mezclados), PayPal no se ofrece', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => respuesta({ activo: true, clientId: 'ID-LIVE', ambiente: 'live' })));
    vi.stubEnv('VITE_PAYPAL_CLIENT_ID', 'ID-SANDBOX');
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    expect(await configPayPal()).toEqual({ activo: false, motivo: 'ambientes_mezclados' });
    olvidarConfigPayPal();
    vi.stubEnv('VITE_PAYPAL_CLIENT_ID', 'ID-LIVE');
    expect(await configPayPal()).toMatchObject({ activo: true, clientId: 'ID-LIVE', ambiente: 'live' });
    olvidarConfigPayPal();
    vi.stubGlobal('fetch', vi.fn(async () => respuesta({ activo: false })));
    expect((await configPayPal()).activo).toBe(false);
  });

  it('estados del servidor → página de resultado', () => {
    expect(estadoDeResultado('completada')).toBe('aprobado');
    expect(estadoDeResultado('pendiente')).toBe('pendiente');
    expect(estadoDeResultado('rechazada')).toBe('rechazado');
    expect(estadoDeResultado('cancelada')).toBe('cancelado');
    expect(estadoDeResultado('creada')).toBe('cancelado');
    expect(estadoDeResultado('verificando')).toBe('por-confirmar');
    expect(estadoDeResultado('error')).toBe('por-confirmar');
    expect(estadoDeResultado('reembolsada')).toBe('reembolsado');
  });

  it('confirmar reintenta mientras el servidor verifica y para en la respuesta firme', async () => {
    const respuestas = [respuesta({ estado: 'verificando' }, 202), respuesta({ estado: 'verificando' }, 202), respuesta({ estado: 'completada', items: [] })];
    const f = vi.fn(async () => respuestas.shift());
    vi.stubGlobal('fetch', f);
    const r = await confirmarPayPal(ORDEN, { pausa: 1 });
    expect(r.estado).toBe('aprobado');
    expect(f).toHaveBeenCalledTimes(3);
    // Sin red: no se inventa un resultado.
    vi.stubGlobal('fetch', vi.fn(async () => { throw new TypeError('sin red'); }));
    expect((await confirmarPayPal(ORDEN, { pausa: 1, intentos: 2 })).estado).toBe('por-confirmar');
  });
});
