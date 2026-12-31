/**
 * Los nueve cursos por producto entran al campus de Pharmarket: completos,
 * con certificado incluido, una sola vez y sin escribirle a nadie
 * (lib/aula/cursos-de-institucion.js).
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { seedUser, startTestApp } from './helpers.js';
import { INCLUIDOS, asignarCursosIncluidos } from '../lib/aula/cursos-de-institucion.js';
import { audienciaDelEquipo } from '../lib/aula/correos-equipo.js';
import { sembrarPaquetes } from '../lib/aula/paquetes-sembrados.js';
import { PRODUCTOS } from '../../scripts/datos/cursos-de-producto.mjs';

const [TITULO, OTRO] = INCLUIDOS[0].cursos;

describe('cursos incluidos de una institución', () => {
  let t; let a; let id; let empresaId; let ana; let ajena;
  const crear = async (title) => {
    const c = (await a.post('/admin/courses', { title, kind: 'edvanta', durationMinutes: 240 })).data;
    const m = (await a.post(`/admin/courses/${c.id}/modules`, { title: 'Unidad 1' })).data;
    const l = (await a.post(`/admin/modules/${m.id}/lessons`, { title: 'Clase 1' })).data;
    await a.post(`/admin/lessons/${l.id}/blocks`, { type: 'texto', data: { html: '<p>Hola</p>' } });
    return c.id;
  };
  const vivas = async (curso) => (await t.db.query('SELECT user_id::int AS u FROM aula_enrollments WHERE course_id = $1 AND withdrawn_at IS NULL', [curso])).rows.map((r) => r.u);

  beforeAll(async () => {
    t = await startTestApp();
    const admin = await seedUser(t.db, { email: 'admin@edvanta.co', role: 'admin' });
    a = t.client();
    await a.login(admin.email, admin.password);
    await sembrarPaquetes(t.db);
    empresaId = (await t.db.query("SELECT c.company_id FROM aula_paquetes_sembrados s JOIN aula_courses c ON c.id = s.course_id WHERE s.clave = 'liratida-pharmarket'")).rows[0].company_id;
    ana = await seedUser(t.db, { email: 'prueba.ana@equipo.co', companyId: empresaId });
    ajena = await seedUser(t.db, { email: 'prueba.ajena@otra.co' });
    id = await crear(TITULO);
  }, 120_000);
  afterAll(async () => { await t?.close(); });

  it('son los nueve cursos para visitadores del catálogo de productos', () => {
    expect([...INCLUIDOS[0].cursos].sort()).toEqual(PRODUCTOS.map((p) => p.visitadores.title).sort());
  });

  it('un curso en borrador espera a que lo publiquen', async () => {
    expect(await asignarCursosIncluidos(t.db)).toEqual([]);
    expect(await vivas(id)).toEqual([]);
  });

  it('al publicarse entra al equipo, una sola vez, y a nadie más', async () => {
    expect((await a.post(`/admin/courses/${id}/publish`, {})).status).toBeLessThan(300);
    await t.db.query('UPDATE aula_courses SET certificate_price = 80000 WHERE id = $1', [id]);
    expect(await asignarCursosIncluidos(t.db)).toMatchObject([{ title: TITULO, inscritos: 1 }]);
    expect(await vivas(id)).toEqual([Number(ana.id)]);
    expect(await vivas(id)).not.toContain(Number(ajena.id));
    expect(await asignarCursosIncluidos(t.db)).toEqual([]);
    // Con assignment_id el curso va completo y el certificado incluido.
    const { rows: [e] } = await t.db.query('SELECT assignment_id FROM aula_enrollments WHERE course_id = $1', [id]);
    expect(e.assignment_id).toBeTruthy();
  });

  it('no le escribe a nadie: el aviso queda solo dentro del aula', async () => {
    const correos = await audienciaDelEquipo(t.db, { now: new Date(Date.now() + 60_000) });
    expect(correos.filter((f) => f.course_id === id)).toEqual([]);
    const { rows } = await t.db.query("SELECT email_status FROM aula_notifications WHERE user_id = $1 AND title LIKE '%visitadores%'", [ana.id]);
    expect(rows).toEqual([{ email_status: 'no_aplica' }]);
  });

  it('si administración revoca la asignación, no vuelve', async () => {
    await t.db.query("UPDATE aula_assignments SET revoked_at = NOW() WHERE course_id = $1 AND target_type = 'empresa'", [id]);
    expect(await asignarCursosIncluidos(t.db)).toEqual([]);
  });

  it('quien entra después al equipo también lo recibe', async () => {
    const otro = await crear(OTRO);
    await a.post(`/admin/courses/${otro}/publish`, {});
    await asignarCursosIncluidos(t.db);
    const beto = (await a.post('/admin/users', { email: 'prueba.beto@equipo.co', firstName: 'Beto', lastName: 'Prueba', companyId: empresaId, role: 'participant', password: 'Prueba-segura-2027' }));
    expect(beto.status).toBeLessThan(300);
    expect(await vivas(otro)).toHaveLength(2);
  });
});
