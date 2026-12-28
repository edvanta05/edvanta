/**
 * «Completa tu perfil» (correos-perfil.js): a quién le llega cada correo,
 * que trate lo primero que falta, que nunca se repita ni salga antes de
 * cinco días, que se detenga con el perfil listo y que respete las bajas,
 * el horario y el freno.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { pngBytes, seedUser, startTestApp, uploadFile } from './helpers.js';
import { audienciaDePerfil, correoQueToca, correrCorreosPerfil, ejemploDePerfil, PERFIL } from '../lib/aula/correos-perfil.js';
import { AUTOMATICOS, encenderAutomatico, modosDeAutomaticos } from '../lib/aula/correos-panel.js';

// Lunes 4 de enero de 2027, 10:00 en Bogotá.
const AHORA = new Date('2027-01-04T15:00:00Z');
const DIA = 24 * 60 * 60 * 1000;
const despues = (dias, horas = 0) => new Date(AHORA.getTime() + dias * DIA + horas * 3600_000);
const SITIO = 'https://aula.test';

describe('correos para completar el perfil', () => {
  let t; let ahora = AHORA;
  const gente = {};
  const enviados = [];
  const mailer = { send: async (m) => { enviados.push(m); return `perfil-${enviados.length}`; } };
  const vuelta = (now, modo = 'enviar') => correrCorreosPerfil(t.db, mailer, { modo, now, siteUrl: SITIO, secreto: 'secreto-de-prueba' });
  const para = (k) => enviados.filter((m) => m.to === gente[k].email);
  const c = (k) => gente[k].c;

  async function entra(k, datos = {}, { dias = 10 } = {}) {
    const u = await seedUser(t.db, { email: `${k}@perfil.co`, firstName: k[0].toUpperCase() + k.slice(1), ...datos });
    await t.db.query('UPDATE aula_users SET created_at = $2 WHERE id = $1', [u.id, despues(-dias)]);
    const cl = t.client();
    if (u.password && ['participant', 'docente'].includes(u.role)) await cl.login(u.email, u.password);
    gente[k] = { ...u, c: cl };
  }
  const foto = async (k) => {
    const r = await uploadFile(c(k), { purpose: 'perfil', filename: `${k}.png`, bytes: pngBytes(600) });
    expect(r.done?.status).toBe(200);
    return r.id;
  };

  beforeAll(async () => {
    t = await startTestApp({ now: () => ahora });
    ahora = despues(-3);
    const empresa = (await t.db.query("INSERT INTO aula_companies (name) VALUES ('Clínica de Prueba') RETURNING id")).rows[0].id;
    await entra('ana');
    await entra('beto');
    await entra('cata');
    await entra('dani', {}, { dias: 1 });
    await entra('eli');
    await entra('jefa', { role: 'admin' });
    await entra('gerente', { role: 'empresa', companyId: empresa });
    await entra('ines', { companyId: empresa });
    await entra('doc', { role: 'docente' });

    // Beto: foto, titular y ciudad; le falta la trayectoria.
    expect((await c('beto').put('/perfil', { fotoId: await foto('beto'), titular: 'QF de calidad', ciudad: 'Cali' })).status).toBe(200);
    // Cata: perfil listo.
    expect((await c('cata').put('/perfil', { fotoId: await foto('cata'), titular: 'QF clínica', ciudad: 'Bogotá' })).status).toBe(200);
    expect((await c('cata').post('/perfil/experiencia', { cargo: 'Química farmacéutica', organizacion: 'Clínica del Norte', desde: '2021-03' })).status).toBe(201);
    // Eli se dio de baja.
    await t.db.query("INSERT INTO correos_bajas (correo, origen) VALUES ('eli@perfil.co', 'enlace')");
    // A Beto lo visitó Cata y le escribió un mensaje que no ha leído.
    expect((await c('cata').get(`/perfil/${gente.beto.id}?origen=colegas`)).status).toBe(200);
    expect((await c('cata').post(`/mensajes/con/${gente.beto.id}`, { texto: 'Hola, Beto. ¿Trabajas en calidad?' })).status).toBe(201);
    ahora = AHORA;
  }, 120_000);
  afterAll(async () => { await t.close(); });

  it('elige lo primero que falta y no repite', () => {
    const nada = { foto_id: null, titular: '', ciudad: '', con_experiencia: false, con_educacion: false };
    expect(correoQueToca(nada)).toBe('perfil-foto');
    expect(correoQueToca(nada, ['perfil-foto'])).toBe('perfil-trayectoria');
    expect(correoQueToca(nada, ['perfil-foto', 'perfil-trayectoria'])).toBeNull();
    // Ya no hay correo para «dejarse ver»: todos los perfiles se ven.
    expect(correoQueToca({ ...nada, foto_id: 1, titular: 'QF', ciudad: 'Cali', con_educacion: true })).toBeNull();
    expect(correoQueToca({ ...nada, foto_id: 1, titular: 'QF', ciudad: 'Cali' })).toBe('perfil-trayectoria');
  });

  it('nace apagado y en simulación solo cuenta', async () => {
    expect(await vuelta(AHORA, null)).toEqual({ modo: 'apagada', personas: 0, enviados: 0 });
    // Ana, Beto, Inés y el docente. No: Cata (lista), Dani (cuenta nueva), Eli (baja), la administración ni la empresa.
    expect(await vuelta(AHORA, 'simular')).toEqual({ modo: 'simular', personas: 4, enviados: 0 });
    expect(enviados).toHaveLength(0);
    expect((await audienciaDePerfil(t.db, { now: AHORA, tope: 100 })).map((f) => f.correo).sort())
      .toEqual(['ana@perfil.co', 'beto@perfil.co', 'doc@perfil.co', 'ines@perfil.co']);
  });

  it('no sale nada antes del lunes 28 de diciembre de 2026 a las 8:00 en Bogotá', async () => {
    expect(PERFIL.desde.toISOString()).toBe('2026-12-28T13:00:00.000Z');
    // Domingo 27, 10:00 en Bogotá: en horario, pero todavía no.
    expect(await vuelta(new Date('2026-12-27T15:00:00Z'))).toMatchObject({ enviados: 0, espera: '2026-12-28T13:00:00.000Z' });
    expect(await vuelta(new Date('2026-12-28T12:59:00Z'))).toMatchObject({ enviados: 0 });
    expect(enviados).toHaveLength(0);
  });

  it('queda encendida, y el panel apaga y enciende cualquier automático', async () => {
    expect((await modosDeAutomaticos(t.db, {}))['correos-perfil'].modo).toBe('enviar');
    // La variable del servidor manda sobre el panel.
    expect((await modosDeAutomaticos(t.db, { CORREOS_PERFIL: 'apagado' }))['correos-perfil'].modo).toBe(null);
    for (const clave of Object.keys(AUTOMATICOS)) {
      await encenderAutomatico(t.db, clave, true, null, {});
      expect((await modosDeAutomaticos(t.db, {}))[clave].modo).toBe('enviar');
      await encenderAutomatico(t.db, clave, false, null, {});
      expect((await modosDeAutomaticos(t.db, {}))[clave].modo).toBe(null);
    }
    await encenderAutomatico(t.db, 'correos-perfil', true, null, {});
  });

  it('fuera del horario no envía', async () => {
    // 3:00 en Bogotá.
    expect(await vuelta(new Date('2027-01-04T08:00:00Z'))).toMatchObject({ enviados: 0 });
    expect(enviados).toHaveLength(0);
  });

  it('cada quien recibe lo que le falta, con su enlace de baja y sin vender', async () => {
    expect((await vuelta(AHORA)).enviados).toBe(4);
    const [ana] = para('ana');
    expect(ana.subject).toBe('Ana, tus colegas ya te pueden encontrar en Edvanta');
    expect(ana.html).toContain('Tu foto');
    expect(ana.html).toContain('Tu titular');
    expect(ana.html).toContain(`${SITIO}/aula/perfil?`);
    // El video de un minuto: la miniatura enlazada y el enlace en el texto.
    expect(ana.html).toContain(`${SITIO}/img/correos/tutorial-perfil.jpg`);
    expect(ana.html).toContain(`${SITIO}/tutoriales/completa-tu-perfil?utm_source=correo&amp;utm_medium=email&amp;utm_campaign=perfil-completo&amp;utm_content=perfil-foto-video`);
    expect(ana.html).toContain('Mira el video de un minuto');
    expect(ana.headers['List-Unsubscribe']).toContain('/api/correos/baja?i=');
    expect(ana.html).not.toMatch(/COP|\$\s?\d|certificado de aprobación/i);

    const [beto] = para('beto');
    expect(beto.subject).toBe('Beto, cuenta tu trayectoria en cinco minutos');
    // Lo que cuenta de Beto es real: una visita y un mensaje sin leer.
    expect(beto.html).toContain('una persona visitó');
    expect(beto.html).toContain('una conversación');
    expect(beto.html).not.toContain('certificados de Edvanta ya');
    expect(beto.html).toContain('perfil-trayectoria-video');

    // Quien estudia con su institución entra por el campus.
    expect(para('ines')[0].html).toContain(`${SITIO}/campus/perfil?`);
    for (const k of ['cata', 'dani', 'eli', 'jefa', 'gerente']) expect(para(k)).toHaveLength(0);
  });

  it('no repite ni escribe antes de cinco días', async () => {
    // Al día siguiente solo entra Dani, que ya cumple dos días con su cuenta.
    expect((await vuelta(despues(1))).enviados).toBe(1);
    expect(para('dani')).toHaveLength(1);
    expect((await vuelta(despues(4, 20))).enviados).toBe(0);
    expect((await vuelta(despues(5, 1))).enviados).toBe(3);
    expect(para('ana').map((m) => m.subject)).toEqual([
      'Ana, tus colegas ya te pueden encontrar en Edvanta',
      'Ana, cuenta tu trayectoria en cinco minutos',
    ]);
    // A Beto solo le faltaba la trayectoria, y ese correo ya lo recibió.
    expect(para('beto')).toHaveLength(1);
  });

  it('se detiene cuando el perfil está listo, y nunca pasa de dos', async () => {
    ahora = despues(6);
    expect((await c('ana').put('/perfil', { fotoId: await foto('ana'), titular: 'QF hospitalaria', ciudad: 'Pasto' })).status).toBe(200);
    expect((await c('ana').post('/perfil/educacion', { institucion: 'Universidad de Nariño', titulo: 'Química Farmacéutica', desde: 2015 })).status).toBe(201);
    // Dani recibe el segundo. Inés y el docente ya recibieron los dos; Ana está lista; Beto recibió el que le tocaba.
    expect((await vuelta(despues(11))).enviados).toBe(1);
    expect(para('dani')).toHaveLength(2);
    expect(para('ana')).toHaveLength(2);
    expect(para('beto')).toHaveLength(1);
    expect(para('ines')).toHaveLength(2);
    expect(para('doc')).toHaveLength(2);
    // Nunca un tercero.
    expect((await vuelta(despues(17))).enviados).toBe(0);
    expect((await vuelta(despues(23))).enviados).toBe(0);
  });

  it('una baja lo detiene', async () => {
    await entra('fede', {}, { dias: 3 });
    await t.db.query("INSERT INTO correos_bajas (correo, origen) VALUES ('fede@perfil.co', 'enlace')");
    expect((await audienciaDePerfil(t.db, { now: despues(30), tope: 100 })).map((f) => f.correo)).not.toContain('fede@perfil.co');
  });

  it('con dos quejas por spam se detiene solo', async () => {
    await entra('gabi', {}, { dias: 3 });
    const { rows } = await t.db.query("SELECT resend_id, correo FROM embudo_correos WHERE clave = 'perfil-completo' AND enviado LIMIT 2");
    for (const [i, r] of rows.entries()) {
      await t.db.query(
        "INSERT INTO crm_correo_eventos (evento_id, tipo, resend_id, correo, huella, ocurrido_el) VALUES ($1, 'queja', $2, $3, $4, NOW())",
        [`queja-${i}`, r.resend_id, r.correo, String(i).repeat(64)],
      );
    }
    const r = await vuelta(despues(30));
    expect(r).toMatchObject({ enviados: 0, detenida: 'freno-por-quejas' });
    expect(para('gabi')).toHaveLength(0);
  });

  it('está en el panel, apagado, con un ejemplo', async () => {
    expect(AUTOMATICOS['correos-perfil']).toMatchObject({ variable: 'CORREOS_PERFIL', nombre: 'Completar el perfil profesional' });
    const m = ejemploDePerfil(SITIO, 'Karla', `${SITIO}/api/correos/baja?i=1&t=x`);
    expect(m.subject).toBe('Karla, tus colegas ya te pueden encontrar en Edvanta');
    expect(m.html).toContain('Dejar de recibir estos correos');
  });
});
