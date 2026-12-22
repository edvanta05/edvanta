import { beforeEach, describe, expect, it, vi } from 'vitest';
import { crearConMedio, mediosMP } from '../lib/mp-preferencia.js';
import { getDownload, productosConEntrega, tieneEntrega } from '../lib/descargas.js';
import { CATALOG } from '../lib/catalog.js';
import { CON_ENTREGA_INMEDIATA, seCobraEnLinea } from '../../src/data/entregaInmediata.js';

const creadas = vi.hoisted(() => []);
vi.mock('mercadopago', () => ({
  MercadoPagoConfig: class {},
  Preference: class { async create({ body }) { creadas.push(body); return { id: 'pref-1', init_point: 'https://mp.test/1' }; } },
}));
const guardadas = vi.hoisted(() => []);
vi.mock('../db.js', () => ({ query: async (sql, v) => { guardadas.push(v); return { rowCount: 1, rows: [] }; }, pool: null, default: null }));
const { createPreferenceRoute } = await import('../routes/create-preference.js');

const pedir = async (body) => {
  const r = { status: 200, data: null };
  const res = { status(s) { r.status = s; return this; }, json(d) { r.data = d; return this; } };
  await createPreferenceRoute({ method: 'POST', body }, res);
  return r;
};

beforeEach(() => { creadas.length = 0; guardadas.length = 0; process.env.MP_ACCESS_TOKEN = 'prueba'; });

describe('la compra de productos digitales', () => {
  it('el sitio y el servidor coinciden en qué se cobra en línea', () => {
    expect([...CON_ENTREGA_INMEDIATA].sort()).toEqual(productosConEntrega().sort());
    for (const id of Object.keys(CATALOG)) expect(seCobraEnLinea(id), id).toBe(tieneEntrega(id));
    expect(seCobraEnLinea('certificado-7')).toBe(true);
  });

  it('no cobra un producto sin archivo que entregar', async () => {
    const id = Object.keys(CATALOG).find((x) => !tieneEntrega(x));
    if (!id) return;
    const r = await pedir({ items: [{ id, qty: 1 }] });
    expect(r.status).toBe(409);
    expect(r.data.code).toBe('sin_entrega');
    expect(creadas).toHaveLength(0);
  });

  it('con archivo: una unidad, precio del servidor, correo de entrega y vuelta al resultado', async () => {
    const d = getDownload('calidad-clinica');
    const antes = d.url;
    d.url = 'https://archivos.test/kit.zip';
    try {
      const r = await pedir({ items: [{ id: 'calidad-clinica', qty: 4, price: 1 }, { id: 'calidad-clinica' }], email: ' Ana@Correo.com ', medio: 'pse' });
      expect(r.status).toBe(200);
      const p = creadas[0];
      expect(p.items).toHaveLength(1);
      expect(p.items[0]).toMatchObject({ quantity: 1, unit_price: CATALOG['calidad-clinica'].price });
      expect(p.payer.email).toBe('ana@correo.com');
      expect(p.metadata.correo_de_entrega).toBe('ana@correo.com');
      expect(p.back_urls.failure).toMatch(/\/carrito\/resultado\?pago=fallido$/);
      expect(guardadas[0]).toContain('ana@correo.com');
    } finally { d.url = antes; }
  });

  it('el medio elegido solo quita los que no corresponden, y nunca impide pagar', async () => {
    expect(mediosMP('tarjeta').excluded_payment_types.map((x) => x.id)).toEqual(['ticket', 'bank_transfer']);
    expect(mediosMP('billetera')).toBeUndefined();
    expect(mediosMP({ raro: 1 })).toBeUndefined();
    const crear = vi.fn(async (c) => { if (c.payment_methods) throw new Error('no admitido'); return { id: 'x' }; });
    const callar = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(await crearConMedio(crear, { items: [] }, 'pse')).toEqual({ id: 'x' });
    expect(crear).toHaveBeenCalledTimes(2);
    callar.mockRestore();
  });
});
