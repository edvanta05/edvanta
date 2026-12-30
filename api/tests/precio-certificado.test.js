/**
 * Precio del certificado por país y con descuento real.
 *
 *  - sin precio de lista, se cobra el precio del curso (o el del país) y
 *    no se anuncia descuento;
 *  - un «precio antes» solo existe con un plazo o una fecha que lo limite;
 *  - vencido el plazo, se cobra el precio de lista;
 *  - el checkout cobra lo mismo que dice la ficha, según el país.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { seedUser, startTestApp } from './helpers.js';
import { NIVELES_DE_PRECIO, OFERTA_CERTIFICADO, listaDe, precioDelCertificado } from '../lib/precio-certificado.js';
import { paisDeSolicitud } from '../lib/pais-por-ip.js';
import { revisionIncluida } from '../lib/aula/checkout.js';

const curso = { certificate_price: 60000 };
const ahora = new Date('2026-11-18T12:00:00-05:00');

describe('precioDelCertificado', () => {
  const nivel = (precio) => ({ certificate_price: precio });

  it('sin oferta configurada cobra el precio del curso y no anuncia descuento', () => {
    const p = precioDelCertificado(curso, { pais: 'MX', ahora, oferta: {} });
    expect(p).toMatchObject({ precio: 60000, lista: null, conDescuento: false, descuentoPct: 0 });
  });

  it('la oferta vigente es la que decidió Karla (27-dic): cuatro niveles, 30 % los primeros 7 días y lista hasta 180.000', () => {
    expect(OFERTA_CERTIFICADO).toMatchObject({ descuentoDeBienvenidaPct: 30, listaMaxima: 180000, diasDeLaOferta: 7, paisPorDefecto: 'CO' });
    expect(NIVELES_DE_PRECIO.map((n) => n.precio)).toEqual([120000, 100000, 80000, 60000]);
    const tabla = NIVELES_DE_PRECIO.map((n) => precioDelCertificado(nivel(n.precio), { pais: 'CO', ahora }));
    expect(tabla.map((p) => [p.precio, p.lista, p.descuentoPct, p.nivel])).toEqual([
      [120000, 171000, 30, 'especializado'],
      [100000, 143000, 30, 'avanzado'],
      [80000, 114000, 30, 'profesional'],
      [60000, 86000, 30, 'esencial'],
    ]);
    // La lista nunca pasa de 180.000 (incluye la comisión del medio de pago).
    expect(precioDelCertificado(nivel(150000), { pais: 'CO', ahora })).toMatchObject({ precio: 150000, lista: 180000, descuentoPct: 17 });
    expect(listaDe(200000)).toBeNull();
    // Sin país conocido, o desde un país sin descuento regional, lo mismo que en Colombia: ya no hay recargo.
    expect(precioDelCertificado(curso, { pais: null, ahora })).toMatchObject({ precio: 60000, lista: 86000 });
    expect(precioDelCertificado(curso, { pais: 'MX', ahora })).toMatchObject({ precio: 60000, lista: 86000 });
    // Una inscripción anterior al lanzamiento cuenta sus 7 días desde el lanzamiento.
    const vieja = precioDelCertificado(curso, { pais: 'CO', inscritoEl: '2026-10-01T00:00:00-05:00', ahora });
    expect(vieja).toMatchObject({ precio: 60000, conDescuento: true });
    expect(vieja.venceEl).toBe(new Date('2026-11-25T00:00:00-05:00').toISOString());
    expect(precioDelCertificado(curso, { pais: 'CO', inscritoEl: '2026-10-01', ahora: new Date('2026-11-26') }).precio).toBe(86000);
  });

  it('un curso sin costo sigue sin costo', () => {
    expect(precioDelCertificado({ certificate_price: null }, { ahora }).precio).toBe(0);
    expect(precioDelCertificado({ certificate_price: 0 }, { pais: 'BO', ahora }).precio).toBe(0);
  });

  it('descuento por país: baja el precio y la lista de ese país, redondeados a mil', () => {
    expect(precioDelCertificado(nivel(120000), { pais: 'PE', ahora })).toMatchObject({ precio: 102000, lista: 146000, descuentoPais: 15, descuentoPct: 30 });
    expect(precioDelCertificado(nivel(120000), { pais: 'BO', ahora })).toMatchObject({ precio: 84000, lista: 120000, descuentoPais: 30 });
    expect(precioDelCertificado(nivel(60000), { pais: 'VE', ahora })).toMatchObject({ precio: 42000, lista: 60000 });
    expect(precioDelCertificado(nivel(120000), { pais: 'US', ahora })).toMatchObject({ precio: 120000, descuentoPais: 0 });
    // Configurable: un país nuevo en la tabla.
    const oferta = { ...OFERTA_CERTIFICADO, descuentoPorPais: { MX: 10 } };
    expect(precioDelCertificado(nivel(100000), { pais: 'MX', ahora, oferta }).precio).toBe(90000);
  });

  it('un precio de lista sin plazo ni fecha no se anuncia', () => {
    const p = precioDelCertificado(curso, { pais: 'CO', ahora, oferta: { descuentoDeBienvenidaPct: 30 } });
    expect(p).toMatchObject({ precio: 60000, lista: null, conDescuento: false });
  });

  it('con plazo desde la inscripción: descuento dentro del plazo y precio de lista después', () => {
    const oferta = { descuentoDeBienvenidaPct: 30, diasDeLaOferta: 7 };
    const dentro = precioDelCertificado(nivel(100000), { pais: 'CO', inscritoEl: '2026-11-15T12:00:00-05:00', ahora, oferta });
    expect(dentro).toMatchObject({ precio: 100000, lista: 143000, descuentoPct: 30, conDescuento: true });
    expect(dentro.venceEl).toBe(new Date('2026-11-22T12:00:00-05:00').toISOString());
    const fuera = precioDelCertificado(nivel(100000), { pais: 'CO', inscritoEl: '2026-11-01T12:00:00-05:00', ahora, oferta });
    expect(fuera).toMatchObject({ precio: 143000, conDescuento: false });
    // Quien aún no se inscribe ve el plazo completo desde hoy.
    expect(precioDelCertificado(nivel(100000), { pais: 'AR', ahora, oferta })).toMatchObject({ precio: 100000, conDescuento: true });
  });

  it('con fecha de campaña: al vencer rige el precio de lista', () => {
    const oferta = { descuentoDeBienvenidaPct: 30, hasta: '2026-12-31T23:59:59-05:00' };
    expect(precioDelCertificado(curso, { ahora, oferta }).conDescuento).toBe(true);
    expect(precioDelCertificado(curso, { ahora: new Date('2027-01-02'), oferta }).precio).toBe(86000);
  });

  it('cumple la promesa anterior: quien se inscribió antes del cambio paga 60.000 (65.000 desde otros países) hasta que vence su plazo', () => {
    const dia = new Date('2026-12-27T12:00:00-05:00');
    const antes = '2026-12-24T09:00:00-05:00';
    expect(precioDelCertificado(nivel(120000), { pais: 'CO', inscritoEl: antes, ahora: dia })).toMatchObject({ precio: 60000, lista: 171000, conDescuento: true });
    expect(precioDelCertificado(nivel(120000), { pais: 'MX', inscritoEl: antes, ahora: dia }).precio).toBe(65000);
    // Lo menor: si el precio nuevo es más bajo, ese.
    expect(precioDelCertificado(nivel(120000), { pais: 'BO', inscritoEl: antes, ahora: dia }).precio).toBe(65000);
    expect(precioDelCertificado(nivel(60000), { pais: 'BO', inscritoEl: antes, ahora: dia }).precio).toBe(42000);
    // Vencido su plazo, la lista nueva (menor que la anterior de 199.000).
    expect(precioDelCertificado(nivel(120000), { pais: 'CO', inscritoEl: antes, ahora: new Date('2027-01-01T12:00:00-05:00') }).precio).toBe(171000);
    // Quien se inscribe con los precios nuevos paga el de su nivel.
    expect(precioDelCertificado(nivel(120000), { pais: 'CO', inscritoEl: '2026-12-29T09:00:00-05:00', ahora: new Date('2026-12-30T09:00:00-05:00') }).precio).toBe(120000);
  });

  it('el país sale de Cloudflare y se ignoran los desconocidos', () => {
    expect(paisDeSolicitud({ headers: { 'cf-ipcountry': 'co' } })).toBe('CO');
    expect(paisDeSolicitud({ headers: { 'cf-ipcountry': 'XX' } })).toBeNull();
    expect(paisDeSolicitud({ headers: { 'cf-ipcountry': 'T1' } })).toBeNull();
    expect(paisDeSolicitud({ headers: {} })).toBeNull();
  });
});

describe('precio por país en la API y en el checkout', () => {
  let t;
  let cursoId;
  const preferencias = [];
  const crearPreferencia = async (body) => {
    preferencias.push(body);
    return { id: `pref-${preferencias.length}`, init_point: 'https://mp.test/checkout' };
  };
  const original = { ...OFERTA_CERTIFICADO };
  const BO = { headers: { 'CF-IPCountry': 'BO' } };
  const CO = { headers: { 'CF-IPCountry': 'CO' } };

  beforeAll(async () => {
    t = await startTestApp({ crearPreferencia, trm: async () => ({ valor: 4000, desde: '2026-12-27', hasta: '2026-12-28', fuente: 'trm-superfinanciera' }) });
    const admin = await seedUser(t.db, { email: 'admin@edvanta.co', role: 'admin' });
    const a = t.client();
    await a.login(admin.email, admin.password);
    const c = (await a.post('/admin/courses', { title: 'Farmacovigilancia', kind: 'edvanta' })).data;
    const m = (await a.post(`/admin/courses/${c.id}/modules`, { title: 'Única' })).data;
    const l = (await a.post(`/admin/modules/${m.id}/lessons`, { title: 'Clase' })).data;
    await a.post(`/admin/lessons/${l.id}/blocks`, { type: 'texto', data: { html: '<p>Hola</p>' } });
    await a.post(`/admin/courses/${c.id}/publish`, {});
    // Nivel avanzado: 100.000 en Colombia (lista 143.000); Bolivia tiene 30 % de descuento regional.
    await t.db.query('UPDATE aula_courses SET certificate_price = 100000 WHERE id = $1', [c.id]);
    cursoId = c.id;
    // Sin fecha de lanzamiento ni promesa anterior: la prueba no depende del día en que corre.
    Object.assign(OFERTA_CERTIFICADO, { lanzamiento: null, promesaAnterior: null, hasta: null });
  }, 120_000);
  afterAll(async () => {
    Object.assign(OFERTA_CERTIFICADO, original);
    await t.close();
  });

  it('la ficha recibe el precio del país de quien mira, sin caché', async () => {
    const anon = t.client();
    const bo = await anon.get(`/precio-certificado/${cursoId}`, BO);
    expect(bo.status).toBe(200);
    expect(bo.headers.get('cache-control')).toMatch(/no-store/);
    expect(bo.data).toMatchObject({ precio: 70000, lista: 100000, descuentoPct: 30, conDescuento: true, pais: 'BO', moneda: 'COP', descuentoPais: 30 });
    expect((await anon.get(`/precio-certificado/${cursoId}`, CO)).data).toMatchObject({ precio: 100000, lista: 143000, nivel: 'avanzado' });
    expect((await anon.get('/precio-certificado/999999', CO)).status).toBe(404);
  });

  it('informa PayPal en dólares solo si está configurado (16-dic)', async () => {
    const anon = t.client();
    const antes = { id: process.env.PAYPAL_CLIENT_ID, secreto: process.env.PAYPAL_CLIENT_SECRET };
    const volver = (k, v) => { if (v === undefined) delete process.env[k]; else process.env[k] = v; };
    try {
      delete process.env.PAYPAL_CLIENT_ID;
      delete process.env.PAYPAL_CLIENT_SECRET;
      expect((await anon.get(`/precio-certificado/${cursoId}`, CO)).data.paypal).toBeUndefined();
      process.env.PAYPAL_CLIENT_ID = 'cliente-de-prueba';
      expect((await anon.get(`/precio-certificado/${cursoId}`, CO)).data.paypal).toBeUndefined();
      process.env.PAYPAL_CLIENT_SECRET = 'secreto-de-prueba';
      // El precio en pesos de esa persona a la TRM del día: 100.000 / 4.000 = USD 25; desde Bolivia, 70.000 / 4.000.
      expect((await anon.get(`/precio-certificado/${cursoId}`, CO)).data.paypal).toEqual({ activo: true, usd: 25 });
      expect((await anon.get(`/precio-certificado/${cursoId}`, BO)).data.paypal).toEqual({ activo: true, usd: 17.5 });
    } finally {
      volver('PAYPAL_CLIENT_ID', antes.id);
      volver('PAYPAL_CLIENT_SECRET', antes.secreto);
    }
  });

  it('el checkout cobra el precio del país, no el que manda el navegador', async () => {
    const u = await seedUser(t.db, { email: 'ana@correo.bo', firstName: 'Ana', lastName: 'Ruiz' });
    const c = t.client();
    await c.login(u.email, u.password);
    await c.post(`/me/catalog/${cursoId}/enroll`, {});
    const pago = await c.post('/me/checkout', { aceptaTerminos: true, items: [{ id: `certificado-${cursoId}`, price: 1 }] }, BO);
    expect(pago.status).toBe(201);
    expect(preferencias.at(-1).items[0]).toMatchObject({ unit_price: 70000, currency_id: 'COP' });
    const cert = await c.get(`/me/courses/${cursoId}/certificate`, BO);
    expect(cert.data.pago).toMatchObject({ precio: 70000, lista: 100000, conDescuento: true });
  });

  it('vencido el plazo desde la inscripción, cobra el precio de lista', async () => {
    const u = await seedUser(t.db, { email: 'luis@correo.co' });
    const c = t.client();
    await c.login(u.email, u.password);
    await c.post(`/me/catalog/${cursoId}/enroll`, {});
    await t.db.query("UPDATE aula_enrollments SET assigned_at = NOW() - INTERVAL '30 days' WHERE user_id = $1", [u.id]);
    await c.post('/me/checkout', { aceptaTerminos: true, items: [{ id: `certificado-${cursoId}` }] }, CO);
    expect(preferencias.at(-1).items[0].unit_price).toBe(143000);
  });

  it('el correo de vencimiento sale una vez, con 48 horas o menos de plazo y con los precios reales', async () => {
    const { correrEmbudoProgramado } = await import('../lib/aula/embudo-programado.js');
    const u = await seedUser(t.db, { email: 'vence@correo.co', firstName: 'Paula' });
    const c = t.client();
    await c.login(u.email, u.password);
    await c.post(`/me/catalog/${cursoId}/enroll`, {});
    const enviados = [];
    const mailer = { send: async (m) => { enviados.push(m); return true; } };
    const dia = 24 * 60 * 60 * 1000;
    // A los 3 días todavía no.
    expect((await correrEmbudoProgramado(t.db, mailer, { now: new Date(Date.now() + 3 * dia) })).porVencer).toBe(0);
    // A los 6 días (queda 1): sí, una sola vez.
    const seis = new Date(Date.now() + 6 * dia);
    expect((await correrEmbudoProgramado(t.db, mailer, { now: seis })).porVencer).toBe(1);
    const correo = enviados.find((m) => /^Tu precio de \$100\.000 termina el/.test(m.subject));
    expect(correo.html).toContain('COP 100.000');
    expect(correo.html).toContain('COP 143.000');
    expect((await correrEmbudoProgramado(t.db, mailer, { now: seis })).porVencer).toBe(0);
  });

  it('la revisión de actividades es del camino con certificado: gratis no, pagado sí', async () => {
    const u = await seedUser(t.db, { email: 'sofia@correo.co' });
    const c = t.client();
    await c.login(u.email, u.password);
    await c.post(`/me/catalog/${cursoId}/enroll`, {});
    expect(await revisionIncluida(t.db, u.id, cursoId)).toBe(false);
    await t.db.query(
      "INSERT INTO aula_certificate_payments (user_id, course_id, status, source, approved_at) VALUES ($1, $2, 'aprobado', 'admin', NOW())",
      [u.id, cursoId],
    );
    expect(await revisionIncluida(t.db, u.id, cursoId)).toBe(true);
    // Un curso sin costo de certificado conserva la revisión para todos.
    await t.db.query('UPDATE aula_courses SET certificate_price = NULL WHERE id = $1', [cursoId]);
    const otro = await seedUser(t.db, { email: 'mario@correo.co' });
    expect(await revisionIncluida(t.db, otro.id, cursoId)).toBe(true);
    await t.db.query('UPDATE aula_courses SET certificate_price = 100000 WHERE id = $1', [cursoId]);
  });
});
