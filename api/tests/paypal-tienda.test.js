/**
 * PayPal en toda la tienda (lib/paypal-tienda.js), 27-dic-2026.
 *
 * Contra PostgreSQL real (PGlite) y un simulador de PayPal con la forma de
 * la API (tests/paypal-simulador.js): sin red y sin cobros reales.
 *
 * Lo que no puede fallar:
 *  - el precio en USD lo pone el servidor (TRM, precio fijo del curso o
 *    precio definido por la dueña) y se guarda con la tasa usada;
 *  - cada intento de pago es UNA orden, y PayPal cobra una vez aunque se
 *    capture cinco veces a la vez;
 *  - la entrega (curso, ebook, guía, correo) pasa una sola vez y solo con
 *    COMPLETED verificado: monto, moneda, referencia y comercio;
 *  - el aviso sin firma no cambia nada; el repetido no se procesa dos veces;
 *  - el reembolso total y el contracargo cierran el acceso;
 *  - nadie consulta ni captura la orden de otra persona.
 */
import { randomUUID } from 'node:crypto';
import express from 'express';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { createRateLimiter } from '../lib/aula/security.js';
import { accesoAlCurso } from '../lib/aula/acceso-pago.js';
import { guardarPdf, idsDeEbooks, leerDescarga, usarAlmacenDeEbooks } from '../lib/ebooks.js';
import { registrarClic } from '../lib/afiliados.js';
import { crearClientePayPal, resumenDeOrden } from '../lib/paypal.js';
import { obtenerTrm, olvidarTrm, precioEnDolares, trmValida } from '../lib/paypal-precios.js';
import {
  conciliarPayPal, cotizarPayPal, idsDelEvento, procesarEventoPayPal, puedePasar, verificarCaptura,
} from '../lib/paypal-tienda.js';
import { crearRutasDeEbooks } from '../routes/ebooks.js';
import { crearWebhookPayPal } from '../routes/paypal-webhook.js';
import { crearSimuladorPayPal } from './paypal-simulador.js';
import { pdfBytes, seedUser, startTestApp } from './helpers.js';

// Una guía con archivo listo (en producción todas siguen sin enlace).
const URL_GUIA = 'https://archivos.edvanta.test/guia-ayunos.pdf';
vi.mock('../lib/descargas.js', async (original) => {
  const m = await original();
  return {
    ...m,
    getDownload: (id) => (id === 'fst-guia-ayunos' ? { name: 'Guía completa de Ayunos', url: URL_GUIA } : m.getDownload(id)),
    tieneEntrega: (id) => id === 'fst-guia-ayunos' || m.tieneEntrega(id),
  };
});

const HOY = new Date().toISOString().slice(0, 10);
const TRM = { valor: 4000, desde: HOY, hasta: HOY, fuente: 'trm-superfinanciera' };
const [EBOOK, EBOOK2, EBOOK3] = idsDeEbooks();
const GUIA = 'fst-guia-ayunos';
const KIT_SIN_ARCHIVO = 'atencion-farmaceutica';
const silencio = { log() {}, error() {}, warn() {}, info() {} };

let t;
let sim;
let trmActual = TRM;
let curso;
let admin;
let webhook;
const sinLimite = { hit: () => true };
const limites = { cotizar: sinLimite, crear: sinLimite, crearPorDuenio: sinLimite, capturar: sinLimite, consultar: sinLimite };
let n = 0;
const intento = () => `intento-prueba-${String(++n).padStart(4, '0')}`;

const participante = async (email) => {
  const u = await seedUser(t.db, { email, firstName: 'Ana', lastName: 'Ruiz' });
  const c = t.client();
  await c.login(u.email, u.password);
  return { u, c };
};
const fila = async (ordenId) => (await t.db.query('SELECT * FROM paypal_ordenes WHERE paypal_order_id = $1', [ordenId])).rows[0];
const correosA = (to) => t.mails.filter((m) => m.to === to);
const firmado = () => ({ 'content-type': 'application/json', 'paypal-transmission-sig': 'firma-valida', 'paypal-transmission-id': 'tx-1' });
const avisar = (evento, headers = firmado()) => fetch(webhook, { method: 'POST', headers, body: typeof evento === 'string' ? evento : JSON.stringify(evento) });
const entrega = () => ({ mailer: { send: async (m) => { t.mails.push(m); return true; } }, siteUrl: 'https://aula.test', apiUrl: 'https://api.aula.test' });

/** Compra de invitada: orden, aprobación en PayPal y captura. */
async function compraDeInvitada({ items, correo, captura = true }) {
  const c = t.client();
  const orden = await c.post('/paypal/ordenes', { items: items.map((id) => ({ id })), correo, intento: intento() });
  expect(orden.status, JSON.stringify(orden.data)).toBe(201);
  if (!captura) return { c, orden: orden.data };
  sim.aprobar(orden.data.ordenId);
  const cap = await c.post(`/paypal/ordenes/${orden.data.ordenId}/capturar`, {}, { headers: { 'X-Paypal-Clave': orden.data.clave } });
  return { c, orden: orden.data, cap };
}

let servidores = [];
beforeAll(async () => {
  process.env.JWT_SECRET = 'secreto-de-prueba-paypal';
  delete process.env.PAYPAL_MERCHANT_ID;
  sim = crearSimuladorPayPal();
  t = await startTestApp({ paypal: sim, trm: async () => trmActual, apiUrl: 'https://api.aula.test', paypalLimites: limites });
  usarAlmacenDeEbooks(t.storage);
  for (const id of [EBOOK, EBOOK2, EBOOK3]) await guardarPdf(id, pdfBytes(5000));

  const a = await seedUser(t.db, { email: 'admin@edvanta.co', role: 'admin' });
  admin = t.client();
  await admin.login(a.email, a.password);
  curso = (await admin.post('/admin/courses', { title: 'Farmacovigilancia internacional', kind: 'edvanta', durationMinutes: 60 })).data;
  const m = (await admin.post(`/admin/courses/${curso.id}/modules`, { title: 'Única' })).data;
  const l = (await admin.post(`/admin/modules/${m.id}/lessons`, { title: 'Clase' })).data;
  await admin.post(`/admin/lessons/${l.id}/blocks`, { type: 'texto', data: { html: '<p>Clase</p>' } });
  await admin.post(`/admin/courses/${curso.id}/publish`, {});
  await t.db.query('UPDATE aula_courses SET certificate_price = 60000 WHERE id = $1', [curso.id]);

  // El webhook como lo monta server.js: cuerpo crudo.
  const app = express();
  app.post('/api/paypal-webhook', express.raw({ type: '*/*', limit: '256kb' }), crearWebhookPayPal({
    paypal: sim, db: t.db, mailer: entrega().mailer, log: silencio,
    env: { SITE_URL: 'https://aula.test', API_URL: 'https://api.aula.test', JWT_SECRET: process.env.JWT_SECRET },
  }));
  app.use('/api', crearRutasDeEbooks({ query: (sql, p) => t.db.query(sql, p) }));
  const s = await new Promise((ok) => { const x = app.listen(0, '127.0.0.1', () => ok(x)); });
  servidores.push(s);
  webhook = `http://127.0.0.1:${s.address().port}/api/paypal-webhook`;
}, 120_000);

afterAll(async () => {
  for (const s of servidores) await new Promise((ok) => s.close(ok));
  await t?.close();
});

beforeEach(() => { trmActual = TRM; });

describe('precio en dólares', () => {
  it('la TRM se valida: rango, unidad, vigencia y atraso', () => {
    const ahora = Date.parse('2026-12-27T15:00:00Z');
    expect(trmValida({ valor: '3850.12', unidad: 'COP', vigenciadesde: '2026-12-24T00:00:00.000', vigenciahasta: '2026-12-26T00:00:00.000' }, ahora))
      .toEqual({ valor: 3850.12, desde: '2026-12-24', hasta: '2026-12-26', fuente: 'trm-superfinanciera' });
    expect(trmValida({ valor: '3850', unidad: 'COP', vigenciadesde: '2026-12-20', vigenciahasta: '2026-12-23' }, ahora)).toBeNull(); // vieja
    expect(trmValida({ valor: '3850', unidad: 'COP', vigenciadesde: '2026-12-28', vigenciahasta: '2026-12-28' }, ahora)).toBeNull(); // futura
    expect(trmValida({ valor: '38', unidad: 'COP', vigenciadesde: '2026-12-27' }, ahora)).toBeNull();
    expect(trmValida({ valor: '3850', unidad: 'USD', vigenciadesde: '2026-12-27' }, ahora)).toBeNull();
    expect(trmValida(null, ahora)).toBeNull();
  });

  it('sin respuesta de datos.gov.co no hay TRM (nunca se inventa una)', async () => {
    olvidarTrm();
    expect(await obtenerTrm({ fetchFn: async () => { throw new Error('sin red'); }, fresco: true })).toBeNull();
    expect(await obtenerTrm({ fetchFn: async () => ({ ok: false, status: 503 }), fresco: true })).toBeNull();
    const ahora = Date.parse(`${HOY}T17:00:00Z`);
    const buena = await obtenerTrm({ ahora, fresco: true, fetchFn: async () => ({ ok: true, json: async () => [{ valor: '4012.5', unidad: 'COP', vigenciadesde: HOY, vigenciahasta: HOY }] }) });
    expect(buena).toMatchObject({ valor: 4012.5 });
    // La caída momentánea usa la TRM vigente que ya se tenía.
    expect(await obtenerTrm({ ahora, fresco: true, fetchFn: async () => { throw new Error('sin red'); } })).toMatchObject({ valor: 4012.5 });
    olvidarTrm();
  });

  it('orden de precios: definido por la dueña, o el precio en pesos a la TRM con 2 decimales (cursos incluidos)', async () => {
    // Desde el 27-dic los cursos ya no tienen precio fijo en USD: su nivel en pesos a la TRM del día.
    expect(await precioEnDolares(t.db, { id: 'certificado-1', cop: 60000, curso: true }, { trm: TRM })).toEqual({ usd: 15, origen: 'trm' });
    expect(await precioEnDolares(t.db, { id: 'certificado-1', cop: 120000, curso: true }, { trm: TRM })).toEqual({ usd: 30, origen: 'trm' });
    expect(await precioEnDolares(t.db, { id: 'certificado-1', cop: 120000, curso: true }, { trm: null })).toBeNull();
    expect(await precioEnDolares(t.db, { id: GUIA, cop: 29900 }, { trm: TRM })).toEqual({ usd: 7.48, origen: 'trm' });
    expect(await precioEnDolares(t.db, { id: GUIA, cop: 29900 }, { trm: null })).toBeNull();
    expect(await precioEnDolares(t.db, { id: GUIA, cop: 29900 }, { trm: TRM, env: { PAYPAL_CONVERSION: 'apagada' } })).toBeNull();
  });

  it('cotización: lo que se cobra, la tasa y su fuente; sin TRM el ebook no se ofrece', async () => {
    const c = t.client();
    const r = await c.post('/paypal/cotizacion', { items: [{ id: EBOOK, price: 1, usd: 0.01 }, { id: GUIA }] });
    expect(r.status).toBe(200);
    expect(r.data).toMatchObject({ moneda: 'USD', disponible: true, totalCop: 129900, totalUsd: 32.48, tasa: { valor: 4000, fuente: 'trm-superfinanciera' } });
    expect(r.data.items.map((i) => [i.id, i.usd, i.origen])).toEqual([[EBOOK, 25, 'trm'], [GUIA, 7.48, 'trm']]);

    trmActual = null;
    const sin = await c.post('/paypal/cotizacion', { items: [{ id: EBOOK }, { id: `certificado-${curso.id}` }] });
    expect(sin.data).toMatchObject({ disponible: false, totalUsd: null });
    expect(sin.data.items.find((i) => i.id === EBOOK).disponible).toBe(false);
    // Sin TRM vigente tampoco el curso: nunca se inventa una tasa.
    expect(sin.data.items.find((i) => i.tipo === 'curso')).toMatchObject({ usd: null, disponible: false });
    const orden = await c.post('/paypal/ordenes', { items: [{ id: EBOOK }], correo: 'sintrm@correo.co', intento: intento() });
    expect(orden.status).toBe(409);
    expect(orden.data.error.code).toBe('sin_precio_usd');
  });

  it('la dueña fija un precio internacional y la tienda lo usa', async () => {
    const r = await admin.put(`/admin/paypal/precios/${EBOOK3}`, { usd: 19.9, nota: 'Precio internacional' });
    expect(r.status).toBe(200);
    expect(r.data).toMatchObject({ productoId: EBOOK3, usd: 19.9, activo: true });
    expect((await admin.put('/admin/paypal/precios/no-existe', { usd: 10 })).status).toBe(404);
    expect((await admin.put(`/admin/paypal/precios/${EBOOK3}`, { usd: 0.5 })).status).toBe(400);
    const otra = t.client();
    expect((await otra.put(`/admin/paypal/precios/${EBOOK3}`, { usd: 1 })).status).toBe(401);
    const q = await otra.post('/paypal/cotizacion', { items: [{ id: EBOOK3 }] });
    expect(q.data.items[0]).toMatchObject({ usd: 19.9, origen: 'precio-usd-definido' });
    expect(q.data.tasa).toBeNull();
    const { rows } = await t.db.query("SELECT 1 FROM aula_audit_log WHERE action = 'pago.paypal_precio'");
    expect(rows).toHaveLength(1);
  });
});

describe('compras con PayPal (sandbox simulado)', () => {
  it('config pública: client id y ambiente, nunca el secreto', async () => {
    const r = await t.client().get('/paypal/config');
    expect(r.data).toEqual({ activo: true, clientId: 'cliente-sandbox', ambiente: 'sandbox', moneda: 'USD', locale: 'es_XC' });
    expect(JSON.stringify(r.data)).not.toMatch(/secret/i);
  });

  it('compra individual de un ebook sin cuenta: cobra una vez, guarda la tasa y entrega el enlace firmado', async () => {
    const { orden, cap } = await compraDeInvitada({ items: [EBOOK], correo: 'Invitada@Correo.co' });
    expect(orden).toMatchObject({ moneda: 'USD', totalUsd: 25, totalCop: 100000, tasa: { valor: 4000 } });
    expect(orden.clave).toMatch(/^[\w-]{40,}$/);
    expect(cap.status).toBe(200);
    expect(cap.data).toMatchObject({ estado: 'completada', entregada: true, totalUsd: 25, mensaje: 'Pago aprobado.' });
    expect(cap.data.correo).toBe('i•••@correo.co');

    const f = await fila(orden.ordenId);
    expect(f).toMatchObject({ estado: 'completada', moneda: 'USD', correo: 'invitada@correo.co', fuente_tasa: 'trm', comercio_id: 'COMERCIO-EDVANTA' });
    expect(Number(f.total_usd)).toBe(25);
    expect(Number(f.tasa_cop_usd)).toBe(4000);
    expect(Number(f.monto_capturado)).toBe(25);
    expect(f.captura_id).toMatch(/^CAP/);
    expect(f.completada_el && f.entregada_el && f.correo_enviado_el).toBeTruthy();
    expect(f.clave_cliente_hash).not.toBe(orden.clave);

    // El cuerpo de la orden: USD, la referencia interna y el monto del servidor.
    const pp = sim.ordenes.get(orden.ordenId);
    expect(pp.purchase_units[0]).toMatchObject({ custom_id: f.referencia, amount: { currency_code: 'USD', value: '25.00' } });
    expect(pp._cuerpo.payment_source.paypal.experience_context.return_url).toBe('https://aula.test/carrito/resultado?paypal=retorno');

    const [correo] = correosA('invitada@correo.co');
    expect(correo.subject).toBe('Tus descargas están listas');
    const enlace = /https:\/\/api\.aula\.test\/api\/ebooks\/descargar\?t=([^"&]+)/.exec(correo.html);
    expect(enlace).toBeTruthy();
    const token = decodeURIComponent(enlace[1]);
    expect(leerDescarga(token)).toEqual({ pago: Number(f.id), id: EBOOK, proveedor: 'paypal' });
    const base = webhook.replace('/paypal-webhook', '');
    const pdf = await fetch(`${base}/ebooks/descargar?t=${encodeURIComponent(token)}`);
    expect(pdf.status).toBe(200);
    expect(pdf.headers.get('content-type')).toBe('application/pdf');
    // Otro ebook con el mismo pago: no.
    const ajeno = token.replace(EBOOK, EBOOK2);
    expect((await fetch(`${base}/ebooks/descargar?t=${encodeURIComponent(ajeno)}`)).status).toBe(403);

    // Volver a la página de resultado solo consulta: no entrega otra vez.
    const c = t.client();
    const consulta = await c.get(`/paypal/ordenes/${orden.ordenId}`, { headers: { 'X-Paypal-Clave': orden.clave } });
    expect(consulta.data).toMatchObject({ estado: 'completada', entregada: true });
    const otraVez = await c.post(`/paypal/ordenes/${orden.ordenId}/capturar`, {}, { headers: { 'X-Paypal-Clave': orden.clave } });
    expect(otraVez.data.estado).toBe('completada');
    expect(correosA('invitada@correo.co')).toHaveLength(1);
  });

  it('varios productos con cuenta: curso + ebook + guía; el curso queda abierto y la guía llega', async () => {
    const { u, c } = await participante('multi@correo.co');
    const r = await c.post('/paypal/ordenes', {
      items: [{ id: `certificado-${curso.id}`, price: 1 }, { id: EBOOK2 }, { id: GUIA }, { id: EBOOK2 }],
      intento: intento(), aceptaTerminos: true,
    });
    expect(r.status).toBe(201);
    expect(r.data.items.map((i) => [i.id, i.usd])).toEqual([[`certificado-${curso.id}`, 15], [EBOOK2, 25], [GUIA, 7.48]]);
    expect(r.data.totalUsd).toBe(47.48);
    expect(r.data.totalCop).toBe(60000 + 100000 + 29900);
    expect((await accesoAlCurso(t.db, u.id, curso.id)).completo).toBe(false);

    sim.aprobar(r.data.ordenId);
    const cap = await c.post(`/paypal/ordenes/${r.data.ordenId}/capturar`, {});
    expect(cap.data).toMatchObject({ estado: 'completada', entregada: true, aprobados: 1 });
    expect(await accesoAlCurso(t.db, u.id, curso.id)).toMatchObject({ completo: true, motivo: 'pagado' });
    const { rows } = await t.db.query('SELECT status, source, currency_id, provider_payment_id FROM aula_certificate_payments WHERE user_id = $1', [u.id]);
    expect(rows).toEqual([{ status: 'aprobado', source: 'paypal', currency_id: 'USD', provider_payment_id: expect.stringMatching(/^CAP/) }]);
    const correos = correosA('multi@correo.co');
    expect(correos.length).toBe(2); // aviso del curso + descargas
    const descargas = correos.find((m) => m.subject === 'Tus descargas están listas');
    expect(descargas.html).toContain(URL_GUIA);
    expect(descargas.html).toContain('/api/ebooks/descargar?t=');
  });

  it('certificación: sin términos no hay orden; sin cuenta pide entrar', async () => {
    const { c } = await participante('cert@correo.co');
    const sin = await c.post('/paypal/ordenes', { items: [{ id: `certificado-${curso.id}` }], intento: intento() });
    expect(sin.status).toBe(400);
    expect(sin.data.error.field).toBe('aceptaTerminos');
    const invitada = await t.client().post('/paypal/ordenes', { items: [{ id: `certificado-${curso.id}` }], correo: 'x@correo.co', aceptaTerminos: true });
    expect(invitada.status).toBe(401);
    expect(invitada.data.error.code).toBe('sin_sesion');
    // La ruta de siempre (/me/paypal/*) usa el mismo servicio.
    const r = await c.post('/me/paypal/orden', { items: [{ id: `certificado-${curso.id}` }], aceptaTerminos: true, volverA: '/aula/curso/x/certificado' });
    expect(r.status).toBe(201);
    expect(r.data).toMatchObject({ moneda: 'USD', total: 15 });
    expect(sim.ordenes.get(r.data.ordenId)._cuerpo.payment_source.paypal.experience_context.return_url)
      .toBe('https://aula.test/aula/curso/x/certificado?paypal=retorno');
    sim.aprobar(r.data.ordenId);
    expect((await c.post('/me/paypal/capturar', { ordenId: r.data.ordenId })).data).toMatchObject({ estado: 'COMPLETED', aprobados: 1 });
    expect((await c.post('/me/paypal/capturar', { ordenId: r.data.ordenId })).data.aprobados).toBe(0);
    // El precio del curso sale de la TRM del día, que la orden guarda para la contabilidad.
    expect(await fila(r.data.ordenId)).toMatchObject({ fuente_tasa: 'trm' });
    expect(Number((await fila(r.data.ordenId)).tasa_cop_usd)).toBe(4000);
    const { rows } = await t.db.query("SELECT 1 FROM aula_audit_log WHERE action = 'pago.aceptacion' AND summary LIKE '%PayPal%'");
    expect(rows.length).toBeGreaterThan(0);
    // Ya pagado: otro intento de comprarlo se rechaza.
    const repetido = await c.post('/paypal/ordenes', { items: [{ id: `certificado-${curso.id}` }], intento: intento(), aceptaTerminos: true });
    expect(repetido.status).toBe(409);
  });

  it('guía sin archivo listo no se cobra (409), igual que con Mercado Pago', async () => {
    const r = await t.client().post('/paypal/ordenes', { items: [{ id: KIT_SIN_ARCHIVO }], correo: 'kit@correo.co' });
    expect(r.status).toBe(409);
    expect(r.data.error.code).toBe('sin_entrega');
    expect((await t.client().post('/paypal/ordenes', { items: [{ id: 'no-existe' }], correo: 'kit@correo.co' })).status).toBe(400);
  });

  it('pago rechazado: no entrega, avisa que reintente y el mismo botón sirve con otra tarjeta', async () => {
    const { c, orden } = await compraDeInvitada({ items: [EBOOK2], correo: 'rechazo@correo.co', captura: false });
    sim.aprobar(orden.ordenId);
    sim.modo(orden.ordenId, 'rechazo');
    const h = { headers: { 'X-Paypal-Clave': orden.clave } };
    const cap = await c.post(`/paypal/ordenes/${orden.ordenId}/capturar`, {}, h);
    expect(cap.data).toMatchObject({ estado: 'rechazada', reintentar: true, entregada: false });
    expect(cap.data.mensaje).toMatch(/No se hizo ningún cobro/);
    expect(correosA('rechazo@correo.co')).toHaveLength(0);
    // Elige otro medio en PayPal (actions.restart) y vuelve a capturar.
    const otra = await c.post(`/paypal/ordenes/${orden.ordenId}/capturar`, {}, h);
    expect(otra.data).toMatchObject({ estado: 'completada', entregada: true });
    expect(correosA('rechazo@correo.co')).toHaveLength(1);
  });

  it('pago cancelado: sin aprobar no se captura ni se entrega; al vencer queda cancelado', async () => {
    const { c, orden } = await compraDeInvitada({ items: [EBOOK], correo: 'cancela@correo.co', captura: false });
    const cap = await c.post(`/paypal/ordenes/${orden.ordenId}/capturar`, {}, { headers: { 'X-Paypal-Clave': orden.clave } });
    expect(cap.data).toMatchObject({ estado: 'creada', entregada: false });
    const antes = sim.cobros;
    // PayPal borra la orden no aprobada; la conciliación (horas después) la cierra.
    sim.vencer(orden.ordenId);
    const r = await conciliarPayPal(t.db, { paypal: sim, entrega: entrega(), ahora: new Date(Date.now() + 4 * 3600 * 1000), log: silencio });
    expect(r.vencidas).toBeGreaterThanOrEqual(1);
    expect((await fila(orden.ordenId)).estado).toBe('cancelada');
    expect(sim.cobros).toBe(antes);
    expect(correosA('cancela@correo.co')).toHaveLength(0);
    // Cancelada: un intento nuevo abre otra orden.
    const nueva = await c.post('/paypal/ordenes', { items: [{ id: EBOOK }], correo: 'cancela@correo.co', intento: intento() });
    expect(nueva.status).toBe(201);
    expect(nueva.data.ordenId).not.toBe(orden.ordenId);
  });

  it('la orden no aprobada en 72 horas se cierra; el curso pendiente queda rechazado', async () => {
    const { u, c } = await participante('vence@correo.co');
    const r = await c.post('/paypal/ordenes', { items: [{ id: `certificado-${curso.id}` }], intento: intento(), aceptaTerminos: true });
    const res = await conciliarPayPal(t.db, { paypal: sim, entrega: entrega(), ahora: new Date(Date.now() + 73 * 3600 * 1000), log: silencio });
    expect(res.vencidas).toBeGreaterThanOrEqual(1);
    expect((await fila(r.data.ordenId)).estado).toBe('cancelada');
    const { rows } = await t.db.query('SELECT status FROM aula_certificate_payments WHERE user_id = $1', [u.id]);
    expect(rows.map((x) => x.status)).toEqual(['rechazado']);
  });

  it('pago pendiente: no entrega; cuando PayPal lo confirma, el aviso entrega una vez', async () => {
    const { c, orden } = await compraDeInvitada({ items: [EBOOK3], correo: 'pendiente@correo.co', captura: false });
    sim.aprobar(orden.ordenId);
    sim.modo(orden.ordenId, 'pendiente');
    const h = { headers: { 'X-Paypal-Clave': orden.clave } };
    const cap = await c.post(`/paypal/ordenes/${orden.ordenId}/capturar`, {}, h);
    expect(cap.data).toMatchObject({ estado: 'pendiente', entregada: false });
    expect(cap.data.mensaje).toMatch(/revisando/);
    expect(correosA('pendiente@correo.co')).toHaveLength(0);
    sim.completarPendiente(orden.ordenId);
    const evento = sim.evento('PAYMENT.CAPTURE.COMPLETED', orden.ordenId);
    const r1 = await avisar(evento);
    expect(r1.status).toBe(200);
    expect(await r1.text()).toBe('completada');
    const r2 = await avisar(evento); // PayPal repite el aviso
    expect(await r2.text()).toBe('duplicado');
    const f = await fila(orden.ordenId);
    expect(f.estado).toBe('completada');
    expect(f.entregada_el).toBeTruthy();
    expect(correosA('pendiente@correo.co')).toHaveLength(1);
    const { rows } = await t.db.query('SELECT intentos, procesado_el, resultado FROM paypal_eventos WHERE evento_id = $1', [evento.id]);
    expect(rows[0]).toMatchObject({ intentos: 2, resultado: 'completada' });
  });

  it('doble clic: el mismo intento es una sola orden y cinco capturas a la vez cobran y entregan una vez', async () => {
    const c = t.client();
    const i = intento();
    const cuerpo = { items: [{ id: EBOOK2 }], correo: 'dobleclic@correo.co', intento: i };
    const creaciones = sim.llamadas.filter(([q]) => q === 'crearOrden').length;
    const [a, b] = await Promise.all([c.post('/paypal/ordenes', cuerpo), c.post('/paypal/ordenes', cuerpo)]);
    expect(a.data.ordenId).toBe(b.data.ordenId);
    expect(a.data.clave).toBe(b.data.clave);
    expect([a.status, b.status].sort()).toEqual([200, 201]);
    expect(sim.llamadas.filter(([q]) => q === 'crearOrden').length).toBe(creaciones + 1);
    const { rows } = await t.db.query("SELECT count(*)::int AS n FROM paypal_ordenes WHERE correo = 'dobleclic@correo.co'");
    expect(rows[0].n).toBe(1);

    sim.aprobar(a.data.ordenId);
    const cobrosAntes = sim.cobros;
    const h = { headers: { 'X-Paypal-Clave': a.data.clave } };
    const caps = await Promise.all(Array.from({ length: 5 }, () => c.post(`/paypal/ordenes/${a.data.ordenId}/capturar`, {}, h)));
    expect(caps.every((x) => x.data.estado === 'completada')).toBe(true);
    expect(sim.cobros).toBe(cobrosAntes + 1);
    // Y el aviso que llega a la vez tampoco entrega de nuevo.
    await avisar(sim.evento('PAYMENT.CAPTURE.COMPLETED', a.data.ordenId));
    expect(correosA('dobleclic@correo.co')).toHaveLength(1);
    // Ya pagada: el mismo intento no abre otra.
    const tercera = await c.post('/paypal/ordenes', cuerpo);
    expect(tercera.status).toBe(409);
    expect(tercera.data.error.code).toBe('ya_pagada');
  });

  it('manipulación de precios: lo que manda el navegador se ignora y un monto capturado distinto no entrega', async () => {
    const c = t.client();
    const r = await c.post('/paypal/ordenes', { items: [{ id: EBOOK, price: 1, unit_price: 1, usd: 0.01 }], total: 0.01, correo: 'trampa@correo.co', intento: intento() });
    expect(r.data.totalUsd).toBe(25);
    expect(sim.ordenes.get(r.data.ordenId).purchase_units[0].amount.value).toBe('25.00');
    // PayPal captura otra cosa (orden alterada): no cuadra, no se entrega.
    sim.aprobar(r.data.ordenId);
    sim.modo(r.data.ordenId, 'monto', 1);
    const cap = await c.post(`/paypal/ordenes/${r.data.ordenId}/capturar`, {}, { headers: { 'X-Paypal-Clave': r.data.clave } });
    expect(cap.data).toMatchObject({ estado: 'error', entregada: false });
    expect((await fila(r.data.ordenId)).estado_detalle).toBe('verificacion: monto');
    expect(correosA('trampa@correo.co')).toHaveLength(0);
  });

  it('pérdida de conexión al capturar: responde «verificando» (202) y la conciliación entrega una vez', async () => {
    const { c, orden } = await compraDeInvitada({ items: [EBOOK3], correo: 'corte@correo.co', captura: false });
    sim.aprobar(orden.ordenId);
    sim.modo(orden.ordenId, 'corte');
    const cobros = sim.cobros;
    const cap = await c.post(`/paypal/ordenes/${orden.ordenId}/capturar`, {}, { headers: { 'X-Paypal-Clave': orden.clave } });
    expect(cap.status).toBe(202);
    expect(cap.data).toMatchObject({ estado: 'verificando', entregada: false });
    expect(cap.data.mensaje).toMatch(/No pagues otra vez/);
    expect(sim.cobros).toBe(cobros + 1); // PayPal sí cobró
    const r = await conciliarPayPal(t.db, { paypal: sim, entrega: entrega(), ahora: new Date(Date.now() + 15 * 60 * 1000), log: silencio });
    expect(r.entregadas).toBeGreaterThanOrEqual(1);
    expect((await fila(orden.ordenId)).estado).toBe('completada');
    await conciliarPayPal(t.db, { paypal: sim, entrega: entrega(), ahora: new Date(Date.now() + 30 * 60 * 1000), log: silencio });
    expect(correosA('corte@correo.co')).toHaveLength(1);
    expect(sim.cobros).toBe(cobros + 1);
  });

  it('PayPal caído al crear la orden: 502, sin cobro; el siguiente intento funciona', async () => {
    const c = t.client();
    sim.caer(1);
    const r = await c.post('/paypal/ordenes', { items: [{ id: EBOOK }], correo: 'caida@correo.co', intento: intento() });
    expect(r.status).toBe(502);
    expect(r.data.error.code).toBe('paypal_error');
    const otra = await c.post('/paypal/ordenes', { items: [{ id: EBOOK }], correo: 'caida@correo.co', intento: intento() });
    expect(otra.status).toBe(201);
  });

  it('solo quien creó la orden la consulta o la captura', async () => {
    const { c, orden } = await compraDeInvitada({ items: [EBOOK], correo: 'duena@correo.co', captura: false });
    const extrana = t.client();
    expect((await extrana.get(`/paypal/ordenes/${orden.ordenId}`)).status).toBe(404);
    expect((await extrana.get(`/paypal/ordenes/${orden.ordenId}`, { headers: { 'X-Paypal-Clave': 'clave-falsa-de-otra-persona-123456789012' } })).status).toBe(404);
    expect((await extrana.post(`/paypal/ordenes/${orden.ordenId}/capturar`, {})).status).toBe(404);
    const { c: otraCuenta } = await participante('otracuenta@correo.co');
    expect((await otraCuenta.post(`/paypal/ordenes/${orden.ordenId}/capturar`, {})).status).toBe(404);
    expect((await extrana.get('/paypal/ordenes/no-valida!')).status).toBe(400);
    expect((await c.get(`/paypal/ordenes/${orden.ordenId}`, { headers: { 'X-Paypal-Clave': orden.clave } })).status).toBe(200);
    // Sin la cabecera del aula, nada que cambie algo.
    expect((await extrana.post(`/paypal/ordenes/${orden.ordenId}/capturar`, {}, { aulaHeader: false })).status).toBe(403);
  });

  it('demasiados intentos seguidos: 429', async () => {
    const original = limites.crear;
    limites.crear = createRateLimiter({ windowMs: 60_000, max: 2 });
    try {
      const c = t.client();
      const estados = [];
      for (let i = 0; i < 3; i += 1) estados.push((await c.post('/paypal/ordenes', { items: [{ id: EBOOK }], correo: `limite${i}@correo.co`, intento: intento() })).status);
      expect(estados).toEqual([201, 201, 429]);
    } finally {
      limites.crear = original;
    }
  });
});

describe('webhook de PayPal', () => {
  it('firma inválida, sin cabeceras o cuerpo roto: 400 y nada cambia', async () => {
    const { orden } = await compraDeInvitada({ items: [EBOOK], correo: 'firma@correo.co', captura: false });
    sim.aprobar(orden.ordenId);
    const evento = sim.evento('CHECKOUT.ORDER.APPROVED', orden.ordenId);
    expect((await avisar(evento, { 'content-type': 'application/json', 'paypal-transmission-sig': 'falsa' })).status).toBe(400);
    expect((await avisar(evento, { 'content-type': 'application/json' })).status).toBe(400);
    expect((await avisar('{no es json', firmado())).status).toBe(400);
    expect((await fila(orden.ordenId)).estado).toBe('creada');
    const { rows } = await t.db.query('SELECT 1 FROM paypal_eventos WHERE evento_id = $1', [evento.id]);
    expect(rows).toHaveLength(0);
    // El cuerpo llega crudo (texto) a la verificación, no un objeto reescrito.
    expect(sim.llamadas.filter(([q]) => q === 'verificarAviso').every(([, tipo]) => tipo === 'string')).toBe(true);
  });

  it('CHECKOUT.ORDER.APPROVED de quien no volvió a la página: se captura y entrega aquí', async () => {
    const { orden } = await compraDeInvitada({ items: [EBOOK2], correo: 'novolvio@correo.co', captura: false });
    sim.aprobar(orden.ordenId);
    const r = await avisar(sim.evento('CHECKOUT.ORDER.APPROVED', orden.ordenId));
    expect(r.status).toBe(200);
    expect((await fila(orden.ordenId)).estado).toBe('completada');
    expect(correosA('novolvio@correo.co')).toHaveLength(1);
  });

  it('PAYMENT.CAPTURE.DENIED no entrega; orden desconocida y evento no atendido responden 200', async () => {
    const r = await avisar({ id: 'WH-DESCONOCIDA', event_type: 'PAYMENT.CAPTURE.COMPLETED', resource: { id: 'CAPNOEXISTE', supplementary_data: { related_ids: { order_id: 'SBXNOEXISTE0001' } } } });
    expect(r.status).toBe(200);
    expect(await r.text()).toBe('legado_sin_cambio');
    const otro = await avisar({ id: 'WH-OTRO', event_type: 'BILLING.SUBSCRIPTION.CREATED', resource: { id: 'I-1' } });
    expect(await otro.text()).toBe('ignorado');
    const sinId = await avisar({ event_type: 'PAYMENT.CAPTURE.COMPLETED', resource: {} });
    expect(sinId.status).toBe(400);
  });

  it('un error pasajero responde 500 (PayPal reintenta) y el reintento procesa', async () => {
    const { orden } = await compraDeInvitada({ items: [EBOOK3], correo: 'reintento@correo.co', captura: false });
    sim.aprobar(orden.ordenId);
    const evento = sim.evento('CHECKOUT.ORDER.APPROVED', orden.ordenId);
    sim.caer(1);
    expect((await avisar(evento)).status).toBe(500);
    const { rows } = await t.db.query('SELECT procesado_el, error FROM paypal_eventos WHERE evento_id = $1', [evento.id]);
    expect(rows[0].procesado_el).toBeNull();
    expect(rows[0].error).toBeTruthy();
    expect((await avisar(evento)).status).toBe(200);
    expect((await fila(orden.ordenId)).estado).toBe('completada');
    expect(correosA('reintento@correo.co')).toHaveLength(1);
  });
});

describe('reembolsos y contracargos', () => {
  it('reembolso parcial: queda el acceso; total: se cierran el curso y las descargas', async () => {
    const { u, c } = await participante('reembolso@correo.co');
    // Un curso nuevo para esta persona.
    const otro = (await admin.post('/admin/courses', { title: 'Curso para reembolsar', kind: 'edvanta', durationMinutes: 30 })).data;
    const m = (await admin.post(`/admin/courses/${otro.id}/modules`, { title: 'Única' })).data;
    const l = (await admin.post(`/admin/modules/${m.id}/lessons`, { title: 'Clase' })).data;
    await admin.post(`/admin/lessons/${l.id}/blocks`, { type: 'texto', data: { html: '<p>Clase</p>' } });
    await admin.post(`/admin/courses/${otro.id}/publish`, {});
    await t.db.query('UPDATE aula_courses SET certificate_price = 60000 WHERE id = $1', [otro.id]);

    const r = await c.post('/paypal/ordenes', { items: [{ id: `certificado-${otro.id}` }, { id: EBOOK }], intento: intento(), aceptaTerminos: true });
    sim.aprobar(r.data.ordenId);
    await c.post(`/paypal/ordenes/${r.data.ordenId}/capturar`, {});
    const f = await fila(r.data.ordenId);
    expect(f.estado).toBe('completada');
    expect((await accesoAlCurso(t.db, u.id, otro.id)).completo).toBe(true);
    const token = decodeURIComponent(/descargar\?t=([^"&]+)/.exec(correosA('reembolso@correo.co').find((x) => x.subject === 'Tus descargas están listas').html)[1]);
    const base = webhook.replace('/paypal-webhook', '');

    // Sin motivo no hay reembolso; una persona sin rol de administración no puede.
    expect((await admin.post(`/admin/paypal/ordenes/${f.id}/reembolso`, {})).status).toBe(400);
    expect((await c.post(`/admin/paypal/ordenes/${f.id}/reembolso`, { motivo: 'quiero mi dinero' })).status).toBe(403);
    expect((await admin.post(`/admin/paypal/ordenes/${f.id}/reembolso`, { motivo: 'archivo dañado', usd: 100 })).status).toBe(400);

    const parcial = await admin.post(`/admin/paypal/ordenes/${f.id}/reembolso`, { motivo: 'Archivo dañado del ebook', usd: 10 });
    expect(parcial.status).toBe(200);
    expect(parcial.data).toMatchObject({ estado: 'reembolso_parcial', reembolso: { estado: 'COMPLETED' } });
    expect(Number((await fila(r.data.ordenId)).monto_reembolsado)).toBe(10);
    expect((await accesoAlCurso(t.db, u.id, otro.id)).completo).toBe(true);
    expect((await fetch(`${base}/ebooks/descargar?t=${encodeURIComponent(token)}`)).status).toBe(200);

    // El aviso del reembolso parcial (y su repetición) no cambia nada más.
    const aviso = sim.evento('PAYMENT.CAPTURE.REFUNDED', r.data.ordenId);
    expect(idsDelEvento(aviso).captura).toBe(f.captura_id);
    expect((await avisar(aviso)).status).toBe(200);
    expect((await fila(r.data.ordenId)).estado).toBe('reembolso_parcial');

    const total = await admin.post(`/admin/paypal/ordenes/${f.id}/reembolso`, { motivo: 'Cobro repetido del curso' });
    expect(total.data.estado).toBe('reembolsada');
    const g = await fila(r.data.ordenId);
    expect(Number(g.monto_reembolsado)).toBe(40);
    expect(g.reembolsada_el).toBeTruthy();
    expect(await accesoAlCurso(t.db, u.id, otro.id)).toMatchObject({ completo: false });
    const { rows } = await t.db.query('SELECT status FROM aula_certificate_payments WHERE user_id = $1 AND course_id = $2', [u.id, otro.id]);
    expect(rows.map((x) => x.status)).toEqual(['reembolsado']);
    expect((await fetch(`${base}/ebooks/descargar?t=${encodeURIComponent(token)}`)).status).toBe(403);
    expect((await admin.post(`/admin/paypal/ordenes/${f.id}/reembolso`, { motivo: 'Otra vez' })).status).toBe(409);
    const bitacora = await t.db.query("SELECT action FROM aula_audit_log WHERE entity_type = 'paypal_orden' AND entity_id = $1 ORDER BY id", [f.id]);
    expect(bitacora.rows.map((x) => x.action)).toEqual(['pago.paypal_reembolso_pedido', 'pago.paypal_reembolso_pedido', 'pago.paypal_reembolso']);

    // Fuera de orden: un COMPLETED que llega después del reembolso no reabre nada.
    expect((await avisar(sim.evento('PAYMENT.CAPTURE.COMPLETED', r.data.ordenId))).status).toBe(200);
    expect((await fila(r.data.ordenId)).estado).toBe('reembolsada');
    expect((await accesoAlCurso(t.db, u.id, otro.id)).completo).toBe(false);
  });

  it('contracargo (PAYMENT.CAPTURE.REVERSED): se cierra el acceso', async () => {
    const { orden } = await compraDeInvitada({ items: [EBOOK2], correo: 'contracargo@correo.co' });
    const aviso = sim.evento('PAYMENT.CAPTURE.REVERSED', orden.ordenId);
    expect((await avisar(aviso)).status).toBe(200);
    expect((await fila(orden.ordenId)).estado).toBe('revertida');
  });
});

describe('afiliados y trazabilidad', () => {
  let codigo;
  const comisionDe = async (referencia) => (await t.db.query("SELECT * FROM afiliados_comisiones WHERE referencia = $1 AND tipo = 'venta'", [referencia])).rows[0];
  const conEnlace = async (correo, items = [EBOOK3]) => {
    const visitante = randomUUID();
    expect((await registrarClic(t.db, { codigo, visitante })).ok).toBe(true);
    const c = t.client();
    const orden = await c.post('/paypal/ordenes', { items: items.map((id) => ({ id })), correo, intento: intento(), visitante });
    expect(orden.status, JSON.stringify(orden.data)).toBe(201);
    return { c, orden: orden.data, referencia: (await fila(orden.data.ordenId)).referencia };
  };

  beforeAll(async () => {
    const { c } = await participante('afiliada@correo.co');
    expect((await c.post('/afiliados', { acepta: true })).status).toBe(201);
    codigo = (await c.post('/afiliados/enlaces', { destino: '/ebooks' })).data.codigo;
  });

  it('la comisión nace con la orden, se aprueba con el cobro verificado y baja con cada reembolso', async () => {
    const { c, orden, referencia } = await conEnlace('cliente.afiliado@correo.co', [EBOOK]);
    const usd = orden.totalUsd;
    const veinte = (base) => Math.round(base * 20) / 100;
    expect(usd).toBeGreaterThan(15);
    // 20 % del total en dólares, con la misma referencia de la orden.
    expect(await comisionDe(referencia)).toMatchObject({ estado: 'iniciada', moneda: 'USD' });
    expect(Number((await comisionDe(referencia)).comision)).toBe(veinte(usd));

    sim.aprobar(orden.ordenId);
    const cap = await c.post(`/paypal/ordenes/${orden.ordenId}/capturar`, {}, { headers: { 'X-Paypal-Clave': orden.clave } });
    expect(cap.data.estado).toBe('completada');
    const f = await fila(orden.ordenId);
    expect(await comisionDe(referencia)).toMatchObject({ estado: 'aprobada', pago_externo: f.captura_id });
    expect(Number((await comisionDe(referencia)).cobrado)).toBe(usd);
    // Volver a capturar o un aviso repetido no da otra comisión.
    await c.post(`/paypal/ordenes/${orden.ordenId}/capturar`, {}, { headers: { 'X-Paypal-Clave': orden.clave } });
    expect((await avisar(sim.evento('PAYMENT.CAPTURE.COMPLETED', orden.ordenId))).status).toBe(200);
    expect((await t.db.query('SELECT count(*)::int AS n FROM afiliados_comisiones WHERE referencia = $1', [referencia])).rows[0].n).toBe(1);

    // Contabilidad: comisión de PayPal y neto recibido en la orden; en finanzas,
    // la venta en USD con la TRM del pago y su equivalente en pesos.
    expect(Number(f.comision_paypal)).toBeGreaterThan(0);
    expect(Number(f.neto_recibido)).toBe(Math.round((usd - Number(f.comision_paypal)) * 100) / 100);
    const { leerVentas } = await import('../lib/finanzas.js');
    const ventas = await leerVentas(t.db, { desde: new Date(Date.now() - 86400e3), hasta: new Date(Date.now() + 86400e3) });
    expect(ventas.find((v) => v.ref === `pp${f.id}`)).toMatchObject({ moneda: 'USD', valor: usd, medio: 'PayPal', tasa: 4000, equivalenteCop: Math.round(usd * 4000) });

    // El panel sigue la venta de punta a punta: orden, captura, tasa y comisión.
    const lista = await admin.get(`/admin/paypal/ordenes?q=${referencia}`);
    expect(lista.status).toBe(200);
    expect(lista.data.ordenes).toEqual([expect.objectContaining({
      referencia, ordenId: orden.ordenId, capturaId: f.captura_id, tasa: 4000, cobrado: usd, totalCop: Number(f.total_cop),
      comisionPayPal: Number(f.comision_paypal), neto: Number(f.neto_recibido),
      afiliado: { enlace: codigo, estado: 'aprobada', comision: veinte(usd), moneda: 'USD' },
    })]);

    // Reembolso parcial: la comisión queda sobre lo que se quedó.
    expect((await admin.post(`/admin/paypal/ordenes/${f.id}/reembolso`, { motivo: 'Archivo dañado', usd: 10 })).data.estado).toBe('reembolso_parcial');
    expect(Number((await comisionDe(referencia)).comision)).toBe(veinte(usd - 10));
    // Un segundo reembolso parcial también cuenta.
    expect((await admin.post(`/admin/paypal/ordenes/${f.id}/reembolso`, { motivo: 'Otro archivo dañado', usd: 5 })).data.estado).toBe('reembolso_parcial');
    expect(Number((await fila(orden.ordenId)).monto_reembolsado)).toBe(15);
    expect(Number((await comisionDe(referencia)).comision)).toBe(veinte(usd - 15));
    // Reembolso total: la comisión se anula.
    expect((await admin.post(`/admin/paypal/ordenes/${f.id}/reembolso`, { motivo: 'Cobro repetido' })).data.estado).toBe('reembolsada');
    expect(await comisionDe(referencia)).toMatchObject({ estado: 'anulada' });
  });

  it('un cobro que no cuadra no aprueba la comisión; comprar por el propio enlace no la da', async () => {
    const { c, orden, referencia } = await conEnlace('cliente.monto@correo.co', [EBOOK2]);
    sim.aprobar(orden.ordenId);
    sim.modo(orden.ordenId, 'monto', '1.00');
    await c.post(`/paypal/ordenes/${orden.ordenId}/capturar`, {}, { headers: { 'X-Paypal-Clave': orden.clave } });
    expect((await fila(orden.ordenId)).estado).toBe('error');
    expect((await comisionDe(referencia)).estado).toBe('iniciada');

    const propia = await conEnlace('afiliada@correo.co', [EBOOK2]);
    expect(await comisionDe(propia.referencia)).toBeUndefined();
  });

  it('el webhook de una compra pendiente aprueba la comisión cuando PayPal confirma', async () => {
    const { c, orden, referencia } = await conEnlace('cliente.pendiente@correo.co', [EBOOK3]);
    sim.aprobar(orden.ordenId);
    sim.modo(orden.ordenId, 'pendiente');
    expect((await c.post(`/paypal/ordenes/${orden.ordenId}/capturar`, {}, { headers: { 'X-Paypal-Clave': orden.clave } })).data.estado).toBe('pendiente');
    expect((await comisionDe(referencia)).estado).toBe('iniciada');
    sim.completarPendiente(orden.ordenId);
    expect((await avisar(sim.evento('PAYMENT.CAPTURE.COMPLETED', orden.ordenId))).status).toBe(200);
    expect(await comisionDe(referencia)).toMatchObject({ estado: 'aprobada', moneda: 'USD' });
  });
});

describe('reglas puras', () => {
  it('después de un cobro el estado solo avanza', () => {
    expect(puedePasar('creada', 'completada')).toBe(true);
    expect(puedePasar('completada', 'pendiente')).toBe(false);
    expect(puedePasar('completada', 'creada')).toBe(false);
    expect(puedePasar('reembolsada', 'completada')).toBe(false);
    expect(puedePasar('completada', 'reembolso_parcial')).toBe(true);
    expect(puedePasar('reembolso_parcial', 'reembolsada')).toBe(true);
    expect(puedePasar('error', 'completada')).toBe(false);
    expect(puedePasar('error', 'reembolsada')).toBe(true);
    expect(puedePasar('rechazada', 'completada')).toBe(true);
  });

  it('la captura se verifica: orden, moneda, monto, referencia y comercio que recibe', () => {
    const o = { paypal_order_id: 'SBX1', total_usd: '25.00', referencia: 'ref-1', comercio_id: 'COM-1' };
    const pp = (cambios = {}) => ({
      id: cambios.id || 'SBX1',
      purchase_units: [{
        custom_id: 'ref-1',
        payee: { merchant_id: cambios.comercio || 'COM-1' },
        payments: { captures: [{ id: 'C1', status: 'COMPLETED', custom_id: cambios.ref || 'ref-1', amount: { currency_code: cambios.moneda || 'USD', value: cambios.valor || '25.00' } }] },
      }],
    });
    expect(verificarCaptura(o, pp(), {})).toBeNull();
    expect(verificarCaptura(o, pp({ id: 'SBX2' }), {})).toBe('orden');
    expect(verificarCaptura(o, pp({ moneda: 'COP' }), {})).toBe('moneda');
    expect(verificarCaptura(o, pp({ valor: '24.99' }), {})).toBe('monto');
    expect(verificarCaptura(o, pp({ ref: 'otra' }), {})).toBe('referencia');
    expect(verificarCaptura(o, pp({ comercio: 'COM-2' }), {})).toBe('comercio');
    expect(verificarCaptura(o, pp(), { PAYPAL_MERCHANT_ID: 'COM-EDVANTA' })).toBe('comercio');
    expect(verificarCaptura(o, pp({ comercio: 'COM-EDVANTA' }), { PAYPAL_MERCHANT_ID: 'COM-EDVANTA' })).toBeNull();
  });

  it('un aviso de otro ambiente (sandbox en live) no toca la orden', async () => {
    const vivo = crearSimuladorPayPal({ ambiente: 'live' });
    const { orden } = await compraDeInvitada({ items: [EBOOK], correo: 'ambiente@correo.co', captura: false });
    const r = await procesarEventoPayPal(t.db, { paypal: vivo, evento: { id: 'WH-AMB-1', event_type: 'CHECKOUT.ORDER.APPROVED', resource: { id: orden.ordenId } }, log: silencio });
    expect(r).toEqual({ codigo: 200, resultado: 'otro_ambiente' });
    expect((await fila(orden.ordenId)).estado).toBe('creada');
  });

  it('la cotización sin cuenta deja ver el precio del curso (sin crear nada)', async () => {
    const q = await cotizarPayPal(t.db, { items: [{ id: `certificado-${curso.id}` }], trmFn: async () => TRM });
    expect(q).toMatchObject({ disponible: true, totalUsd: 15, tasa: { valor: 4000, fuente: 'trm-superfinanciera' } });
  });
});

describe('cliente de PayPal (sin red)', () => {
  const responder = (j, status = 200) => ({ ok: status < 400, status, text: async () => JSON.stringify(j) });

  it('token, Request-Id en crear y capturar, y ORDER_ALREADY_CAPTURED consulta en vez de cobrar', async () => {
    const llamadas = [];
    const fetchFn = async (url, opts) => {
      llamadas.push({ url, method: opts.method, headers: opts.headers, body: opts.body });
      if (url.endsWith('/v1/oauth2/token')) return responder({ access_token: 'tok', expires_in: 3600 });
      if (url.endsWith('/v2/checkout/orders')) return responder({ id: 'ORD1', status: 'PAYER_ACTION_REQUIRED', links: [{ rel: 'payer-action', href: 'https://www.sandbox.paypal.com/checkoutnow?token=ORD1' }] });
      if (url.endsWith('/capture')) return responder({ name: 'UNPROCESSABLE_ENTITY', details: [{ issue: 'ORDER_ALREADY_CAPTURED' }] }, 422);
      if (url.endsWith('/v2/checkout/orders/ORD1')) return responder({ id: 'ORD1', status: 'COMPLETED' });
      return responder({}, 404);
    };
    const cli = crearClientePayPal({ env: { PAYPAL_CLIENT_ID: 'id', PAYPAL_CLIENT_SECRET: 's' }, fetchFn });
    expect(cli.ambiente).toBe('sandbox');
    const creada = await cli.crearOrden({ intent: 'CAPTURE' }, { idempotencia: 'edv-orden-abc' });
    expect(creada).toMatchObject({ id: 'ORD1', aprobarUrl: 'https://www.sandbox.paypal.com/checkoutnow?token=ORD1' });
    expect(llamadas[1].headers['PayPal-Request-Id']).toBe('edv-orden-abc');
    expect(await cli.capturarOrden('ORD1')).toEqual({ id: 'ORD1', status: 'COMPLETED' });
    expect(llamadas.find((l) => l.url.endsWith('/capture')).headers['PayPal-Request-Id']).toBe('edv-captura-ORD1');
    expect(llamadas[0].url).toBe('https://api-m.sandbox.paypal.com/v1/oauth2/token');
    expect(llamadas.filter((l) => l.url.endsWith('/token'))).toHaveLength(1);
    expect(crearClientePayPal({ env: { PAYPAL_CLIENT_ID: 'a', PAYPAL_CLIENT_SECRET: 'b', PAYPAL_ENV: 'live' }, fetchFn }).ambiente).toBe('live');
    expect(crearClientePayPal({ env: { PAYPAL_CLIENT_ID: ' ', PAYPAL_CLIENT_SECRET: 'b' } })).toBeNull();
    // El secreto no aparece en ninguna llamada fuera del token (Basic, codificado).
    expect(llamadas.slice(1).some((l) => JSON.stringify(l).includes('Basic'))).toBe(false);
  });

  it('la verificación del aviso manda el cuerpo exacto que llegó', async () => {
    let enviado = null;
    const fetchFn = async (url, opts) => {
      if (url.endsWith('/token')) return responder({ access_token: 'tok', expires_in: 3600 });
      enviado = opts.body;
      return responder({ verification_status: 'SUCCESS' });
    };
    const cli = crearClientePayPal({ env: { PAYPAL_CLIENT_ID: 'id', PAYPAL_CLIENT_SECRET: 's', PAYPAL_WEBHOOK_ID: 'WH-ID' }, fetchFn });
    const crudo = '{"id":"WH-1",  "event_type":"PAYMENT.CAPTURE.COMPLETED","resource":{"amount":{"value":"25.00"},"nota":"Caf\\u00e9"}}';
    const headers = { 'paypal-auth-algo': 'SHA256withRSA', 'paypal-cert-url': 'https://api.paypal.com/cert', 'paypal-transmission-id': 't1', 'paypal-transmission-sig': 'sig', 'paypal-transmission-time': '2026-12-27T00:00:00Z' };
    expect(await cli.verificarAviso(headers, crudo)).toBe(true);
    expect(enviado.endsWith(`"webhook_event":${crudo}}`)).toBe(true);
    expect(JSON.parse(enviado)).toMatchObject({ webhook_id: 'WH-ID', transmission_id: 't1', webhook_event: { id: 'WH-1' } });
    // Sin PAYPAL_WEBHOOK_ID o sin cabeceras: no se acepta.
    const sinId = crearClientePayPal({ env: { PAYPAL_CLIENT_ID: 'id', PAYPAL_CLIENT_SECRET: 's' }, fetchFn });
    expect(await sinId.verificarAviso(headers, crudo)).toBe(false);
    expect(await cli.verificarAviso({}, crudo)).toBe(false);
  });

  it('credenciales de otro ambiente: el diagnóstico lo dice sin mostrar valores', async () => {
    const fetchFn = async () => responder({ error: 'invalid_client', error_description: 'Client Authentication failed' }, 401);
    const cli = crearClientePayPal({ env: { PAYPAL_CLIENT_ID: 'id', PAYPAL_CLIENT_SECRET: 's', PAYPAL_ENV: 'live' }, fetchFn });
    expect(await cli.probarCredenciales()).toEqual({ ok: false, ambiente: 'live', error: 'invalid_client' });
  });

  it('resumen de una orden reembolsada', () => {
    const r = resumenDeOrden({ id: 'X', status: 'COMPLETED', purchase_units: [{ custom_id: 'r', payee: { merchant_id: 'M' }, payments: { captures: [{ id: 'C', status: 'REFUNDED', custom_id: 'r', amount: { currency_code: 'USD', value: '25.00' } }] } }] });
    expect(r).toMatchObject({ estado: 'REFUNDED', capturaId: 'C', monto: 25, moneda: 'USD', comercio: 'M' });
  });
});
