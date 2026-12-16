/**
 * Correos por Brevo (16-dic: Brevo reemplaza a Resend).
 *
 * Lo que importa:
 *  · con BREVO_API_KEY el correo sale por Brevo, con el remitente de
 *    FROM_EMAIL separado en nombre y correo; Resend queda de respaldo;
 *  · el id del correo se guarda sin < >: Brevo lo devuelve con ellos al
 *    enviar y sin ellos en el webhook, y el CRM une los dos por ese id;
 *  · el webhook solo entra con el token, registra cada aviso una vez,
 *    guarda el clic sin su consulta y suprime rebotes permanentes y quejas.
 */
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import express from 'express';
import { enviarCorreo, idDeMensaje, proveedorDeCorreo, separarRemitente } from '../lib/correo.js';
import { supresionDeBrevo, verificarTokenBrevo } from '../lib/aula/correo-eventos.js';
import { crearRutaDeEventosBrevo } from '../routes/correo-eventos.js';
import { createTestDb } from './helpers.js';

const CLAVES = ['BREVO_API_KEY', 'RESEND_API_KEY', 'FROM_EMAIL'];

describe('envío (lib/correo.js)', () => {
  const antes = Object.fromEntries(CLAVES.map((k) => [k, process.env[k]]));
  const poner = (valores) => {
    for (const k of CLAVES) {
      if (valores[k] === undefined) delete process.env[k];
      else process.env[k] = valores[k];
    }
  };
  afterEach(() => {
    poner(antes);
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('el id es el mismo con o sin < >, y el remitente se separa', () => {
    expect(idDeMensaje('<20261216.1@smtp-relay.mailin.fr>')).toBe('20261216.1@smtp-relay.mailin.fr');
    expect(idDeMensaje('20261216.1@smtp-relay.mailin.fr')).toBe('20261216.1@smtp-relay.mailin.fr');
    expect(idDeMensaje('')).toBeNull();
    expect(separarRemitente('Edvanta <contacto@edvanta.co>')).toEqual({ name: 'Edvanta', email: 'contacto@edvanta.co' });
    expect(separarRemitente('"Biblioteca KH" <contacto@edvanta.co>')).toEqual({ name: 'Biblioteca KH', email: 'contacto@edvanta.co' });
    expect(separarRemitente('contacto@edvanta.co')).toEqual({ email: 'contacto@edvanta.co' });
  });

  it('con BREVO_API_KEY sale por Brevo aunque también haya Resend', async () => {
    poner({ BREVO_API_KEY: 'xkeysib-prueba', RESEND_API_KEY: 're_prueba', FROM_EMAIL: 'Edvanta <contacto@edvanta.co>' });
    const llamada = vi.fn(async () => new Response(JSON.stringify({ messageId: '<abc.1@smtp-relay.mailin.fr>' }), { status: 201 }));
    vi.stubGlobal('fetch', llamada);

    const r = await enviarCorreo({
      to: 'ana@prueba.co', subject: 'Hola', html: '<p>Hola</p>',
      headers: { 'List-Unsubscribe': '<https://edvanta.co/baja>' },
      tags: [{ name: 'campana', value: 'ruta gratuita' }],
    });

    expect(proveedorDeCorreo()).toBe('brevo');
    expect(r).toEqual({ ok: true, id: 'abc.1@smtp-relay.mailin.fr' });
    const [url, init] = llamada.mock.calls[0];
    expect(url).toBe('https://api.brevo.com/v3/smtp/email');
    expect(init.headers['api-key']).toBe('xkeysib-prueba');
    expect(JSON.parse(init.body)).toEqual({
      sender: { name: 'Edvanta', email: 'contacto@edvanta.co' },
      to: [{ email: 'ana@prueba.co' }],
      subject: 'Hola',
      htmlContent: '<p>Hola</p>',
      headers: { 'List-Unsubscribe': '<https://edvanta.co/baja>' },
      tags: ['campana:ruta_gratuita'],
    });
  });

  it('si Brevo rechaza o no responde, devuelve ok false sin lanzar', async () => {
    poner({ BREVO_API_KEY: 'xkeysib-prueba', FROM_EMAIL: 'contacto@edvanta.co' });
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.stubGlobal('fetch', vi.fn(async () => new Response('{"code":"unauthorized"}', { status: 401 })));
    expect(await enviarCorreo({ to: 'a@b.co', subject: 'x', html: 'x' })).toEqual({ ok: false, id: null });
    vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('sin red'); }));
    expect(await enviarCorreo({ to: 'a@b.co', subject: 'x', html: 'x' })).toEqual({ ok: false, id: null });
  });

  it('sin Brevo usa Resend; sin ninguno o sin remitente no envía', async () => {
    poner({ RESEND_API_KEY: 're_prueba', FROM_EMAIL: 'Edvanta <contacto@edvanta.co>' });
    const llamada = vi.fn(async () => new Response(JSON.stringify({ id: 're_123' }), { status: 200 }));
    vi.stubGlobal('fetch', llamada);
    expect(await enviarCorreo({ to: 'a@b.co', subject: 'x', html: 'x' })).toEqual({ ok: true, id: 're_123' });
    expect(llamada.mock.calls[0][0]).toBe('https://api.resend.com/emails');

    vi.spyOn(console, 'warn').mockImplementation(() => {});
    poner({ FROM_EMAIL: 'contacto@edvanta.co' });
    expect(await enviarCorreo({ to: 'a@b.co', subject: 'x', html: 'x' })).toEqual({ ok: false, id: null });
    poner({ BREVO_API_KEY: 'xkeysib-prueba' });
    expect(await enviarCorreo({ to: 'a@b.co', subject: 'x', html: 'x' })).toEqual({ ok: false, id: null });
    expect(llamada).toHaveBeenCalledTimes(1);
  });
});

describe('token y supresión de Brevo', () => {
  it('acepta el token por Bearer o por X-Webhook-Token; nada más', () => {
    expect(verificarTokenBrevo({ token: 't0k3n', autorizacion: 'Bearer t0k3n' }).ok).toBe(true);
    expect(verificarTokenBrevo({ token: 't0k3n', encabezado: 't0k3n' }).ok).toBe(true);
    expect(verificarTokenBrevo({ token: 't0k3n', autorizacion: 'Bearer otro' }).ok).toBe(false);
    expect(verificarTokenBrevo({ token: 't0k3n' }).ok).toBe(false);
    expect(verificarTokenBrevo({ token: null, encabezado: 't0k3n' }).ok).toBe(false);
  });

  it('suprimen el rebote permanente, el correo inválido, la queja y el bloqueo', () => {
    expect(supresionDeBrevo('hard_bounce')).toBe('rebote');
    expect(supresionDeBrevo('invalid_email')).toBe('rebote');
    expect(supresionDeBrevo('spam')).toBe('queja');
    expect(supresionDeBrevo('blocked', 'previously marked as spam')).toBe('queja');
    expect(supresionDeBrevo('blocked', 'hard bounce')).toBe('rebote');
    expect(supresionDeBrevo('soft_bounce')).toBeNull();
    expect(supresionDeBrevo('delivered')).toBeNull();
  });
});

describe('webhook de Brevo (HTTP + PostgreSQL)', () => {
  const TOKEN = 'token-de-prueba-del-webhook';
  let pglite;
  let db;
  let server;
  let base;

  const aviso = (event, extra = {}) => ({
    event, email: 'Ana@Prueba.co', id: 42, date: '2026-12-16 15:00:00', ts: 1797433200,
    'message-id': 'abc.1@smtp-relay.mailin.fr', ts_event: 1797433200, ts_epoch: 1797433200123,
    subject: 'Tu acceso', tags: ['campana:ruta_gratuita'], ...extra,
  });
  const enviar = (cuerpo, encabezados = { authorization: `Bearer ${TOKEN}` }, ruta = '') => fetch(`${base}${ruta}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...encabezados },
    body: typeof cuerpo === 'string' ? cuerpo : JSON.stringify(cuerpo),
  });
  const eventos = async () => (await db.query(
    'SELECT tipo, resend_id, correo, enlace, campana, detalle FROM crm_correo_eventos ORDER BY id',
  )).rows;

  beforeAll(async () => {
    ({ pglite, db } = await createTestDb());
    const app = express();
    // Como en server.js: el parser JSON general no toca esta ruta.
    app.use((req, res, next) => (req.path.startsWith('/api/correos/brevo') ? next() : express.json()(req, res, next)));
    app.use('/api/correos/brevo', crearRutaDeEventosBrevo({ db, token: TOKEN }));
    app.use('/sin-token', crearRutaDeEventosBrevo({ db, token: null }));
    server = await new Promise((resolve) => { const s = app.listen(0, '127.0.0.1', () => resolve(s)); });
    base = `http://127.0.0.1:${server.address().port}/api/correos/brevo`;
  });

  afterAll(async () => {
    await new Promise((resolve) => server.close(resolve));
    await pglite.close();
  });

  it('sin token configurado 503; con token ausente o distinto 401; JSON roto 400', async () => {
    const sinToken = await fetch(base.replace('/api/correos/brevo', '/sin-token'), { method: 'POST', body: '{}' });
    expect(sinToken.status).toBe(503);
    expect((await enviar(aviso('delivered'), {})).status).toBe(401);
    expect((await enviar(aviso('delivered'), { authorization: 'Bearer otro' })).status).toBe(401);
    expect((await enviar('{roto')).status).toBe(400);
    expect(await eventos()).toEqual([]);
  });

  it('registra la entrega una sola vez, con el id del envío y la campaña', async () => {
    expect((await enviar(aviso('delivered'))).status).toBe(200);
    expect((await enviar(aviso('delivered'), { 'x-webhook-token': TOKEN })).status).toBe(200); // repetido
    expect(await eventos()).toEqual([{
      tipo: 'entregado', resend_id: idDeMensaje('<abc.1@smtp-relay.mailin.fr>'), correo: 'ana@prueba.co',
      enlace: null, campana: 'ruta_gratuita', detalle: {},
    }]);
  });

  it('el clic se guarda sin la consulta (puede llevar un token)', async () => {
    await enviar(aviso('click', { link: 'https://edvanta.co/aula/acceso?token=secreto#x', ts_epoch: 1797433260000 }));
    const clic = (await eventos()).find((e) => e.tipo === 'clic');
    expect(clic.enlace).toBe('https://edvanta.co/aula/acceso');
  });

  it('el rebote permanente suprime; el temporal no; los avisos en lote entran todos', async () => {
    const r = await enviar([
      aviso('soft_bounce', { email: 'temporal@prueba.co', 'message-id': 'm2@relay', reason: 'mailbox full' }),
      aviso('hard_bounce', { email: 'vuelve@prueba.co', 'message-id': 'm3@relay', reason: 'user unknown' }),
      aviso('unsubscribed', { email: 'otro@prueba.co', 'message-id': 'm4@relay' }),
    ]);
    expect(r.status).toBe(200);
    const rebotes = (await eventos()).filter((e) => e.tipo === 'rebote');
    expect(rebotes.map((e) => [e.correo, e.detalle.tipo])).toEqual([
      ['temporal@prueba.co', 'Temporary'], ['vuelve@prueba.co', 'Permanent'],
    ]);
    const { rows: bajas } = await db.query('SELECT correo, origen FROM correos_bajas ORDER BY correo');
    expect(bajas).toEqual([{ correo: 'vuelve@prueba.co', origen: 'rebote' }]);
  });

  it('la queja suprime como queja; un evento que no se usa se ignora', async () => {
    expect((await enviar(aviso('spam', { email: 'queja@prueba.co', 'message-id': 'm5@relay' }))).status).toBe(200);
    expect((await enviar(aviso('proxy_open', { email: 'nadie@prueba.co' }))).status).toBe(200);
    const { rows: [baja] } = await db.query("SELECT origen FROM correos_bajas WHERE correo = 'queja@prueba.co'");
    expect(baja.origen).toBe('queja');
    expect((await eventos()).some((e) => e.correo === 'nadie@prueba.co')).toBe(false);
  });
});
