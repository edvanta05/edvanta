import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import express from 'express';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { createDiskStorage } from '../lib/aula/storage.js';
import {
  enlaceDeDescarga, esEbook, firmarDescarga, idsDeEbooks, leerDescarga, pdfListo, pedidoIncluye, usarAlmacenDeEbooks,
} from '../lib/ebooks.js';
import { EBOOKS_A_LA_VENTA } from '../lib/ebooks-a-la-venta.js';
import { getServerProduct } from '../lib/catalog.js';
import { crearRutasDeEbooks } from '../routes/ebooks.js';

const creadas = vi.hoisted(() => []);
vi.mock('mercadopago', () => ({
  MercadoPagoConfig: class {},
  Preference: class { async create({ body }) { creadas.push(body); return { id: 'pref-e', init_point: 'https://mp.test/e' }; } },
}));
vi.mock('../db.js', () => ({ query: async () => ({ rowCount: 1, rows: [] }), pool: null, default: null }));
const { createPreferenceRoute } = await import('../routes/create-preference.js');

const ID = idsDeEbooks()[0];
const PDF = Buffer.concat([Buffer.from('%PDF-1.7\n'), Buffer.alloc(4096, 32), Buffer.from('\n%%EOF\n')]);
let dir;
let storage;
let servidor;
let base;
let ordenes = [];

const pedir = async (body) => {
  const r = { status: 200, data: null };
  const res = { status(s) { r.status = s; return this; }, json(d) { r.data = d; return this; } };
  await createPreferenceRoute({ method: 'POST', body }, res);
  return r;
};

beforeAll(async () => {
  process.env.JWT_SECRET = 'secreto-de-prueba';
  dir = await mkdtemp(path.join(tmpdir(), 'ebooks-'));
  storage = createDiskStorage(dir);
  await storage.init();
  usarAlmacenDeEbooks(storage);
  const app = express();
  const query = async (_sql, [pago]) => ({ rows: ordenes.filter((o) => o.payment_id === pago) });
  app.use('/api', crearRutasDeEbooks({ query, adminToken: 'admin-prueba' }));
  await new Promise((ok) => { servidor = app.listen(0, ok); });
  base = `http://127.0.0.1:${servidor.address().port}`;
});

afterAll(async () => {
  await new Promise((ok) => servidor.close(ok));
  await rm(dir, { recursive: true, force: true });
});

beforeEach(() => { creadas.length = 0; ordenes = []; process.env.MP_ACCESS_TOKEN = 'prueba'; });

describe('los ebooks a la venta', () => {
  it('todos tienen precio del servidor de 100.000 COP y nombre para Mercado Pago', () => {
    expect(idsDeEbooks().length).toBeGreaterThan(100);
    for (const id of idsDeEbooks()) {
      const p = getServerProduct(id);
      expect(p, id).toMatchObject({ price: 100000, currency_id: 'COP' });
      expect(p.name.startsWith('Ebook: ')).toBe(true);
      expect(EBOOKS_A_LA_VENTA[id].description.length).toBeLessThanOrEqual(241);
    }
  });

  it('coinciden con el catálogo del sitio', async () => {
    const { ebooksALaVenta } = await import('../../src/data/ebooks/catalogo.js');
    const sitio = ebooksALaVenta();
    expect(sitio.map((e) => e.id).sort()).toEqual(idsDeEbooks().sort());
    for (const e of sitio) expect(e.precio, e.id).toBe(EBOOKS_A_LA_VENTA[e.id].price);
  });
});

describe('el enlace de descarga', () => {
  it('firma pago y ebook; uno alterado no sirve', () => {
    const t = firmarDescarga({ pago: 123, id: ID });
    expect(leerDescarga(t)).toEqual({ pago: 123, id: ID });
    expect(leerDescarga(t.replace('123.', '124.'))).toBeNull();
    expect(leerDescarga(`${t.slice(0, -1)}${t.endsWith('A') ? 'B' : 'A'}`)).toBeNull();
    expect(leerDescarga('basura')).toBeNull();
    expect(enlaceDeDescarga({ sitio: 'https://edvanta.co/', pago: 9, id: ID })).toMatch(/^https:\/\/edvanta\.co\/api\/ebooks\/descargar\?t=9\./);
  });

  it('solo con el pago aprobado que incluye ese ebook', () => {
    expect(pedidoIncluye({ status: 'approved', items: [{ id: ID }] }, ID)).toBe(true);
    expect(pedidoIncluye({ status: 'approved', items: JSON.stringify([{ id: ID }]) }, ID)).toBe(true);
    expect(pedidoIncluye({ status: 'pending', items: [{ id: ID }] }, ID)).toBe(false);
    expect(pedidoIncluye({ status: 'approved', items: [{ id: 'otro' }] }, ID)).toBe(false);
    expect(pedidoIncluye(null, ID)).toBe(false);
  });
});

describe('subir, cobrar y descargar', () => {
  it('sin PDF subido no se cobra', async () => {
    expect(await pdfListo(ID)).toBe(false);
    const r = await pedir({ items: [{ id: ID }], email: 'ana@correo.com' });
    expect(r.status).toBe(409);
    expect(creadas).toHaveLength(0);
  });

  it('la subida pide la clave de administración y un PDF de verdad', async () => {
    const sin = await fetch(`${base}/api/admin/ebooks/${ID}`, { method: 'PUT', headers: { 'Content-Type': 'application/pdf' }, body: PDF });
    expect(sin.status).toBe(401);
    const noPdf = await fetch(`${base}/api/admin/ebooks/${ID}`, { method: 'PUT', headers: { 'Content-Type': 'application/pdf', 'x-admin-token': 'admin-prueba' }, body: Buffer.alloc(4096, 65) });
    expect(noPdf.status).toBe(400);
    const otro = await fetch(`${base}/api/admin/ebooks/no-existe`, { method: 'PUT', headers: { 'Content-Type': 'application/pdf', 'x-admin-token': 'admin-prueba' }, body: PDF });
    expect(otro.status).toBe(404);
  });

  it('con el PDF subido se cobra con el precio del servidor y se descarga con el enlace', async () => {
    const up = await fetch(`${base}/api/admin/ebooks/${ID}`, { method: 'PUT', headers: { 'Content-Type': 'application/pdf', 'x-admin-token': 'admin-prueba' }, body: PDF });
    expect(up.status).toBe(200);
    expect((await up.json()).size).toBe(PDF.length);

    const estado = await (await fetch(`${base}/api/admin/ebooks`, { headers: { 'x-admin-token': 'admin-prueba' } })).json();
    expect(estado.subidos).toBe(1);
    const disp = await (await fetch(`${base}/api/ebooks/disponibles`)).json();
    expect(disp.ids).toContain(ID);

    const r = await pedir({ items: [{ id: ID, price: 1 }], email: 'ana@correo.com' });
    expect(r.status).toBe(200);
    expect(creadas[0].items[0]).toMatchObject({ id: ID, unit_price: 100000, category_id: 'virtual_goods', quantity: 1 });

    const t = firmarDescarga({ pago: 777, id: ID });
    const antes = await fetch(`${base}/api/ebooks/descargar?t=${t}`);
    expect(antes.status).toBe(403); // el pago todavía no está aprobado

    ordenes = [{ payment_id: 777, status: 'approved', items: [{ id: ID }] }];
    const d = await fetch(`${base}/api/ebooks/descargar?t=${t}`);
    expect(d.status).toBe(200);
    expect(d.headers.get('content-type')).toBe('application/pdf');
    expect(d.headers.get('content-disposition')).toContain(`${ID}.pdf`);
    expect(Buffer.from(await d.arrayBuffer()).equals(PDF)).toBe(true);

    const ajeno = await fetch(`${base}/api/ebooks/descargar?t=${firmarDescarga({ pago: 777, id: idsDeEbooks()[1] })}`);
    expect(ajeno.status).toBe(403);
    expect(esEbook(ID)).toBe(true);
  });
});
