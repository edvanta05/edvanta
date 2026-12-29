/** Formación en Studio: escuelas, unidades, clases, certificaciones, ficha, publicación del curso y cursos externos. */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { seedUser, startTestApp } from './helpers.js';

let t; let admin; let editora; let limitada; let curso; let borrador; let externo; let unidad;
const S = '/studio';
const ok = (r, s = null) => { expect(r.data?.error?.message ?? null, JSON.stringify(r.data?.error)).toBeNull(); if (s) expect(r.status).toBe(s); return r.data; };
const EXPERIENCIA = { type: 'texto', data: { html: '<p>Texto</p>' } };

beforeAll(async () => {
  t = await startTestApp();
  await seedUser(t.db, { email: 'admin@t.co', role: 'admin' });
  for (const e of ['editora', 'limitada']) await seedUser(t.db, { email: `${e}@t.co` });
  [admin, editora, limitada] = await Promise.all(['admin', 'editora', 'limitada'].map(async (e) => { const c = t.client(); c.user = await c.login(`${e}@t.co`, 'clave-segura-123'); return c; }));
  curso = ok(await admin.post('/admin/courses', { title: 'Calidad publicada', kind: 'edvanta', category: 'Escuela de prueba' }), 201);
  borrador = ok(await admin.post('/admin/courses', { title: 'Curso en borrador', kind: 'edvanta', category: '' }), 201);
  unidad = ok(await admin.post(`/admin/courses/${curso.id}/modules`, { title: 'Unidad 1' }), 201);
  for (const title of ['Uno', 'Dos', 'Tres']) {
    const l = ok(await admin.post(`/admin/modules/${unidad.id}/lessons`, { title }), 201);
    ok(await admin.post(`/admin/lessons/${l.id}/blocks`, EXPERIENCIA), 201);
  }
  ok(await admin.post(`/admin/courses/${curso.id}/publish`, { changeSummary: 'Primera' }), 201);
  ok(await admin.post(`/admin/courses/${borrador.id}/modules`, { title: 'Vacía' }), 201);
  ok(await admin.put(`${S}/permisos`, { email: 'editora@t.co', roles: ['editor'] }));
  ok(await admin.put(`${S}/permisos`, { email: 'limitada@t.co', roles: ['editor'], cursos: [borrador.id] }));
  externo = (await t.db.query("INSERT INTO courses (title, slug, provider, short_description, affiliate_url, original_url, current_price) VALUES ('Curso de Coursera', 'curso-de-coursera', 'coursera', 'x', 'https://a.example/1', 'https://o.example/1', 49) RETURNING id")).rows[0].id;
}, 180000);
afterAll(() => t?.close());

describe('listas', () => {
  it('escuelas, unidades y clases, con filtros y páginas en el servidor', async () => {
    const e = ok(await editora.get(`${S}/escuelas`)).escuelas;
    // Las migraciones del aula ya traen cursos: se miran los de esta prueba.
    expect(e.find((x) => x.nombre === 'Escuela de prueba')).toMatchObject({ cursos: 1, publicados: 1, clases: 3 });
    expect(e.at(-1)).toMatchObject({ nombre: '(sin escuela)', cursos: 1, clases: 0 });
    expect(ok(await editora.get(`${S}/cursos?escuela=${encodeURIComponent('(sin escuela)')}`)).cursos.map((c) => c.id)).toEqual([borrador.id]);
    expect(ok(await editora.get(`${S}/unidades?vacias=si&curso=${borrador.id}`)).items).toMatchObject([{ titulo: 'Vacía', clases: 0, posicion: 1 }]);
    const p1 = ok(await editora.get(`${S}/clases?pageSize=2&curso=${curso.id}`));
    expect(p1).toMatchObject({ total: 3, pages: 2 });
    expect(p1.items.map((c) => c.titulo)).toEqual(['Uno', 'Dos']);
    expect(ok(await editora.get(`${S}/clases?pageSize=2&page=2&curso=${curso.id}`)).items).toMatchObject([{ titulo: 'Tres', contenidoId: null, conFuentes: false }]);
    ok(await editora.post(`${S}/clases/${p1.items[0].id}/abrir`));
    expect(ok(await editora.get(`${S}/clases?estado=sin_abrir&curso=${curso.id}`)).total).toBe(2);
    expect(ok(await editora.get(`${S}/clases?estado=borrador&curso=${curso.id}`)).total + ok(await editora.get(`${S}/clases?estado=publicado&curso=${curso.id}`)).total).toBe(1);
    expect(ok(await editora.get(`${S}/clases?fuentes=sin&curso=${curso.id}`)).total).toBe(3);
  });
  it('certificaciones: requisitos reales', async () => {
    expect(ok(await editora.get(`${S}/certificaciones?q=calidad%20publicada`)).items).toMatchObject([{ id: curso.id, clases: 3, evaluaciones: 0, exigeNota: false, notaMinima: null }]);
  });
  it('con cursos asignados solo se ven esos, en todas partes', async () => {
    expect(ok(await limitada.get(`${S}/escuelas`)).escuelas).toHaveLength(1);
    expect(ok(await limitada.get(`${S}/unidades`)).items.map((u) => u.titulo)).toEqual(['Vacía']);
    expect(ok(await limitada.get(`${S}/clases`)).total).toBe(0);
    expect(ok(await limitada.get(`${S}/certificaciones`)).items.map((c) => c.id)).toEqual([borrador.id]);
    expect((await limitada.get(`${S}/externos`)).status).toBe(403);
    expect((await limitada.put(`${S}/cursos/${curso.id}`, { titulo: 'x' })).status).toBe(403);
  });
});

describe('la ficha del curso', () => {
  it('en borrador la cambia quien edita la estructura; publicada, quien publica', async () => {
    const r = ok(await limitada.put(`${S}/cursos/${borrador.id}`, { objetivo: 'Aplicar BPM', resultados: ['Leer una norma'], nivel: 'basico', autor: 'Equipo', enOrden: true }));
    expect(r.curso).toMatchObject({ objetivo: 'Aplicar BPM', resultados: ['Leer una norma'], nivel: 'basico', enOrden: true });
    expect((await editora.put(`${S}/cursos/${curso.id}`, { resumen: 'x' })).status).toBe(403);
    expect(ok(await admin.put(`${S}/cursos/${curso.id}`, { resumen: 'Nuevo resumen' })).curso.resumen).toBe('Nuevo resumen');
    expect((await admin.put(`${S}/cursos/${curso.id}`, { titulo: '' })).data.error.field).toBe('titulo');
    // El precio no es de esta pantalla: se ignora.
    ok(await admin.put(`${S}/cursos/${borrador.id}`, { precio: 1, certificatePrice: 1 }));
    expect((await t.db.query('SELECT certificate_price FROM aula_courses WHERE id = $1', [borrador.id])).rows[0].certificate_price).not.toBe(1);
  });
});

describe('renombrar una clase', () => {
  it('cambia el borrador; el aula sigue con el título publicado y el árbol muestra los dos', async () => {
    const arbol = async () => ok(await editora.get(`${S}/cursos/${curso.id}`)).unidades[0].clases;
    const c = (await arbol()).at(-1);
    const r = await editora.post(`${S}/cursos/${curso.id}/estructura`, { accion: 'renombrar_clase', claseId: c.id, titulo: 'Tres, nuevo' });
    ok(r);
    expect((await arbol()).at(-1)).toMatchObject({ id: c.id, titulo: 'Tres', tituloBorrador: 'Tres, nuevo' });
    expect((await t.db.query('SELECT title FROM aula_lessons WHERE id = $1', [c.id])).rows[0].title).toBe('Tres');
    expect((await limitada.post(`${S}/cursos/${curso.id}/estructura`, { accion: 'renombrar_clase', claseId: c.id, titulo: 'x' })).status).toBe(403);
    expect((await editora.post(`${S}/cursos/${borrador.id}/estructura`, { accion: 'renombrar_clase', claseId: c.id, titulo: 'x' })).status).toBe(404);
  });
});

describe('publicar la estructura', () => {
  it('explica qué cambia, pide motivo y permiso', async () => {
    const arbol = ok(await editora.get(`${S}/cursos/${curso.id}`));
    const ids = arbol.unidades[0].clases.map((c) => c.id).reverse();
    ok(await editora.post(`${S}/cursos/${curso.id}/estructura`, { accion: 'ordenar_clases', unidadId: unidad.id, ids }));
    expect((await editora.get(`${S}/cursos/${curso.id}/publicar`)).status).toBe(403);
    expect((await editora.post(`${S}/cursos/${curso.id}/publicar`, { motivo: 'Reordenar' })).status).toBe(403);
    const r = ok(await admin.get(`${S}/cursos/${curso.id}/publicar`));
    expect(r).toMatchObject({ canPublish: true, diff: { modulesChanged: 1 }, nextVersion: 2 });
    expect((await admin.post(`${S}/cursos/${curso.id}/publicar`, { motivo: '' })).data.error.field).toBe('motivo');
    ok(await admin.post(`${S}/cursos/${curso.id}/publicar`, { motivo: 'Orden nuevo de las clases' }));
    expect(ok(await admin.get(`${S}/cursos/${curso.id}/publicar`))).toMatchObject({ canPublish: false, unchanged: true });
  });
});

describe('cursos externos', () => {
  it('se corrige la ficha; los enlaces piden permiso comercial; el contenido y el precio, nunca', async () => {
    expect(ok(await editora.get(`${S}/externos?plataforma=coursera`)).items).toMatchObject([{ id: externo, precio: 49 }]);
    expect((await editora.put(`${S}/externos/${externo}`, { enlaceAfiliado: 'https://b.example' })).status).toBe(403);
    expect((await admin.put(`${S}/externos/${externo}`, { enlaceAfiliado: 'http://b.example' })).data.error.field).toBe('enlaceAfiliado');
    const r = ok(await admin.put(`${S}/externos/${externo}`, { resumen: 'Mejor resumen', enlaceAfiliado: 'https://b.example/2', precio: 1, slug: 'otro' }));
    expect(r).toMatchObject({ resumen: 'Mejor resumen', enlaceAfiliado: 'https://b.example/2', precio: 49, slug: 'curso-de-coursera' });
    expect((await t.db.query('SELECT editado_en_studio FROM courses WHERE id = $1', [externo])).rows[0].editado_en_studio).toBeTruthy();
  });
});
