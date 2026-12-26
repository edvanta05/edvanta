import { beforeEach, describe, expect, it, vi } from 'vitest';
import { idsDeEbooks, leerDescarga } from '../lib/ebooks.js';

const consultas = vi.hoisted(() => []);
const enviados = vi.hoisted(() => []);
const estado = vi.hoisted(() => ({ enviadoAntes: false }));
vi.mock('../db.js', () => ({
  pool: null,
  default: null,
  query: async (sql, v) => {
    consultas.push({ sql, v });
    if (/SELECT email_sent_at/.test(sql)) return { rows: estado.enviadoAntes ? [{ email_sent_at: new Date() }] : [{ email_sent_at: null }] };
    return { rowCount: 1, rows: [] };
  },
}));
vi.mock('../lib/aula/db.js', () => ({ fromPgPool: () => ({}) }));
vi.mock('../lib/aula/checkout.js', () => ({ aprobarPagosDeCertificados: async () => [] }));
vi.mock('../lib/aula/aviso-pago.js', () => ({ avisarCertificadosPagados: async () => {} }));
vi.mock('../lib/correo.js', () => ({ fromWithName: () => null, sendEmail: async (m) => { enviados.push(m); return true; } }));

const { mpWebhookRoute } = await import('../routes/mp-webhook.js');
const ID = idsDeEbooks()[0];

const avisar = async () => {
  const res = { status() { return this; }, send() { return this; } };
  await mpWebhookRoute({ url: '/api/mp-webhook?type=payment&data.id=555', headers: { host: 'edvanta.co' }, body: {} }, res);
};

beforeEach(() => {
  consultas.length = 0;
  enviados.length = 0;
  estado.enviadoAntes = false;
  process.env.MP_ACCESS_TOKEN = 'prueba';
  process.env.JWT_SECRET = 'secreto-de-prueba';
  delete process.env.MP_WEBHOOK_SECRET;
  globalThis.fetch = vi.fn(async () => ({
    ok: true,
    json: async () => ({
      id: 555, status: 'approved', transaction_amount: 100000, currency_id: 'COP',
      external_reference: 'ref-1', metadata: { product_ids: [ID], correo_de_entrega: 'ana@correo.com' },
    }),
  }));
});

describe('el aviso de pago de un ebook', () => {
  it('guarda la orden con el ebook y manda un enlace firmado para ese pago', async () => {
    await avisar();
    const orden = consultas.find((c) => /UPDATE orders SET\s+payment_id/.test(c.sql));
    expect(JSON.parse(orden.v[5])).toEqual([expect.objectContaining({ id: ID, has_download: true, tipo: 'ebook' })]);
    expect(enviados).toHaveLength(1);
    expect(enviados[0].to).toBe('ana@correo.com');
    const t = /\/api\/ebooks\/descargar\?t=([^"&\s]+)/.exec(enviados[0].html)?.[1];
    expect(leerDescarga(decodeURIComponent(t))).toEqual({ pago: 555, id: ID });
  });

  it('el enlace va a la API (API_URL), no al sitio estático', async () => {
    process.env.API_URL = 'https://api.edvanta.co/';
    process.env.SITE_URL = 'https://edvanta.co';
    try {
      await avisar();
      expect(enviados[0].html).toContain('https://api.edvanta.co/api/ebooks/descargar?t=');
      expect(enviados[0].html).not.toContain('https://edvanta.co/api/ebooks/descargar');
    } finally {
      delete process.env.API_URL;
      delete process.env.SITE_URL;
    }
  });

  it('no repite el correo si Mercado Pago vuelve a avisar el mismo pago', async () => {
    estado.enviadoAntes = true;
    await avisar();
    expect(enviados).toHaveLength(0);
  });
});
