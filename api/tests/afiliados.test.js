/**
 * Programa de afiliados (lib/afiliados.js).
 *
 * Lo que no puede fallar:
 *  - un clic se cuenta una vez y no guarda datos de la persona;
 *  - la comisión es el 20 % de lo que se cobró, solo con el pago confirmado;
 *  - gana el último enlace; comprar por el propio no da comisión;
 *  - una devolución la anula, o se descuenta si ya se había pagado;
 *  - cada quien ve solo lo suyo, y los pagos los registra la administración.
 */
import { randomUUID } from 'node:crypto';
import express from 'express';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { seedUser, startTestApp } from './helpers.js';

// El webhook de Mercado Pago usa el pool global: aquí apunta a la base de la prueba.
const puente = vi.hoisted(() => ({ pglite: null }));
vi.mock('../db.js', () => {
  const query = (q, v) => (typeof q === 'string' ? puente.pglite.query(q, v) : puente.pglite.query(q.text, q.values));
  const pool = { query, connect: async () => ({ query, release() {} }) };
  return { pool, query, default: pool };
});
vi.mock('../lib/correo.js', () => ({ fromWithName: () => null, sendEmail: async () => true }));

const { crearRutaDeClics } = await import('../routes/afiliados-clic.js');
const { mpWebhookRoute } = await import('../routes/mp-webhook.js');
const { crearWebhookPayPal } = await import('../routes/paypal-webhook.js');
const { crearWebhookHotmart } = await import('../routes/hotmart-webhook.js');
const { anotarIntento, confirmarComision, destinoValido, origenDe, registrarClic, revertirComision, urlDelEnlace } = await import('../lib/afiliados.js');

const DIA = 24 * 3600e3;

describe('programa de afiliados', () => {
  let t; let admin; let ana; let anaUser; let curso; let servidor; let clics;

  const persona = async (email) => {
    const u = await seedUser(t.db, { email });
    const c = t.client();
    await c.login(u.email, u.password);
    return { u, c };
  };
  const enlaceDe = async (c, destino = '/cursos', extra = {}) => (await c.post('/afiliados/enlaces', { destino, ...extra })).data;
  const clic = async (codigo, visitante, { agente = 'Mozilla/5.0 (iPhone)', referrer = '' } = {}) => (await fetch(clics, {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'User-Agent': agente }, body: JSON.stringify({ codigo, visitante, referrer }),
  })).json();
  const comision = async (referencia, tipo = 'venta') => (await t.db.query('SELECT * FROM afiliados_comisiones WHERE referencia = $1 AND tipo = $2', [referencia, tipo])).rows[0];
  // Una venta completa hecha directamente en la librería, en la fecha que se pida.
  const venta = async (codigo, { total = 100000, now = new Date(), moneda = 'COP', pago = randomUUID() } = {}) => {
    const visitante = randomUUID();
    const referencia = randomUUID();
    await registrarClic(t.db, { codigo, visitante }, now);
    await anotarIntento(t.db, { visitante, referencia, productos: [{ id: 'x', title: 'Ebook' }], total, moneda }, now);
    await confirmarComision(t.db, { referencia, pagoExterno: pago, cobrado: total }, now);
    return { referencia, pago };
  };
  const avisoMP = async (pago) => {
    globalThis.fetch = Object.assign(vi.fn(async (url, init) => (String(url).startsWith('https://api.mercadopago.com')
      ? { ok: true, json: async () => pago } : original(url, init))), {});
    const res = { status() { return this; }, send() { return this; } };
    try { await mpWebhookRoute({ url: `/api/mp-webhook?type=payment&data.id=${pago.id}`, headers: { host: 'x' }, body: {} }, res); } finally { globalThis.fetch = original; }
  };
  const original = globalThis.fetch;

  beforeAll(async () => {
    process.env.MP_ACCESS_TOKEN = 'prueba';
    let n = 0;
    t = await startTestApp({ crearPreferencia: async () => { n += 1; return { id: `pref-${n}`, init_point: 'https://mp.test/x' }; } });
    puente.pglite = t.pglite;
    const app = express();
    app.use(express.json());
    app.use('/api/afiliados', crearRutaDeClics({ db: t.db, limite: { hit: () => true } }));
    app.use('/api/hotmart/webhook', crearWebhookHotmart({ db: t.db, hottok: () => 'secreto', log: { log() {}, error() {} } }));
    servidor = await new Promise((ok) => { const s = app.listen(0, '127.0.0.1', () => ok(s)); });
    clics = `http://127.0.0.1:${servidor.address().port}/api/afiliados/clic`;

    const jefa = await seedUser(t.db, { email: 'admin@edvanta.co', role: 'admin' });
    admin = t.client();
    await admin.login(jefa.email, jefa.password);
    curso = (await admin.post('/admin/courses', { title: 'Curso de prueba', kind: 'edvanta', durationMinutes: 60 })).data;
    const m = (await admin.post(`/admin/courses/${curso.id}/modules`, { title: 'Única' })).data;
    const l = (await admin.post(`/admin/modules/${m.id}/lessons`, { title: 'Clase' })).data;
    await admin.post(`/admin/lessons/${l.id}/blocks`, { type: 'texto', data: { html: '<p>Hola</p>' } });
    await admin.post(`/admin/courses/${curso.id}/publish`, {});
    await t.db.query('UPDATE aula_courses SET certificate_price = 60000 WHERE id = $1', [curso.id]);
    ({ u: anaUser, c: ana } = await persona('ana@correo.co'));
    await ana.post('/afiliados', { acepta: true });
  }, 120_000);
  afterAll(async () => { delete process.env.MP_ACCESS_TOKEN; await new Promise((ok) => { servidor.close(ok); }); await t.close(); });

  it('inscribirse exige aceptar las condiciones y no se duplica', async () => {
    const { c } = await persona('luis@correo.co');
    expect((await c.get('/afiliados')).data).toEqual({ afiliado: null, condiciones: { porcentaje: 20, diasAtribucion: 30, diasValidacion: 15 } });
    expect((await c.get('/afiliados/panel')).status).toBe(403);
    expect((await c.post('/afiliados', {})).status).toBe(400);
    const uno = await c.post('/afiliados', { acepta: true });
    const dos = await c.post('/afiliados', { acepta: true });
    expect(uno.status).toBe(201);
    expect(dos.data.afiliado.id).toBe(uno.data.afiliado.id);
  });

  it('el equipo de una institución y quien la administra no tienen afiliados', async () => {
    const { rows: [co] } = await t.db.query("INSERT INTO aula_companies (name) VALUES ('Institución de prueba') RETURNING id");
    for (const [email, role] of [['prueba.equipo@institucion.co', 'participant'], ['prueba.jefa@institucion.co', 'empresa']]) {
      const u = await seedUser(t.db, { email, role, companyId: co.id });
      const c = t.client();
      await c.login(u.email, u.password);
      for (const r of [await c.get('/afiliados'), await c.post('/afiliados', { acepta: true }), await c.get('/afiliados/panel')]) {
        expect(r.status).toBe(403);
        expect(r.data.error.code).toBe('afiliados_no_disponible');
      }
    }
    expect((await t.db.query('SELECT count(*)::int AS n FROM afiliados a JOIN aula_users u ON u.id = a.user_id WHERE u.company_id = $1', [co.id])).rows[0].n).toBe(0);
  });

  it('un enlace solo lleva a páginas públicas de edvanta.co', () => {
    expect(destinoValido('https://www.edvanta.co/curso-de-x?ref=otro&a=1#temario')).toBe('/curso-de-x?a=1#temario');
    expect(destinoValido('edvanta.co/ebooks')).toBe('/ebooks');
    for (const malo of ['https://otro.com/x', '//otro.com', 'https://edvanta.co@otro.com', 'https://edvanta.co//otro.com', 'javascript:alert(1)', '/admin', '/aula/admin/finanzas', '/api/x', '']) {
      expect(() => destinoValido(malo), malo).toThrow();
    }
    expect(urlDelEnlace({ codigo: 'abc23456', destino: '/x?a=1#t' })).toBe('https://edvanta.co/x?a=1&ref=abc23456#t');
  });

  it('cuenta clics y visitantes, sin repetir recargas ni robots, y guarda solo el sitio de origen', async () => {
    const e = await enlaceDe(ana, '/cursos', { nombre: 'Bio de Instagram', canal: 'instagram' });
    const [v1, v2] = [randomUUID(), randomUUID()];
    expect(await clic(e.codigo, v1, { referrer: 'https://l.instagram.com/?u=secreto' })).toEqual({ ok: true });
    expect(await clic(e.codigo, v1)).toEqual({ ok: true });
    expect(await clic(e.codigo, v2)).toEqual({ ok: true });
    expect(await clic(e.codigo, randomUUID(), { agente: 'Googlebot/2.1' })).toEqual({ ok: false });
    expect(await clic('noexiste9', v1)).toEqual({ ok: false });
    const mio = (await ana.get('/afiliados/enlaces')).data.enlaces.find((x) => x.id === e.id);
    expect(mio).toMatchObject({ clics: 2, visitantes: 2, ventas: 0, canal: 'instagram' });
    const panel = (await ana.get('/afiliados/panel?dias=7')).data;
    expect(panel.actual.clics).toBe(2);
    expect(panel.serie).toHaveLength(7);
    expect(panel.serie.at(-1).clics).toBe(2);
    expect(panel.origenes).toContainEqual({ origen: 'instagram.com', clics: 1 });
    expect(origenDe('https://edvanta.co/x')).toBeNull();
  });

  it('campañas, métricas por enlace, edición y archivo: cada quien solo lo suyo', async () => {
    const { c } = await persona('marta@correo.co');
    await c.post('/afiliados', { acepta: true });
    const uno = await enlaceDe(c, '/ebooks', { nombre: 'Ebooks', canal: 'whatsapp' });
    const dos = await enlaceDe(c, '/cursos', { nombre: 'Cursos' });
    expect((await enlaceDe(c, '/ebooks', { nombre: 'Ebooks', canal: 'whatsapp' })).id).toBe(uno.id);
    await venta(uno.codigo);
    await clic(dos.codigo, randomUUID());

    const { campanas } = (await c.get('/afiliados/campanas')).data;
    expect(campanas.map((x) => [x.destino, x.clics, x.ventas, x.ganado.COP])).toEqual([['/ebooks', 1, 1, 20000], ['/cursos', 1, 0, 0]]);
    const soloDos = (await c.get(`/afiliados/panel?dias=7&enlace=${dos.id}`)).data;
    expect(soloDos.actual).toMatchObject({ clics: 1, ventas: 0 });
    expect((await ana.get(`/afiliados/panel?dias=7&enlace=${uno.id}`)).data.actual).toMatchObject({ clics: 0, ventas: 0 });

    expect((await ana.put(`/afiliados/enlaces/${uno.id}`, { nombre: 'Robado' })).status).toBe(404);
    expect((await c.put(`/afiliados/enlaces/${uno.id}`, { nombre: 'Estado de WhatsApp', canal: 'whatsapp', archivado: true })).status).toBe(200);
    // Archivado, el enlace ya compartido sigue contando.
    await clic(uno.codigo, randomUUID());
    const mio = (await c.get('/afiliados/enlaces')).data.enlaces.find((x) => x.id === uno.id);
    expect(mio).toMatchObject({ nombre: 'Estado de WhatsApp', archivado: true, clics: 2 });
    expect((await c.get('/afiliados/referidos')).data).toEqual({ referidos: [], cursos: [] });
  });

  it('una compra de curso: inscripción, 20 % al confirmarse el pago, y anulada si se devuelve', async () => {
    const e = await enlaceDe(ana, '/cursos');
    const visitante = randomUUID();
    await clic(e.codigo, visitante);
    const { c } = await persona('compradora@correo.co');
    expect((await c.post(`/me/catalog/${curso.id}/enroll`, { visitante })).status).toBe(201);
    const pago = await c.post('/me/checkout', { items: [{ id: `certificado-${curso.id}` }], aceptaTerminos: true, visitante });
    expect(pago.status).toBe(201);
    const ref = pago.data.externalReference;
    expect(await comision(ref)).toMatchObject({ estado: 'iniciada' });
    // Sin confirmar no aparece como ganancia.
    expect((await ana.get('/afiliados/enlaces')).data.enlaces.find((x) => x.id === e.id)).toMatchObject({ inscripciones: 1, ventas: 0, ganado: { COP: 0 } });

    const mp = { id: 9001, status: 'approved', external_reference: ref, transaction_amount: pago.data.total, currency_id: 'COP', metadata: {} };
    await avisoMP(mp);
    await avisoMP(mp);
    expect(await comision(ref)).toMatchObject({ estado: 'aprobada', comision: pago.data.total * 0.2, pago_externo: '9001' });
    expect((await ana.get('/afiliados/enlaces')).data.enlaces.find((x) => x.id === e.id)).toMatchObject({ ventas: 1, ganado: { COP: pago.data.total * 0.2 } });
    // Los referidos dicen qué curso y cuándo, nunca quién.
    const ref1 = (await ana.get('/afiliados/referidos')).data;
    expect(ref1.cursos).toEqual([{ nombre: 'Curso de prueba', total: 1 }]);
    expect(Object.keys(ref1.referidos[0]).sort()).toEqual(['canal', 'curso', 'dia', 'enlace', 'id']);
    const avisos = await t.db.query("SELECT 1 FROM aula_notifications WHERE user_id = $1 AND type = 'afiliado_venta'", [anaUser.id]);
    expect(avisos.rows).toHaveLength(1);

    // Otro cobro con la misma referencia que se devuelve no toca esta comisión.
    await avisoMP({ ...mp, id: 9002, status: 'refunded' });
    expect(await comision(ref)).toMatchObject({ estado: 'aprobada' });
    await avisoMP({ ...mp, transaction_amount_refunded: pago.data.total / 2 });
    expect(await comision(ref)).toMatchObject({ estado: 'aprobada', comision: pago.data.total * 0.1 });
    await avisoMP({ ...mp, status: 'refunded' });
    expect(await comision(ref)).toMatchObject({ estado: 'anulada', comision: 0 });
  });

  it('gana el último enlace, dentro de 30 días; el propio no da comisión', async () => {
    const { c: beto } = await persona('beto@correo.co');
    await beto.post('/afiliados', { acepta: true });
    const [ea, eb] = [await enlaceDe(ana), await enlaceDe(beto)];
    const v = randomUUID();
    const t0 = Date.now();
    await registrarClic(t.db, { codigo: ea.codigo, visitante: v }, new Date(t0 - 10 * 60e3));
    await registrarClic(t.db, { codigo: eb.codigo, visitante: v }, new Date(t0 - 5 * 60e3));
    const intento = (extra = {}, now = new Date(t0)) => anotarIntento(t.db, { visitante: v, referencia: randomUUID(), productos: [], total: 1000, ...extra }, now);
    expect((await intento()).enlaceId).toBe(eb.id);
    await registrarClic(t.db, { codigo: ea.codigo, visitante: v }, new Date(t0 - 60e3));
    expect((await intento()).enlaceId).toBe(ea.id);
    expect(await intento({ userId: anaUser.id })).toBeNull();
    expect(await intento({ correo: 'ANA@correo.co ' })).toBeNull();
    expect(await intento({}, new Date(t0 + 31 * DIA))).toBeNull();
    expect(await anotarIntento(t.db, { visitante: 'no-es-uuid', referencia: 'x', productos: [], total: 1000 })).toBeNull();
  });

  it('si al confirmar el pago el correo es el del afiliado, se anula', async () => {
    const e = await enlaceDe(ana);
    const v = randomUUID(); const referencia = randomUUID();
    await registrarClic(t.db, { codigo: e.codigo, visitante: v });
    await anotarIntento(t.db, { visitante: v, referencia, productos: [], total: 100000 });
    expect(await confirmarComision(t.db, { referencia, pagoExterno: 1, correo: 'ana@correo.co' })).toMatchObject({ estado: 'anulada' });
  });

  it('PayPal: comisión en dólares, y el aviso de devolución la anula', async () => {
    const e = await enlaceDe(ana);
    const { referencia } = await venta(e.codigo, { total: 15, moneda: 'USD', pago: 'CAP1' });
    expect(await comision(referencia)).toMatchObject({ moneda: 'USD', comision: 3 });
    const aviso = crearWebhookPayPal({ paypal: { ambiente: 'sandbox', verificarAviso: async () => true, verCaptura: async () => null }, db: t.db });
    const res = { status() { return this; }, send() { return this; } };
    await aviso({ headers: {}, body: {
      id: 'WH-AFILIADO-1', event_type: 'PAYMENT.CAPTURE.REFUNDED',
      resource: { custom_id: referencia, amount: { value: '15.00' }, links: [{ rel: 'up', href: 'https://api.paypal.com/v2/payments/captures/CAP1' }] },
    } }, res);
    expect(await comision(referencia)).toMatchObject({ estado: 'anulada' });
  });

  it('el pago: solo lo disponible, por el valor exacto, y queda como gasto', async () => {
    const { u, c } = await persona('carla@correo.co');
    const id = (await c.post('/afiliados', { acepta: true })).data.afiliado.id;
    const e = await enlaceDe(c);
    const vieja = await venta(e.codigo, { total: 100000, now: new Date(Date.now() - 20 * DIA) });
    await venta(e.codigo, { total: 50000 });
    const saldo = (await c.get('/afiliados/panel')).data.saldos[0];
    expect(saldo).toEqual({ moneda: 'COP', enValidacion: 10000, disponible: 20000, pagado: 0 });

    const pagar = (valor) => admin.post(`/admin/afiliados/${id}/pagos`, { moneda: 'COP', valor, comprobante: 'TR-1' });
    expect((await pagar(20000)).status).toBe(400); // sin datos de pago
    expect((await c.put('/afiliados/datos-de-pago', { medio: 'cuenta', titular: 'Carla Ruiz', documento: '123456', cuenta: '99999' })).status).toBe(400);
    expect((await c.put('/afiliados/datos-de-pago', { medio: 'nequi', titular: 'Carla Ruiz', documento: '123456', cuenta: '3001234567' })).status).toBe(200);
    expect((await pagar(30000)).data.error.code).toBe('saldo_cambio');
    expect((await pagar(20000)).data).toMatchObject({ valor: 20000, comisiones: 1 });
    expect((await pagar(20000)).data.error.code).toBe('sin_saldo');
    const gasto = (await t.db.query("SELECT * FROM finanzas_movimientos WHERE categoria = 'afiliados'")).rows;
    expect(gasto).toHaveLength(1);
    expect(gasto[0]).toMatchObject({ valor: 20000, tipo: 'gasto', comprobante: 'TR-1' });

    // Se devuelve una venta cuya comisión ya se pagó: se descuenta una vez.
    await revertirComision(t.db, { referencia: vieja.referencia, pagoExterno: vieja.pago });
    await revertirComision(t.db, { referencia: vieja.referencia, pagoExterno: vieja.pago });
    expect((await c.get('/afiliados/panel')).data.saldos[0]).toEqual({ moneda: 'COP', enValidacion: 10000, disponible: -20000, pagado: 20000 });

    const csv = await (await c.raw('GET', '/afiliados/ganancias.csv')).text();
    expect(csv).toContain('Comisión');
    expect(u.id).toBeGreaterThan(0);
  });

  it('suspender corta los clics y los enlaces nuevos; nadie más entra a la administración', async () => {
    const { c } = await persona('dora@correo.co');
    const id = (await c.post('/afiliados', { acepta: true })).data.afiliado.id;
    const e = await enlaceDe(c);
    expect((await c.get('/admin/afiliados')).status).toBe(403);
    expect((await admin.post(`/admin/afiliados/${id}/estado`, { estado: 'suspendido' })).status).toBe(400);
    expect((await admin.post(`/admin/afiliados/${id}/estado`, { estado: 'suspendido', motivo: 'Publicidad engañosa' })).data.estado).toBe('suspendido');
    expect(await clic(e.codigo, randomUUID())).toEqual({ ok: false });
    expect((await c.post('/afiliados/enlaces', { destino: '/cursos' })).status).toBe(403);
    expect((await admin.get('/admin/afiliados')).data.afiliados.length).toBeGreaterThan(3);
  });

  it('la administración anula una comisión sin pagar, con motivo', async () => {
    const e = await enlaceDe(ana);
    const { referencia } = await venta(e.codigo);
    const fila = await comision(referencia);
    expect((await admin.post(`/admin/afiliados/comisiones/${fila.id}/anular`, {})).status).toBe(400);
    expect((await admin.post(`/admin/afiliados/comisiones/${fila.id}/anular`, { motivo: 'Cobro repetido' })).status).toBe(200);
    expect((await admin.post(`/admin/afiliados/comisiones/${fila.id}/anular`, { motivo: 'Cobro repetido' })).status).toBe(409);
  });

  it('lista el curso con su dirección pública, su precio y la comisión', async () => {
    const { productos } = (await ana.get('/afiliados/productos')).data;
    expect(productos.find((p) => p.id === `curso-${curso.id}`)).toMatchObject({ tipo: 'curso', precio: 60000, comision: 12000, destino: expect.stringMatching(/^\/curso-/) });
  });

  it('una guía vendida en Hotmart: 20 % con el aviso de compra, y anulada si se reembolsa', async () => {
    const e = await enlaceDe(ana, '/guia/claude-control-de-calidad-farmaceutica');
    const visitante = randomUUID();
    await clic(e.codigo, visitante);
    const marca = `af_${visitante.replace(/-/g, '')}`;
    const avisar = (event, tx, { origin = { sck: marca, src: 'edv-guia-hero' }, price = { value: 34900, currency_value: 'COP' }, correo = 'guia@correo.co', mas = {} } = {}) => fetch(clics.replace('/afiliados/clic', '/hotmart/webhook'), {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'X-HOTMART-HOTTOK': 'secreto' },
      body: JSON.stringify({ id: tx, event, version: '2.0.0', creation_date: Date.now(), data: { product: { id: 5, name: 'Guía X' }, buyer: { email: correo }, purchase: { transaction: tx, order_date: Date.now(), approved_date: Date.now(), price, origin, ...mas } } }),
    });
    await avisar('PURCHASE_APPROVED', 'HP1');
    await avisar('PURCHASE_COMPLETE', 'HP1');
    expect(await comision('hotmart:HP1')).toMatchObject({ estado: 'aprobada', comision: 6980, moneda: 'COP' });
    const guardada = (await t.db.query("SELECT origen_src, origen_sck FROM ventas_guias WHERE transaccion = 'HP1'")).rows[0];
    expect(guardada).toEqual({ origen_src: 'edv-guia-hero', origen_sck: null });
    await avisar('PURCHASE_REFUNDED', 'HP1');
    expect(await comision('hotmart:HP1')).toMatchObject({ estado: 'anulada' });
    // Un aviso viejo no la revive.
    await avisar('PURCHASE_APPROVED', 'HP1');
    expect(await comision('hotmart:HP1')).toMatchObject({ estado: 'anulada' });

    // Marca en src (go.hotmart.com) y pago en otra moneda: vale el precio de la oferta.
    await avisar('PURCHASE_APPROVED', 'HP2', { origin: { src: `edv-guia-hero-${marca}` }, price: { value: 180, currency_value: 'MXN' }, mas: { original_offer_price: { value: 10, currency_value: 'USD' } } });
    expect(await comision('hotmart:HP2')).toMatchObject({ estado: 'aprobada', comision: 2, moneda: 'USD' });
    // Sin marca, o compra propia: sin comisión.
    await avisar('PURCHASE_APPROVED', 'HP3', { origin: { sck: 'HOTMART_SITE' } });
    await avisar('PURCHASE_APPROVED', 'HP4', { correo: 'ana@correo.co' });
    expect(await comision('hotmart:HP3')).toBeUndefined();
    expect(await comision('hotmart:HP4')).toBeUndefined();
  });
});
