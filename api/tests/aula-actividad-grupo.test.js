/**
 * La actividad con compañeros: preparar y compartir con un PDF sin
 * certificado, ver a los demás solo después de aportar, comentar,
 * responder, reportar y moderar. Y lo que no debe pasar: que alguien de
 * fuera lea, que un PDF ajeno se abra antes de tiempo o que compartir
 * abra la revisión docente a quien no la compró.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { pdfBytes, seedUser, startTestApp, uploadFile } from './helpers.js';

const TEXTO = Array.from({ length: 40 }, (_, i) => `palabra${i}`).join(' ');
let t; let curso; let gratis; let pago; const p = {}; const c = {};
const g = (a = gratis) => `/me/courses/${curso}/activities/${a}/grupo`;
const act = (a = gratis) => `/me/courses/${curso}/activities/${a}`;
const avisos = async (u) => (await t.db.query(
  "SELECT title, link FROM aula_notifications WHERE user_id = $1 AND type = 'actividad_comentario' ORDER BY id", [u.id],
)).rows;

beforeAll(async () => {
  t = await startTestApp();
  p.ana = await seedUser(t.db, { firstName: 'Ana' });
  p.luis = await seedUser(t.db, { firstName: 'Luis' });
  p.eva = await seedUser(t.db, { firstName: 'Eva' });
  p.doc = await seedUser(t.db, { firstName: 'Diana', role: 'docente' });
  p.otro = await seedUser(t.db, { firstName: 'Otro', role: 'docente' });
  p.admin = await seedUser(t.db, { firstName: 'Admin', role: 'admin' });
  const fila = async (sql, v) => (await t.db.query(sql, v)).rows[0].id;
  curso = await fila(
    `INSERT INTO aula_courses (kind, title, status, author_name, modality, certificate_price)
     VALUES ('edvanta', 'Curso con certificado', 'publicado', 'Edvanta', 'asincronica', 60000) RETURNING id`, []);
  const version = await fila(
    `INSERT INTO aula_course_versions (course_id, version_number, change_summary, snapshot)
     VALUES ($1, 1, 'Prueba', '{"modules":[]}') RETURNING id`, [curso]);
  await t.db.query('UPDATE aula_courses SET current_version_id = $2 WHERE id = $1', [curso, version]);
  const unidades = [];
  for (const n of [0, 1]) unidades.push(await fila('INSERT INTO aula_modules (course_id, title, sort_order) VALUES ($1, $2, $3) RETURNING id', [curso, `U${n}`, n]));
  const actividad = (m) => fila(
    `INSERT INTO aula_activities (course_id, module_id, title, allow_text, allow_link, allow_file, status, weight)
     VALUES ($1, $2, 'Marco de calidad', TRUE, TRUE, TRUE, 'publicado', 12) RETURNING id`, [curso, m]);
  gratis = await actividad(unidades[0]);
  pago = await actividad(unidades[1]);
  for (const u of [p.ana, p.luis]) {
    await t.db.query(
      `INSERT INTO aula_enrollments (course_id, user_id, course_version_id, assigned_at) VALUES ($1, $2, $3, '2026-12-20')`,
      [curso, u.id, version]);
  }
  await t.db.query("INSERT INTO aula_course_teachers (course_id, user_id, role) VALUES ($1, $2, 'docente')", [curso, p.doc.id]);
  for (const k of Object.keys(p)) { c[k] = t.client(); await c[k].login(p[k].email, p[k].password); }
}, 120_000);
afterAll(async () => { await t?.close(); });

describe('la actividad con compañeros', () => {
  let pdf; let entrega; let raiz;

  it('sin certificado se prepara y se comparte un PDF, pero no se envía al docente', async () => {
    const d = await c.ana.get(act());
    expect(d.data).toMatchObject({ revisionIncluida: false, puedeTrabajar: true });
    const up = await uploadFile(c.ana, { purpose: 'entrega', filename: 'marco.pdf', bytes: pdfBytes(3000), extra: { activityId: gratis } });
    pdf = up.id;
    expect((await c.ana.put(`${act()}/draft`, { fileId: pdf })).status).toBe(200);
    expect((await c.ana.get(act())).data.files[pdf].name).toBe('marco.pdf');
    expect((await c.ana.post(`${act()}/submissions`, { fileId: pdf })).status).toBe(402);

    const r = await c.ana.put(`${g()}/mi-entrega`, { mensaje: '¿Falta alguna norma?' });
    expect(r.status).toBe(200);
    expect(r.data.miEntrega.archivo).toMatchObject({ id: pdf, nombre: 'marco.pdf' });
    entrega = r.data.miEntrega.id;
  });

  it('fuera de la unidad gratis, preparar y conversar piden el curso completo', async () => {
    expect((await c.ana.get(act(pago))).data.puedeTrabajar).toBe(false);
    expect((await c.ana.put(`${act(pago)}/draft`, { text: TEXTO })).status).toBe(402);
    expect((await c.ana.get(g(pago))).status).toBe(402);
  });

  it('las entregas de los demás se ven después de aportar la propia', async () => {
    const antes = await c.luis.get(g());
    expect(antes.data.puedo.verEntregas).toBe(false);
    expect(antes.data.entregas).toMatchObject({ total: 1, lista: [] });
    expect((await c.luis.raw('GET', `/files/${pdf}`)).status).toBe(404);
    expect((await c.luis.get(`${g()}/comentarios?entrega=${entrega}`)).status).toBe(404);
    expect((await c.luis.post(`${g()}/comentarios`, { cuerpo: 'Hola', entregaId: entrega })).status).toBe(404);

    expect((await c.luis.put(`${g()}/mi-entrega`, {})).status).toBe(400);
    await c.luis.put(`${act()}/draft`, { text: 'Muy corto' });
    expect((await c.luis.put(`${g()}/mi-entrega`, {})).status).toBe(400);
    await c.luis.put(`${act()}/draft`, { text: TEXTO });
    const r = await c.luis.put(`${g()}/mi-entrega`, {});
    expect(r.data.entregas.lista).toHaveLength(1);
    expect(r.data.entregas.lista[0].autor.nombre).toContain('Ana');
    expect(JSON.stringify(r.data)).not.toContain(p.ana.email);
    expect((await c.luis.raw('GET', `/files/${pdf}`)).status).toBe(200);
  });

  it('se comenta una entrega, se marca «Me sirvió» y su autora recibe el aviso', async () => {
    const r = await c.luis.post(`${g()}/comentarios`, { cuerpo: 'Revisaría la ISO 17025.', entregaId: entrega });
    expect(r.data).toMatchObject({ total: 1 });
    expect((await c.luis.get(`${g()}/comentarios`)).data.total).toBe(0);
    expect((await c.luis.put(`${g()}/entregas/${entrega}/util`, { activo: true })).data).toEqual({ utiles: 1, meSirvio: true });
    expect((await c.luis.put(`${g()}/entregas/${entrega}/util`, { activo: true })).data.utiles).toBe(1);
    expect((await c.ana.put(`${g()}/entregas/${entrega}/util`, {})).status).toBe(400);
    expect((await avisos(p.ana)).at(-1)).toMatchObject({ link: expect.stringContaining(`#entrega-${entrega}`) });
  });

  it('la conversación tiene respuestas, avisa al docente y marca su rol', async () => {
    const r = await c.ana.post(`${g()}/comentarios`, { cuerpo: '¿El externo necesita acreditación?' });
    raiz = r.data.comentarios[0].id;
    expect(await avisos(p.doc)).toHaveLength(1);
    expect(await avisos(p.admin)).toHaveLength(0);
    const d = await c.doc.post(`${g()}/comentarios`, { cuerpo: 'Depende del alcance.', padreId: raiz });
    expect(d.data.comentarios[0].respuestas[0].autor.docente).toBe(true);
    // Responder a una respuesta queda en el mismo hilo.
    const h = await c.luis.post(`${g()}/comentarios`, { cuerpo: 'Gracias.', padreId: d.data.comentarios[0].respuestas[0].id });
    expect(h.data.comentarios[0].respuestas).toHaveLength(2);
    expect((await avisos(p.ana)).at(-1).title).toContain('respondió');
    expect((await c.ana.post(`${g()}/comentarios`, { cuerpo: 'Escríbeme a ana@correo.co' })).status).toBe(400);
    // Un comentario de la conversación no recibe respuestas desde una entrega.
    expect((await c.luis.post(`${g()}/comentarios`, { cuerpo: 'x', padreId: raiz, entregaId: entrega })).status).toBe(400);
  });

  it('nadie de fuera entra y cada quien edita solo lo suyo', async () => {
    expect((await c.eva.get(g())).status).toBe(404);
    expect((await c.otro.get(g())).status).toBe(404);
    expect((await c.eva.raw('GET', `/files/${pdf}`)).status).toBe(404);
    expect((await c.luis.patch(`${g()}/comentarios/${raiz}`, { cuerpo: 'Otra cosa' })).status).toBe(403);
    expect((await c.luis.del(`${g()}/comentarios/${raiz}`)).status).toBe(403);
    expect((await c.ana.patch(`${g()}/comentarios/${raiz}`, { cuerpo: '¿Necesita acreditación ISO?' })).status).toBe(200);
  });

  it('lo reportado llega a Comentarios, se retira, se restaura y se responde', async () => {
    expect((await c.luis.post(`${g()}/entregas/${entrega}/reportar`, { motivo: 'Copia' })).status).toBe(200);
    expect((await c.luis.post(`${g()}/comentarios/${raiz}/reportar`, {})).status).toBe(200);
    const cola = await c.admin.get('/admin/moderacion?filtro=reportados');
    expect(cola.data.pendientes).toBe(2);
    expect(cola.data.comentarios.map((x) => x.donde).sort()).toEqual(['actividad', 'entrega']);
    expect((await c.admin.post(`/admin/moderacion/actividad/${raiz}/responder`, { cuerpo: 'Lo revisamos.' })).status).toBe(201);

    await c.admin.post(`/admin/moderacion/entrega/${entrega}/retirar`, {});
    expect((await c.luis.get(g())).data.entregas.total).toBe(0);
    expect((await c.luis.raw('GET', `/files/${pdf}`)).status).toBe(404);
    expect((await c.ana.put(`${g()}/mi-entrega`, {})).status).toBe(403);
    await c.admin.post(`/admin/moderacion/entrega/${entrega}/restaurar`, {});
    expect((await c.luis.get(g())).data.entregas.total).toBe(1);

    // El docente retira la raíz: queda el hueco, sin texto ni nombre.
    expect((await c.doc.del(`${g()}/comentarios/${raiz}`)).status).toBe(200);
    const h = (await c.luis.get(`${g()}/comentarios`)).data.comentarios[0];
    expect(h).toMatchObject({ retirado: true, cuerpo: null, autor: { nombre: '' } });
  });

  it('dejar de compartir cierra el PDF y lo de los demás; el docente ve el curso', async () => {
    const r = await c.ana.del(`${g()}/mi-entrega`);
    expect(r.data).toMatchObject({ miEntrega: null, puedo: { verEntregas: false } });
    expect((await c.luis.raw('GET', `/files/${pdf}`)).status).toBe(404);
    expect((await c.ana.put(`${g()}/mi-entrega`, {})).status).toBe(200);
    const o = await c.doc.get(`/docente/courses/${curso}`);
    expect(o.data.activities[0]).toMatchObject({ id: gratis, shared: 2 });
  });

  it('quien está silenciado lee pero no escribe', async () => {
    await t.db.query('INSERT INTO aula_forum_mutes (course_id, user_id) VALUES ($1, $2)', [curso, p.luis.id]);
    expect((await c.luis.get(g())).data.puedo.comentar).toBe(false);
    expect((await c.luis.post(`${g()}/comentarios`, { cuerpo: 'Hola' })).status).toBe(403);
  });
});
