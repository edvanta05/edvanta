/**
 * Correos de acompañamiento al equipo de una institución (correos-equipo.js):
 * quién recibe cada uno, que nunca se repitan, que respeten las bajas y la
 * institución que no los quiere, y que ninguno venda.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { seedUser, startTestApp } from './helpers.js';
import { audienciaDelEquipo, correrCorreosEquipo } from '../lib/aula/correos-equipo.js';
import { emitirYAvisar } from '../lib/aula/certificado-automatico.js';
import { armarCorreo } from '../lib/aula/correos-embudo.js';

// Lunes 4 de enero de 2027, 10:00 en Bogotá.
const AHORA = new Date('2027-01-04T15:00:00Z');
const DIA = 24 * 60 * 60 * 1000;
const despues = (dias, horas = 0) => new Date(AHORA.getTime() + dias * DIA + horas * 3600_000);

describe('correos al equipo de una institución', () => {
  let t; let curso; let leccion; let empresaId; let ana; let beto; let solo; let jefa;
  const enviados = [];
  const mailer = { send: async (m) => { enviados.push(m); return `id-${enviados.length}`; } };
  const vuelta = (now, modo = 'enviar') => correrCorreosEquipo(t.db, mailer, { modo, now, siteUrl: 'https://aula.test' });
  const para = (correo) => enviados.filter((m) => m.to === correo);

  beforeAll(async () => {
    t = await startTestApp();
    const admin = await seedUser(t.db, { email: 'admin@edvanta.co', role: 'admin' });
    const a = t.client();
    await a.login(admin.email, admin.password);
    curso = (await a.post('/admin/courses', { title: 'Curso de Farmacovigilancia', kind: 'edvanta', durationMinutes: 120 })).data;
    const m = (await a.post(`/admin/courses/${curso.id}/modules`, { title: 'Única' })).data;
    leccion = (await a.post(`/admin/modules/${m.id}/lessons`, { title: 'Clase única' })).data;
    await a.post(`/admin/lessons/${leccion.id}/blocks`, { type: 'texto', data: { html: '<p>Hola</p>' } });
    expect((await a.post(`/admin/courses/${curso.id}/publish`, {})).status).toBeLessThan(300);
    await t.db.query('UPDATE aula_courses SET certificate_price = 60000 WHERE id = $1', [curso.id]);
    empresaId = (await a.post('/admin/companies', { name: 'Institución de Prueba' })).data.id;

    ana = await seedUser(t.db, { email: 'prueba.ana@institucion.co', firstName: 'Ana', companyId: empresaId });
    beto = await seedUser(t.db, { email: 'prueba.beto@institucion.co', firstName: 'Beto', companyId: empresaId });
    jefa = await seedUser(t.db, { email: 'prueba.jefa@institucion.co', firstName: 'Lucía', role: 'empresa', companyId: empresaId });
    solo = await seedUser(t.db, { email: 'prueba.solo@clinica.co', firstName: 'Solo' });
    expect((await a.post('/admin/assignments', { targetType: 'empresa', targetIds: [empresaId], courseIds: [curso.id] })).status).toBeLessThan(300);
    // El profesional se inscribe por su cuenta: a él no le llega nada de esto.
    const s = t.client();
    await s.login(solo.email, solo.password);
    expect((await s.post(`/me/catalog/${curso.id}/enroll`, {})).status).toBeLessThan(300);
    // Todos se inscribieron ayer.
    await t.db.query('UPDATE aula_enrollments SET assigned_at = $1', [despues(-1)]);
  }, 120_000);
  afterAll(async () => { await t.close(); });

  it('nace apagado y en simulación solo cuenta', async () => {
    expect(await vuelta(AHORA, null)).toEqual({ modo: 'apagada', personas: 0, enviados: 0 });
    // Ana y Beto (bienvenida) y la jefa (resumen del lunes).
    expect(await vuelta(AHORA, 'simular')).toEqual({ modo: 'simular', personas: 3, enviados: 0 });
    expect(enviados).toHaveLength(0);
  });

  it('el lunes da la bienvenida al equipo y el resumen a quien lo administra, una sola vez y sin vender', async () => {
    expect((await vuelta(AHORA)).enviados).toBe(3);
    expect(para(solo.email)).toHaveLength(0);
    const [bienvenida] = para(ana.email);
    expect(bienvenida.subject).toBe('Ana, tu capacitación en Institución de Prueba ya está lista');
    expect(bienvenida.html).toContain('Certificado incluido');
    // El equipo estudia en el campus de su institución, no en el aula del
    // profesional: sus correos llevan allá.
    expect(bienvenida.html).toContain('https://aula.test/campus/');
    expect(bienvenida.html).not.toMatch(/https:\/\/aula\.test\/aula\//);
    const [resumen] = para(jefa.email);
    expect(resumen.subject).toBe('Lucía, así va la capacitación de Institución de Prueba esta semana');
    expect(resumen.html).toContain('https://aula.test/campus/equipo');
    for (const m of enviados) {
      expect(m.html).not.toMatch(/COP|\$\s?\d|Estudia con certificado|afiliad/i);
    }
    // La segunda vuelta no repite nada.
    expect((await vuelta(despues(0, 2))).enviados).toBe(0);
  });

  it('fuera del horario no envía', async () => {
    await t.db.query("UPDATE aula_enrollments SET due_at = $1 WHERE user_id = $2", [despues(3), ana.id]);
    expect((await vuelta(despues(0, 12))).enviados).toBe(0); // 22:00 en Bogotá
  });

  it('avisa la fecha límite, uno por persona al día, y de nuevo si la fecha cambia', async () => {
    expect((await vuelta(despues(1))).enviados).toBe(1);
    expect(para(ana.email).map((m) => m.subject)).toContain(`Ana, tu curso Curso de Farmacovigilancia vence el ${new Date(despues(3)).toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'America/Bogota' })}`);
    expect((await vuelta(despues(1, 3))).enviados).toBe(0);
    await t.db.query('UPDATE aula_enrollments SET due_at = $1 WHERE user_id = $2', [despues(4), ana.id]);
    expect((await vuelta(despues(2))).enviados).toBe(1);
    expect(para(ana.email).filter((m) => /vence el/.test(m.subject))).toHaveLength(2);
  });

  it('a los 4 días sin empezar, recuerda; respeta las bajas y la institución que no los quiere', async () => {
    await t.db.query("INSERT INTO correos_bajas (correo, origen) VALUES ('prueba.ana@institucion.co', 'enlace')");
    const quienes = (await audienciaDelEquipo(t.db, { now: despues(5) })).map((f) => [f.correo, f.plantilla]);
    expect(quienes).toEqual([['prueba.beto@institucion.co', 'equipo-sin-empezar']]);
    await t.db.query('UPDATE aula_companies SET correos_equipo = false WHERE id = $1', [empresaId]);
    expect(await audienciaDelEquipo(t.db, { now: despues(5) })).toEqual([]);
    await t.db.query('UPDATE aula_companies SET correos_equipo = true WHERE id = $1', [empresaId]);
  });

  it('el certificado del equipo dice que va incluido y no invita a comprar', async () => {
    const c = t.client();
    await c.login(beto.email, beto.password);
    await c.post(`/me/courses/${curso.id}/lessons/${leccion.id}/open`, {});
    const hecho = await c.post(`/me/courses/${curso.id}/lessons/${leccion.id}/complete`, {});
    expect(hecho.status, JSON.stringify(hecho.data)).toBeLessThan(300);
    // Completar la clase ya emitió el certificado (progress.js) con el correo
    // del servidor, que en pruebas no existe. Se emite de nuevo con este.
    const ya = (await t.db.query("SELECT plantilla FROM embudo_correos WHERE correo = $1 AND plantilla LIKE '%certificado%'", [beto.email])).rows.map((r) => r.plantilla);
    expect(ya).toEqual(['equipo-certificado']);
    await t.db.query('DELETE FROM aula_certificates WHERE enrollment_id IN (SELECT id FROM aula_enrollments WHERE user_id = $1)', [beto.id]);
    await t.db.query("DELETE FROM embudo_correos WHERE correo = $1 AND plantilla = 'equipo-certificado'", [beto.email]);
    const antes = enviados.length;
    expect(await emitirYAvisar(t.db, beto.id, curso.id, { mailer, siteUrl: 'https://aula.test' })).toBeTruthy();
    const [cert] = enviados.slice(antes);
    expect(cert.subject).toBe('Beto, tu certificado de Curso de Farmacovigilancia ya está emitido');
    expect(cert.html).toContain('Va incluido en la capacitación de Institución de Prueba');
    expect(cert.html).not.toMatch(/Suma otro certificado|Elegir mi próximo curso|COP/);
    // Al profesional le llega el de siempre.
    const profesional = armarCorreo('certificado-emitido', { nombre: 'Solo', curso: 'Curso X', siteUrl: 'https://aula.test' });
    expect(profesional.html).toContain('Suma otro certificado');
  });

  it('la empresa puede apagar estos correos desde su ficha', async () => {
    const admin = await seedUser(t.db, { email: 'admin2@edvanta.co', role: 'admin' });
    const a = t.client();
    await a.login(admin.email, admin.password);
    const res = await a.patch(`/admin/companies/${empresaId}`, { correosEquipo: false });
    expect(res.status).toBe(200);
    expect(res.data.correosEquipo).toBe(false);
    expect((await a.post('/admin/companies', { name: 'Otra Institución' })).data.correosEquipo).toBe(true);
  });
});
