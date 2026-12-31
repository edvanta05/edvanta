/**
 * Correos automáticos y campañas del panel.
 *
 * Lo que no puede fallar:
 *  - todo nace apagado y nada sale sin que administración lo encienda o confirme
 *    (salvo «Completa tu perfil», que la dirección pidió dejar encendido: migración 313);
 *  - una campaña solo llega a quien autorizó novedades y no se dio de baja;
 *  - nadie recibe dos veces lo mismo ni dos campañas en 48 horas;
 *  - pausar detiene, y las quejas la pausan solas;
 *  - la calificación no se le pide a quien ya opinó.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { correrEmbudoProgramado } from '../lib/aula/embudo-programado.js';
import { PLANTILLA_CAMPANA, correrCampanasDelPanel, estadoDeCampana } from '../lib/aula/correos-panel.js';
import { audienciaDeOpiniones } from '../lib/aula/correo-opiniones.js';
import { armarCorreo } from '../lib/aula/correos-embudo.js';
import { seedUser, startTestApp } from './helpers.js';

const SECRETO = 'secreto-de-prueba';
const DIA = 86400000;
// 10 de la mañana en Bogotá, hoy: embudo_correos guarda la hora real.
const AHORA = new Date(new Date().setUTCHours(15, 0, 0, 0));
const NOCHE = new Date(new Date(AHORA).setUTCHours(4));
const hace = (dias) => new Date(AHORA - dias * DIA);

describe('correos del panel', () => {
  let t; let a; let curso; let antes;
  const contacto = (correo, { novedades = ['edvanta'], perfiles = [], suprimido = null, nombre = null } = {}) => t.db.query(
    `INSERT INTO crm_contactos (correo, nombre, novedades, permiso_el, perfiles, suprimido, suprimido_el)
     VALUES ($1, $2, $3::text[], $4, $5::text[], $6, $7)`,
    [correo, nombre, novedades, novedades.length ? hace(30) : null, perfiles, suprimido, suprimido ? hace(5) : null],
  );
  const matricula = (u, campos) => t.db.query(
    `INSERT INTO aula_enrollments (user_id, course_id, completed_at, progress_pct, last_access_at, assigned_at) VALUES ($1, $2, $3, $4, $5, $6)`,
    [u.id, curso, campos.termino || null, campos.pct ?? 100, campos.acceso || null, hace(60)],
  );
  const BASE = {
    asunto: 'Una clase nueva de hipertensión', resumen: '', titulo: 'Aprende a leer <bien> la presión',
    texto: 'Primer párrafo con <script>alert(1)</script>.\n\nSegundo párrafo.', botonTexto: 'Ver el curso',
    botonUrl: 'https://aula.test/cursos#lista', imagen: '/img/correos/bienvenida-estudio.jpg', publicos: [],
  };
  const salidas = () => t.mails.filter((m) => !m.subject.startsWith('[Prueba]'));

  beforeAll(async () => {
    antes = { b: process.env.BAJAS_SECRET };
    process.env.BAJAS_SECRET = SECRETO;
    t = await startTestApp({ now: () => AHORA });
    await seedUser(t.db, { email: 'admin@correo.co', firstName: 'Admin', role: 'admin' });
    curso = (await t.db.query("INSERT INTO aula_courses (title, kind, status) VALUES ('Curso de Farmacoterapia de la Diabetes', 'edvanta', 'publicado') RETURNING id")).rows[0].id;
    await t.db.query("INSERT INTO public_slugs (slug, entity, entity_id) VALUES ('curso-diabetes', 'aula', $1)", [curso]);
    a = t.client();
    await a.login('admin@correo.co', 'clave-segura-123');
  });
  afterAll(async () => {
    if (antes.b === undefined) delete process.env.BAJAS_SECRET; else process.env.BAJAS_SECRET = antes.b;
    await t.close();
  });

  it('solo lo ve la administración', async () => {
    await seedUser(t.db, { email: 'persona@correo.co' });
    const p = t.client();
    await p.login('persona@correo.co', 'clave-segura-123');
    expect((await p.get('/admin/correos')).status).toBe(403);
    expect((await t.client().get('/admin/correos')).status).toBe(401);
  });

  it('pide la calificación solo a quien estudió y no ha opinado', async () => {
    const quien = {};
    for (const n of ['termino', 'hoy', 'mitad', 'activo', 'poco', 'opino', 'baja']) quien[n] = await seedUser(t.db, { email: `${n}@correo.co`, firstName: 'Ana' });
    await matricula(quien.termino, { termino: hace(3) });
    await matricula(quien.hoy, { termino: hace(0.2) });
    await matricula(quien.mitad, { pct: 60, acceso: hace(9) });
    await matricula(quien.activo, { pct: 60, acceso: hace(1) });
    await matricula(quien.poco, { pct: 20, acceso: hace(9) });
    await matricula(quien.opino, { termino: hace(3) });
    await matricula(quien.baja, { termino: hace(3) });
    await t.db.query("INSERT INTO opiniones_curso (aula_course_id, user_id, puntuacion, vinculo) VALUES ($1, $2, 5, 'matriculado')", [curso, quien.opino.id]);
    await t.db.query("INSERT INTO correos_bajas (correo, origen) VALUES ('baja@correo.co', 'enlace')");
    expect((await audienciaDeOpiniones(t.db, { now: AHORA })).map((f) => f.correo)).toEqual(['termino@correo.co', 'mitad@correo.co']);
  });

  it('el automático nace apagado, se enciende en el panel y sale una sola vez', async () => {
    const vuelta = (now = AHORA) => correrEmbudoProgramado(t.db, { send: async (m) => { t.mails.push(m); return `id-${t.mails.length}`; } }, { now, siteUrl: 'https://aula.test', env: { BAJAS_SECRET: SECRETO } });
    const deOpinion = () => t.mails.filter((m) => /cómo te fue/.test(m.subject));
    await vuelta();
    expect(deOpinion()).toHaveLength(0);
    const antesDe = (await a.get('/admin/correos')).data;
    expect(Object.fromEntries(antesDe.automaticos.map((x) => [x.clave, x.encendido]))).toEqual({
      'opinion-curso': false, 'clase-semana': false, 'campana-instituciones': false, 'correos-perfil': true, 'correos-equipo': false,
      'ciclo-salas': false, 'convocatorias-iniciativas': false,
    });
    expect(antesDe.automaticos.find((x) => x.clave === 'opinion-curso').personas).toBe(2);

    expect((await a.patch('/admin/correos/automaticos/opinion-curso', { encendido: true })).status).toBe(200);
    expect((await a.patch('/admin/correos/automaticos/otra', { encendido: true })).status).toBe(404);
    await vuelta(NOCHE);
    expect(deOpinion()).toHaveLength(0);
    await vuelta(); await vuelta();
    expect(deOpinion().map((m) => m.to).sort()).toEqual(['mitad@correo.co', 'termino@correo.co']);
    const m = deOpinion().find((x) => x.to === 'termino@correo.co');
    expect(m.html).toContain('https://aula.test/curso-diabetes?estrellas=5&amp;utm_source=correo');
    expect(m.html).toContain('#opiniones');
    expect(m.headers['List-Unsubscribe']).toContain('/api/correos/baja?i=');
    await a.patch('/admin/correos/automaticos/opinion-curso', { encendido: false });
  });

  it('la variable del servidor manda sobre el panel', async () => {
    process.env.CORREO_OPINION_CURSO = 'apagado';
    try {
      expect((await a.patch('/admin/correos/automaticos/opinion-curso', { encendido: true })).status).toBe(409);
      expect((await a.get('/admin/correos')).data.automaticos[0]).toMatchObject({ delServidor: true, encendido: false });
    } finally { delete process.env.CORREO_OPINION_CURSO; }
  });

  it('el texto del correo se escapa y los datos malos se rechazan', async () => {
    const v = (await a.post('/admin/correos/campanas/vista', BASE)).data;
    expect(v.html).toContain('&lt;script&gt;');
    expect(v.html).not.toContain('<script>');
    expect(v.html).toContain('Hola, Admin:');
    expect(v.html).toContain('https://aula.test/cursos?utm_source=correo');
    for (const malo of [{ asunto: 'x' }, { botonUrl: 'javascript:alert(1)' }, { botonUrl: 'http://aula.test' }, { imagen: '/img/otra.jpg' }, { publicos: ['todos'] }]) {
      expect((await a.post('/admin/correos/campanas', { ...BASE, ...malo })).status).toBe(400);
    }
  });

  it('una campaña llega solo a quien dio permiso, una vez, y termina', async () => {
    await contacto('si@correo.co', { nombre: 'Luz Marina', perfiles: ['profesional'] });
    await contacto('paciente@correo.co', { perfiles: ['paciente'] });
    await contacto('lista@correo.co', { novedades: [] });
    await contacto('otra-marca@correo.co', { novedades: ['feliz-sin-tiroides'] });
    await contacto('rebote@correo.co', { suprimido: 'rebote' });
    await contacto('baja@correo.co');
    expect((await a.get('/admin/correos')).data.audiencia.total).toBe(2);

    const c = (await a.post('/admin/correos/campanas', BASE)).data;
    const correr = (now = AHORA) => correrCampanasDelPanel(t.db, { send: async (m) => { t.mails.push(m); return `c-${t.mails.length}`; } }, { now, siteUrl: 'https://aula.test', secreto: SECRETO, pausaMs: 0 });
    t.mails.length = 0;
    expect(await correr()).toBe(0); // es un borrador

    expect((await a.post(`/admin/correos/campanas/${c.id}/prueba`)).status).toBe(200);
    expect(t.mails).toHaveLength(1);
    expect(t.mails[0]).toMatchObject({ to: 'admin@correo.co', subject: `[Prueba] ${BASE.asunto}` });

    expect((await a.post(`/admin/correos/campanas/${c.id}/enviar`, { personas: 1 })).status).toBe(409);
    expect((await a.post(`/admin/correos/campanas/${c.id}/enviar`, { personas: 2 })).status).toBe(200);
    expect((await a.patch(`/admin/correos/campanas/${c.id}`, BASE)).status).toBe(409);
    expect((await a.del(`/admin/correos/campanas/${c.id}`)).status).toBe(409);

    expect(await correr(NOCHE)).toBe(0);
    await a.post(`/admin/correos/campanas/${c.id}/pausar`);
    expect(await correr()).toBe(0);
    await a.post(`/admin/correos/campanas/${c.id}/enviar`, { personas: 2 });
    expect(await correr()).toBe(2);
    expect(salidas().map((m) => m.to).sort()).toEqual(['paciente@correo.co', 'si@correo.co']);
    expect(salidas().find((m) => m.to === 'si@correo.co').html).toContain('Hola, Luz:');
    expect(await correr()).toBe(0);
    expect((await a.get('/admin/correos')).data.campanas[0]).toMatchObject({ estado: 'terminada', faltan: 0, cifras: { enviados: 2 } });

    // La siguiente espera 48 horas para las mismas personas.
    const c2 = (await a.post('/admin/correos/campanas', { ...BASE, publicos: ['paciente'] })).data;
    expect((await a.post(`/admin/correos/campanas/${c2.id}/enviar`, { personas: 1 })).status).toBe(200);
    expect(await correr()).toBe(0);
    expect(await correr(new Date(+AHORA + 3 * DIA))).toBe(1);
  });

  it('si el servicio falla no se pierde la persona, y dos quejas la pausan', async () => {
    const c = (await a.post('/admin/correos/campanas', BASE)).data;
    await a.post(`/admin/correos/campanas/${c.id}/enviar`, { personas: 2 });
    const luego = new Date(+AHORA + 6 * DIA);
    const op = { now: luego, siteUrl: 'https://aula.test', secreto: SECRETO, pausaMs: 0 };
    expect(await correrCampanasDelPanel(t.db, { send: async () => false }, op)).toBe(0);
    expect((await estadoDeCampana(t.db, c.id)).enviados).toBe(0);
    for (let i = 0; i < 2; i += 1) {
      await t.db.query('INSERT INTO embudo_correos (correo, plantilla, clave, enviado, resend_id) VALUES ($1, $2, $3, TRUE, $4)', [`q${i}@correo.co`, PLANTILLA_CAMPANA, String(c.id), `q-${i}`]);
      await t.db.query("INSERT INTO crm_correo_eventos (evento_id, tipo, resend_id, correo, huella, ocurrido_el) VALUES ($1, 'queja', $2, $3, $4, NOW())", [`ev-${i}`, `q-${i}`, `q${i}@correo.co`, 'a'.repeat(64)]);
    }
    expect(await correrCampanasDelPanel(t.db, { send: async () => 'x' }, op)).toBe(0);
    expect((await a.get('/admin/correos')).data.campanas.find((x) => x.id === c.id)).toMatchObject({ estado: 'pausada', cifras: { freno: 'quejas' } });
  });

  it('el correo de calificación no asume nombre ni género', () => {
    const m = armarCorreo('opinion-curso', { nombre: '', curso: 'Curso de Farmacoterapia de la Diabetes', termino: false, fichaUrl: 'https://aula.test/curso-diabetes', siteUrl: 'https://aula.test' });
    expect(m.html).toContain('Ya hiciste más de la mitad de');
    expect(m.html).not.toMatch(/undefined|null/);
  });
});
