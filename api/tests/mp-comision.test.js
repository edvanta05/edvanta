/**
 * Lo que Mercado Pago se queda de cada pago (lib/mp-comision.js) y que el
 * aviso de pago lo guarde en la orden para la contabilidad.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { comisionDeMercadoPago } from '../lib/mp-comision.js';

const consultas = vi.hoisted(() => []);
vi.mock('../db.js', () => ({
  pool: null,
  default: null,
  query: async (sql, v) => {
    consultas.push({ sql, v });
    return { rowCount: 1, rows: [] };
  },
}));
vi.mock('../lib/aula/db.js', () => ({ fromPgPool: () => ({}) }));
vi.mock('../lib/aula/checkout.js', () => ({ aprobarPagosDeCertificados: async () => [] }));
vi.mock('../lib/aula/aviso-pago.js', () => ({ avisarCertificadosPagados: async () => {} }));
vi.mock('../lib/correo.js', () => ({ fromWithName: () => null, sendEmail: async () => true }));

const { mpWebhookRoute } = await import('../routes/mp-webhook.js');

describe('comisión de Mercado Pago', () => {
  it('suma lo que paga el vendedor y toma el neto que informa Mercado Pago', () => {
    const pago = {
      transaction_amount: 120000,
      fee_details: [
        { type: 'mercadopago_fee', amount: 4280.5, fee_payer: 'collector' },
        { type: 'financing_fee', amount: 900, fee_payer: 'collector' },
        { type: 'coupon_fee', amount: 1000, fee_payer: 'payer' },
      ],
      transaction_details: { net_received_amount: 113519.5 },
    };
    expect(comisionDeMercadoPago(pago)).toEqual({ comision: 5180.5, neto: 113519.5 });
  });

  it('no inventa: sin datos, null', () => {
    expect(comisionDeMercadoPago({ transaction_amount: 60000 })).toEqual({ comision: null, neto: null });
    expect(comisionDeMercadoPago({ fee_details: [{ amount: 'x' }], transaction_details: {} })).toEqual({ comision: null, neto: null });
    expect(comisionDeMercadoPago(null)).toEqual({ comision: null, neto: null });
  });
});

describe('el aviso de pago guarda la comisión', () => {
  const avisar = async () => {
    const res = { status() { return this; }, send() { return this; } };
    await mpWebhookRoute({ url: '/api/mp-webhook?type=payment&data.id=777', headers: { host: 'edvanta.co' }, body: {} }, res);
  };

  beforeEach(() => {
    consultas.length = 0;
    process.env.MP_ACCESS_TOKEN = 'prueba';
    delete process.env.MP_WEBHOOK_SECRET;
  });

  it('con la comisión y el neto del pago', async () => {
    globalThis.fetch = vi.fn(async () => ({
      ok: true,
      json: async () => ({
        id: 777, status: 'approved', transaction_amount: 100000, currency_id: 'COP', external_reference: 'ref-777',
        fee_details: [{ type: 'mercadopago_fee', amount: 3500, fee_payer: 'collector' }],
        transaction_details: { net_received_amount: 95700 },
      }),
    }));
    await avisar();
    const c = consultas.find((x) => /SET comision_medio/.test(x.sql));
    expect(c.v).toEqual([777, 3500, 95700]);
  });

  it('sin datos de comisión no toca la orden', async () => {
    globalThis.fetch = vi.fn(async () => ({
      ok: true,
      json: async () => ({ id: 777, status: 'approved', transaction_amount: 100000, currency_id: 'COP', external_reference: 'ref-777' }),
    }));
    await avisar();
    expect(consultas.some((x) => /SET comision_medio/.test(x.sql))).toBe(false);
  });
});
