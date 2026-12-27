/**
 * Una sola ficha por empresa.
 *
 * En producción el curso de LIRATIDA® se sembró en «Pharmarket AI S.A.S.»
 * mientras el equipo estaba en «Pharmarket», creada antes desde el panel, y
 * el aula les decía «Tu cuenta está registrada en otra empresa». El
 * sembrador ahora reutiliza la ficha que ya existe, y la migración 308 une
 * las dos que quedaron.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { seedUser, startTestApp } from './helpers.js';
import { sembrarPaquetes } from '../lib/aula/paquetes-sembrados.js';
import { nombreBaseDeEmpresa } from '../lib/aula/importar-paquete.js';
import { ordenarCapacitacionesReimportadas } from '../lib/aula/capacitaciones-reimportadas.js';

const MIGRACION = readFileSync(
  path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'migrations', '308_aula_unir_fichas_de_pharmarket.sql'),
  'utf8',
);

const verificado = async (t, datos) => {
  const u = await seedUser(t.db, datos);
  await t.db.query('UPDATE aula_users SET email_verified_at = NOW() WHERE id = $1', [u.id]);
  const c = t.client();
  await c.login(u.email, u.password);
  return { ...u, c };
};

describe('el sembrador reutiliza la empresa que ya existe', () => {
  let t;
  beforeAll(async () => { t = await startTestApp(); }, 120_000);
  afterAll(async () => { await t?.close(); });

  it('reconoce el nombre sin el sufijo legal', () => {
    expect(nombreBaseDeEmpresa('Pharmarket AI S.A.S.')).toBe('pharmarket ai');
    expect(nombreBaseDeEmpresa('PHARMARKET S.A.S')).toBe('pharmarket');
    expect(nombreBaseDeEmpresa('Clínica Las Américas S.A.')).toBe('clinica las americas');
  });

  it('el curso de LIRATIDA® queda en la «Pharmarket» del panel, sin crear otra ficha', async () => {
    const { rows: [vieja] } = await t.db.query("INSERT INTO aula_companies (name) VALUES ('Pharmarket') RETURNING id");
    const karla = await verificado(t, { email: 'prueba.karla@pharmarket.co', firstName: 'Karla', companyId: vieja.id });

    const [hecho] = await sembrarPaquetes(t.db);
    expect(hecho.companyId).toBe(vieja.id);
    const { rows } = await t.db.query("SELECT id, email_domains FROM aula_companies WHERE name ILIKE 'pharmarket%'");
    expect(rows).toEqual([{ id: vieja.id, email_domains: ['pharmarket.co'] }]);

    expect((await karla.c.post(`/me/catalog/${hecho.courseId}/enroll`, {})).status).toBe(201);
    expect((await karla.c.get(`/me/courses/${hecho.courseId}`)).status).toBe(200);
  });
});

describe('migración 308: une las dos fichas de Pharmarket', () => {
  let t; let curso; let destino; let vieja; let karla; let jefa;
  beforeAll(async () => {
    t = await startTestApp();
    // Como en producción: el curso se sembró en una ficha nueva…
    const [hecho] = await sembrarPaquetes(t.db);
    curso = hecho.courseId;
    destino = hecho.companyId;
    // …y el equipo está en la «Pharmarket» del panel, con su grupo y su material.
    vieja = (await t.db.query(
      "INSERT INTO aula_companies (name, contact_phone, internal_notes) VALUES ('Pharmarket', '3000000000', 'Contrato 2027') RETURNING id",
    )).rows[0].id;
    karla = await verificado(t, { email: 'prueba.karla@pharmarket.co', firstName: 'Karla', companyId: vieja });
    jefa = await verificado(t, { email: 'prueba.jefa@pharmarket.co', role: 'empresa', companyId: vieja });
    const grupoViejo = (await t.db.query(
      "INSERT INTO aula_groups (company_id, name) VALUES ($1, 'Fuerza de visita médica') RETURNING id", [vieja],
    )).rows[0].id;
    await t.db.query("INSERT INTO aula_groups (company_id, name) VALUES ($1, 'Fuerza de visita médica')", [destino]);
    await t.db.query("INSERT INTO aula_groups (company_id, name) VALUES ($1, 'Gerentes de producto')", [vieja]);
    await t.db.query('INSERT INTO aula_group_members (group_id, user_id) VALUES ($1, $2)', [grupoViejo, karla.id]);
    await t.db.query("INSERT INTO aula_field_materials (company_id, title, external_url) VALUES ($1, 'Tríptico LIRATIDA®', 'https://ejemplo.co/triptico.pdf')", [vieja]);
  }, 120_000);
  afterAll(async () => { await t?.close(); });

  it('antes de unirlas, el aula le dice a Karla que está en otra empresa', async () => {
    const res = await karla.c.post(`/me/catalog/${curso}/enroll`, {});
    expect(res.status).toBe(403);
    expect(res.data.error).toMatchObject({ motivo: 'otra_empresa', otraEmpresa: 'Pharmarket' });
  });

  it('después, todo queda en la empresa del curso y Karla entra', async () => {
    await t.db.query(MIGRACION);

    const ids = (await t.db.query('SELECT company_id FROM aula_users WHERE id = ANY($1)', [[karla.id, jefa.id]])).rows;
    expect(ids.map((r) => Number(r.company_id))).toEqual([destino, destino]);
    expect((await karla.c.post(`/me/catalog/${curso}/enroll`, {})).status).toBe(201);
    expect((await karla.c.get(`/me/courses/${curso}`)).status).toBe(200);
    expect((await jefa.c.get(`/me/courses/${curso}`)).status).not.toBe(403);

    const grupos = (await t.db.query(
      `SELECT g.name, count(m.user_id)::int AS miembros FROM aula_groups g
         LEFT JOIN aula_group_members m ON m.group_id = g.id AND m.removed_at IS NULL
        WHERE g.company_id = $1 AND g.deleted_at IS NULL GROUP BY g.name ORDER BY g.name`, [destino],
    )).rows;
    expect(grupos).toEqual([{ name: 'Fuerza de visita médica', miembros: 1 }, { name: 'Gerentes de producto', miembros: 0 }]);
    expect(Number((await t.db.query('SELECT company_id FROM aula_field_materials')).rows[0].company_id)).toBe(destino);

    const { rows: [d] } = await t.db.query('SELECT name, contact_phone, internal_notes, email_domains, status FROM aula_companies WHERE id = $1', [destino]);
    expect(d).toMatchObject({ name: 'Pharmarket AI S.A.S.', contact_phone: '3000000000', email_domains: ['pharmarket.co'], status: 'activa' });
    expect(d.internal_notes).toContain('Contrato 2027');
    const { rows: [v] } = await t.db.query('SELECT deleted_at, status, internal_notes FROM aula_companies WHERE id = $1', [vieja]);
    expect(v.deleted_at).toBeTruthy();
    expect(v.status).toBe('inactiva');
    expect(v.internal_notes).toContain('Ficha duplicada');
  });

  it('volver a correrla no cambia nada', async () => {
    const antes = (await t.db.query('SELECT id, company_id FROM aula_users ORDER BY id')).rows;
    await t.db.query(MIGRACION);
    expect((await t.db.query('SELECT id, company_id FROM aula_users ORDER BY id')).rows).toEqual(antes);
  });
});

describe('el enlace de una capacitación que se volvió a importar', () => {
  let t; let a; let viejo; let nuevo; let empresa; let slugViejo; let karla;
  beforeAll(async () => {
    t = await startTestApp();
    const [hecho] = await sembrarPaquetes(t.db);
    viejo = hecho.courseId;
    empresa = hecho.companyId;
    slugViejo = (await t.db.query("SELECT slug FROM public_slugs WHERE entity = 'aula' AND entity_id = $1 AND is_current", [viejo])).rows[0].slug;
    const admin = await seedUser(t.db, { email: 'admin@prueba.co', role: 'admin' });
    a = t.client();
    await a.login(admin.email, admin.password);
    // La misma capacitación, importada otra vez desde el panel (queda en borrador).
    nuevo = (await t.db.query(
      `INSERT INTO aula_courses (kind, company_id, title, status)
       SELECT kind, company_id, title, 'borrador' FROM aula_courses WHERE id = $1 RETURNING id`, [viejo],
    )).rows[0].id;
    karla = await verificado(t, { email: 'prueba.karla@pharmarket.co', companyId: empresa });
  }, 120_000);
  afterAll(async () => { await t?.close(); });

  it('mientras la nueva está en borrador, a quien es de la empresa le dice por qué no abre', async () => {
    const res = await karla.c.post(`/me/catalog/${nuevo}/enroll`, {});
    expect(res.status).toBe(403);
    expect(res.data.error).toMatchObject({ code: 'curso_sin_publicar' });
    const fuera = await verificado(t, { email: 'prueba.otro@clinica.co' });
    expect((await fuera.c.post(`/me/catalog/${nuevo}/enroll`, {})).status).toBe(404);
  });

  it('archivada la vieja y publicada la nueva, el enlace viejo abre la nueva', async () => {
    // La nueva: una copia de la vieja con el mismo título (como al reimportar).
    await t.db.query('DELETE FROM aula_courses WHERE id = $1', [nuevo]);
    const copia = await a.post(`/admin/courses/${viejo}/duplicate`, {});
    expect(copia.status, JSON.stringify(copia.data)).toBe(201);
    nuevo = Number(copia.data.id ?? copia.data.course?.id);
    await t.db.query('UPDATE aula_courses SET title = (SELECT title FROM aula_courses WHERE id = $2) WHERE id = $1', [nuevo, viejo]);

    expect((await a.post(`/admin/courses/${viejo}/status`, { status: 'archivado' })).status).toBe(200);
    // Archivada la vieja y la nueva aún en borrador: le dice por qué no abre.
    const vieja = await karla.c.post(`/me/catalog/slug/${slugViejo}/enroll`, {});
    expect(vieja.status).toBe(403);
    expect(vieja.data.error).toMatchObject({ code: 'curso_no_disponible' });

    const pub = await a.post(`/admin/courses/${nuevo}/publish`, {});
    expect(pub.status, JSON.stringify(pub.data)).toBeLessThan(300);
    expect((await a.post('/admin/assignments', { targetType: 'empresa', targetIds: [empresa], courseIds: [nuevo] })).status).toBeLessThan(300);

    const res = await karla.c.post(`/me/catalog/slug/${slugViejo}/enroll`, {});
    expect(res.status, JSON.stringify(res.data)).toBe(201);
    expect(Number(res.data.courseId)).toBe(nuevo);
    const abierto = await karla.c.get(`/me/courses/${slugViejo}`);
    expect(abierto.status).toBe(200);
    expect(JSON.stringify(abierto.data)).toContain(`"id":${nuevo}`);
  });
});

describe('al reimportar el curso sembrado queda una sola capacitación vigente', () => {
  let t; let a; let viejo; let empresa; let slugViejo; let karla; let ana;
  beforeAll(async () => {
    t = await startTestApp();
    const [hecho] = await sembrarPaquetes(t.db);
    viejo = hecho.courseId;
    empresa = hecho.companyId;
    slugViejo = (await t.db.query("SELECT slug FROM public_slugs WHERE entity = 'aula' AND entity_id = $1 AND is_current", [viejo])).rows[0].slug;
    const admin = await seedUser(t.db, { email: 'admin@prueba.co', role: 'admin' });
    a = t.client();
    await a.login(admin.email, admin.password);
    // Karla ya había abierto el curso sembrado; Ana todavía no entra.
    karla = await verificado(t, { email: 'prueba.karla@pharmarket.co', companyId: empresa });
    expect((await karla.c.post(`/me/catalog/${viejo}/enroll`, {})).status).toBe(201);
    ana = await verificado(t, { email: 'prueba.ana@pharmarket.co', companyId: empresa });
  }, 120_000);
  afterAll(async () => { await t?.close(); });

  const titulosDe = async (c) => {
    const res = await c.get('/me/courses');
    return (res.data.courses || res.data.items || res.data).map((x) => Number(x.courseId ?? x.id));
  };

  it('sin una versión reimportada publicada no toca nada', async () => {
    expect(await ordenarCapacitacionesReimportadas(t.db)).toEqual([]);
    expect((await t.db.query('SELECT status FROM aula_courses WHERE id = $1', [viejo])).rows[0].status).toBe('publicado');
  });

  it('la reimportada recibe la asignación, el equipo queda inscrito y la sembrada se archiva', async () => {
    const copia = await a.post(`/admin/courses/${viejo}/duplicate`, {});
    expect(copia.status).toBe(201);
    const nuevo = Number(copia.data.id ?? copia.data.course?.id);
    await t.db.query('UPDATE aula_courses SET title = (SELECT title FROM aula_courses WHERE id = $2) WHERE id = $1', [nuevo, viejo]);
    expect((await a.post(`/admin/courses/${nuevo}/publish`, {})).status).toBeLessThan(300);

    const [hecho] = await ordenarCapacitacionesReimportadas(t.db);
    expect(hecho).toMatchObject({ clave: 'liratida-pharmarket', sembrado: viejo, vigente: nuevo, asignaciones: 1, archivado: true });
    expect(hecho.inscritos).toBeGreaterThanOrEqual(2);

    expect((await t.db.query('SELECT status FROM aula_courses WHERE id = $1', [viejo])).rows[0].status).toBe('archivado');
    expect(await titulosDe(karla.c)).toEqual([nuevo]);
    expect(await titulosDe(ana.c)).toEqual([nuevo]);
    const abierto = await karla.c.get(`/me/courses/${slugViejo}`);
    expect(abierto.status).toBe(200);
    expect(JSON.stringify(abierto.data)).toContain(`"id":${nuevo}`);

    // Una sola vez.
    expect(await ordenarCapacitacionesReimportadas(t.db)).toEqual([]);
  });
});
