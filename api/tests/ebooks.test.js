import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import express from 'express';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { createDiskStorage } from '../lib/aula/storage.js';
import {
  codigoDeSubidaValido, crearCodigoDeSubida, enlaceDeDescarga, esEbook, firmarDescarga, idsDeEbooks, leerDescarga, pdfListo, pedidoIncluye, usarAlmacenDeEbooks,
} from '../lib/ebooks.js';
import { EBOOKS_A_LA_VENTA } from '../lib/ebooks-a-la-venta.js';
import { getServerProduct } from '../lib/catalog.js';
import { crearRutasDeEbooks, estadoDelTokenDeSubida } from '../routes/ebooks.js';
import { listOrdersRoute } from '../routes/list-orders.js';
import { adminEbooksRouter } from '../routes/aula/admin-ebooks.js';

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
  // Precios distintos de 100.000 COP que Karla fijó para un ebook concreto.
  const PRECIOS_ESPECIALES = { 'flashcards-de-farmacologia-para-profesionales': 50000 };

  it('todos tienen precio del servidor (100.000 COP o el especial que fijó Karla) y nombre para Mercado Pago', () => {
    expect(idsDeEbooks().length).toBeGreaterThan(100);
    expect(getServerProduct('flashcards-de-farmacologia-para-profesionales')).toMatchObject({ price: 50000, currency_id: 'COP' });
    for (const id of idsDeEbooks()) {
      const p = getServerProduct(id);
      expect(p, id).toMatchObject({ price: PRECIOS_ESPECIALES[id] ?? 100000, currency_id: 'COP' });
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

describe('el token de subida de ebooks (permisos mínimos y con vencimiento)', () => {
  const T = 'x'.repeat(20) + 'token-de-subida-de-prueba-0123456789';
  const HASTA = '2026-12-28T23:59:00-05:00';
  const env = { EBOOKS_UPLOAD_TOKEN: T, EBOOKS_UPLOAD_HASTA: HASTA };
  let reloj = Date.parse('2026-12-27T10:00:00-05:00');
  let srv;
  let url;

  beforeAll(async () => {
    const app = express();
    app.use('/api', crearRutasDeEbooks({ query: async () => ({ rows: [] }), adminToken: 'admin-prueba', env, ahora: () => reloj }));
    await new Promise((ok) => { srv = app.listen(0, ok); });
    url = `http://127.0.0.1:${srv.address().port}`;
  });
  afterAll(async () => { await new Promise((ok) => srv.close(ok)); });

  it('solo se activa con 32 caracteres o más y una fecha de vencimiento futura', () => {
    const ahora = Date.parse('2026-12-27T10:00:00-05:00');
    expect(estadoDelTokenDeSubida({}, ahora)).toMatchObject({ activo: false, estado: 'missing' });
    expect(estadoDelTokenDeSubida({ EBOOKS_UPLOAD_TOKEN: 'corto', EBOOKS_UPLOAD_HASTA: HASTA }, ahora).activo).toBe(false);
    expect(estadoDelTokenDeSubida({ EBOOKS_UPLOAD_TOKEN: T }, ahora).estado).toMatch(/falta EBOOKS_UPLOAD_HASTA/);
    expect(estadoDelTokenDeSubida(env, Date.parse('2026-12-29T00:00:00-05:00')).estado).toMatch(/^vencido/);
    const activo = estadoDelTokenDeSubida(env, ahora);
    expect(activo.activo).toBe(true);
    expect(activo.estado).toMatch(/^activo hasta /);
    expect(activo.estado).not.toContain(T);
  });

  it('con x-ebooks-token lee el estado y sube un PDF', async () => {
    reloj = Date.parse('2026-12-27T10:00:00-05:00');
    const id = idsDeEbooks()[2];
    const estado = await fetch(`${url}/api/admin/ebooks`, { headers: { 'x-ebooks-token': T } });
    expect(estado.status).toBe(200);
    const up = await fetch(`${url}/api/admin/ebooks/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/pdf', 'x-ebooks-token': T }, body: PDF });
    expect(up.status).toBe(200);
  });

  it('no sirve como ADMIN_TOKEN, ni con otro valor, ni vencido', async () => {
    reloj = Date.parse('2026-12-27T10:00:00-05:00');
    const comoAdmin = await fetch(`${url}/api/admin/ebooks`, { headers: { 'x-admin-token': T } });
    expect(comoAdmin.status).toBe(401);
    const otro = await fetch(`${url}/api/admin/ebooks`, { headers: { 'x-ebooks-token': `${T}x` } });
    expect(otro.status).toBe(401);
    reloj = Date.parse('2026-12-29T00:00:01-05:00');
    const vencido = await fetch(`${url}/api/admin/ebooks/${idsDeEbooks()[2]}`, { method: 'PUT', headers: { 'Content-Type': 'application/pdf', 'x-ebooks-token': T }, body: PDF });
    expect(vencido.status).toBe(401);
  });

  it('no abre el listado de pedidos', async () => {
    process.env.ADMIN_TOKEN = 'admin-prueba';
    try {
      const r = { status: 200 };
      const res = { status(s) { r.status = s; return this; }, json() { return this; }, set() { return this; }, setHeader() {} };
      await listOrdersRoute({ method: 'GET', url: '/api/list-orders', headers: { host: 'api.edvanta.co', 'x-ebooks-token': T } }, res);
      expect(r.status).toBe(401);
    } finally {
      delete process.env.ADMIN_TOKEN;
    }
  });
});

describe('el código de subida del panel del Aula', () => {
  const AHORA = Date.parse('2026-12-26T15:00:00-05:00');
  let srv;
  let url;
  let reloj = AHORA;
  const bitacora = [];

  beforeAll(async () => {
    const app = express();
    app.use('/api', crearRutasDeEbooks({ query: async () => ({ rows: [] }), adminToken: 'admin-prueba', env: {}, ahora: () => reloj }));
    app.use('/panel', (req, _res, next) => {
      req.aula = { db: { query: async (sql, v) => { bitacora.push({ sql, v }); return { rows: [] }; } }, user: { id: 7, email: 'karla@edvanta.co' }, ip: '1.2.3.4' };
      next();
    }, adminEbooksRouter());
    await new Promise((ok) => { srv = app.listen(0, ok); });
    url = `http://127.0.0.1:${srv.address().port}`;
  });
  afterAll(async () => { await new Promise((ok) => srv.close(ok)); });

  it('dura 6 horas, no se puede alterar y no sirve como enlace de descarga', () => {
    const { codigo, vence } = crearCodigoDeSubida(AHORA);
    expect(Date.parse(vence) - AHORA).toBe(6 * 3600 * 1000);
    expect(codigoDeSubidaValido(codigo, AHORA)).toBe(true);
    expect(codigoDeSubidaValido(codigo, AHORA + 6 * 3600 * 1000 + 1)).toBe(false);
    const [, hasta, f] = codigo.split('.');
    expect(codigoDeSubidaValido(`eus.${Number(hasta) + 86400}.${f}`, AHORA)).toBe(false);
    expect(codigoDeSubidaValido(firmarDescarga({ pago: 1, id: ID }), AHORA)).toBe(false);
    expect(leerDescarga(codigo)).toBeNull();
  });

  it('el panel lo entrega y lo anota en la bitácora', async () => {
    const r = await fetch(`${url}/panel/codigo-de-subida`, { method: 'POST' });
    expect(r.status).toBe(200);
    const { codigo, vence } = await r.json();
    expect(codigoDeSubidaValido(codigo, Date.now())).toBe(true);
    expect(vence).toMatch(/^\d{4}-/);
    const anotado = bitacora.find((b) => /INSERT INTO aula_audit_log/.test(b.sql));
    expect(anotado.v).toEqual(expect.arrayContaining([7, 'karla@edvanta.co', 'ebooks.codigo_subida', 'ebooks', '1.2.3.4']));
    expect(JSON.stringify(anotado.v)).not.toContain(codigo);
  });

  it('con el código se sube; vencido o como x-admin-token, no', async () => {
    const { codigo } = crearCodigoDeSubida(AHORA);
    reloj = AHORA + 60 * 1000;
    const up = await fetch(`${url}/api/admin/ebooks/${idsDeEbooks()[3]}`, { method: 'PUT', headers: { 'Content-Type': 'application/pdf', 'x-ebooks-token': codigo }, body: PDF });
    expect(up.status).toBe(200);
    const comoAdmin = await fetch(`${url}/api/admin/ebooks`, { headers: { 'x-admin-token': codigo } });
    expect(comoAdmin.status).toBe(401);
    reloj = AHORA + 7 * 3600 * 1000;
    const vencido = await fetch(`${url}/api/admin/ebooks`, { headers: { 'x-ebooks-token': codigo } });
    expect(vencido.status).toBe(401);
  });
});
