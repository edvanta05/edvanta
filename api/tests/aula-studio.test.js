/** Edvanta Studio: el motor editorial de punta a punta, por la API. */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { pngBytes, seedUser, startTestApp, uploadFile } from './helpers.js';
import { publicarProgramados } from '../lib/aula/studio/contenidos.js';

let app; let admin; let editora; let redactora; let alumna; let nadie; let revisora;
let curso; let unidad; let clase1; let clase2; let inscripcion;
const S = '/studio';
const ok = (r, s = 200) => { expect(r.data?.error?.message ?? null, JSON.stringify(r.data?.error)).toBeNull(); expect(r.status).toBe(s); return r.data; };
const publico = async (ruta) => (await fetch(app.baseUrl.replace('/api/aula', `/api/contenido${ruta}`))).json();

beforeAll(async () => {
  app = await startTestApp();
  await seedUser(app.db, { email: 'admin@t.co', role: 'admin' });
  for (const e of ['editora', 'alumna', 'nadie', 'revisora', 'redactora']) await seedUser(app.db, { email: `${e}@t.co` });
  [admin, editora, alumna, nadie, revisora, redactora] = await Promise.all(['admin', 'editora', 'alumna', 'nadie', 'revisora', 'redactora'].map(async (e) => { const c = app.client(); c.user = await c.login(`${e}@t.co`, 'clave-segura-123'); return c; }));
  curso = ok(await admin.post('/admin/courses', { title: 'Calidad de prueba', kind: 'edvanta', category: 'Calidad' }), 201);
  unidad = ok(await admin.post(`/admin/courses/${curso.id}/modules`, { title: 'Unidad 1' }), 201);
  const nueva = async (title) => {
    const l = ok(await admin.post(`/admin/modules/${unidad.id}/lessons`, { title }), 201);
    ok(await admin.post(`/admin/lessons/${l.id}/blocks`, { type: 'texto', data: { html: `<p>Contenido de ${title}</p>` } }), 201);
    return l;
  };
  clase1 = await nueva('Clase uno'); clase2 = await nueva('Clase dos');
  ok(await admin.post(`/admin/courses/${curso.id}/publish`, { changeSummary: 'Primera' }), 201);
  const v = (await app.db.query('SELECT current_version_id AS v FROM aula_courses WHERE id = $1', [curso.id])).rows[0].v;
  inscripcion = (await app.db.query("INSERT INTO aula_enrollments (user_id, course_id, course_version_id, first_access_at) VALUES ($1, $2, $3, NOW()) RETURNING id", [alumna.user.id, curso.id, v])).rows[0].id;
  await app.db.query("INSERT INTO aula_lesson_progress (enrollment_id, lesson_id, status, completed_at) VALUES ($1, $2, 'completado', NOW())", [inscripcion, clase1.id]);
}, 180000);
afterAll(() => app?.close());

describe('permisos', () => {
  it('sin rol de Studio no se entra, ni con sesión ni sin ella', async () => {
    expect((await app.client().get(`${S}/yo`)).status).toBe(401);
    expect((await nadie.get(`${S}/yo`)).status).toBe(403);
    expect((await nadie.post(`${S}/contenidos`, { tipo: 'articulo', titulo: 'x' })).status).toBe(403);
  });
  it('quien administra asigna roles y cursos; cada rol hace solo lo suyo', async () => {
    ok(await admin.put(`${S}/permisos`, { email: 'editora@t.co', roles: ['editor'], cursos: [curso.id] }));
    ok(await admin.put(`${S}/permisos`, { email: 'redactora@t.co', roles: ['editor'] }));
    ok(await admin.put(`${S}/permisos`, { email: 'revisora@t.co', roles: ['revisor_cientifico'] }));
    expect(ok(await editora.get(`${S}/yo`)).permisos).not.toContain('contenido.publicar');
    expect((await editora.get(`${S}/permisos`)).status).toBe(403);
    expect((await revisora.post(`${S}/contenidos`, { tipo: 'articulo', titulo: 'x' })).status).toBe(403);
    const otro = ok(await admin.post('/admin/courses', { title: 'Curso ajeno', kind: 'edvanta', category: 'Otra' }), 201);
    expect((await editora.get(`${S}/cursos/${otro.id}`)).status).toBe(403);
    expect(ok(await editora.get(`${S}/cursos`)).cursos.map((c) => c.id)).toEqual([curso.id]);
    // Con cursos asignados tampoco se llega al resto del sitio.
    expect((await editora.post(`${S}/contenidos`, { tipo: 'articulo', titulo: 'x' })).status).toBe(403);
    // La sesión del aula sigue igual: no ve a otras personas.
    expect((await editora.get('/admin/summary')).status).toBe(403);
  });
});

describe('una clase del aula', () => {
  let id;
  it('se abre con su contenido y sus ids, y editar no toca lo que ve quien estudia', async () => {
    id = ok(await editora.post(`${S}/clases/${clase1.id}/abrir`)).id;
    const c = ok(await editora.get(`${S}/contenidos/${id}`));
    expect(c.datos.bloques[0].id).toBeGreaterThan(0);
    const ref = (await app.db.query("INSERT INTO aula_studio_referencias (tipo, titulo, autores, anio, revista, volumen, paginas, pmid, estado) VALUES ('articulo', 'Título real', '[{\"apellido\":\"Pérez\",\"iniciales\":\"A\"}]', 2024, 'J Test', '3', '123-129', '12345678', 'verificada') RETURNING id")).rows[0].id;
    const datos = structuredClone(c.datos);
    datos.bloques[0].data.html = '<p>Texto mejorado <script>alert(1)</script></p>';
    datos.bloques.push({ id: null, type: 'documento', data: { bloques: [
      { id: 'a', tipo: 'texto', datos: { html: `<p>Dato con fuente [@${ref}].</p>` } },
      { id: 'b', tipo: 'ishikawa', datos: { problema: 'Desviación', categorias: [{ nombre: 'Método', causas: ['Sin POE'] }, { nombre: 'Personal', causas: ['Sin formación'] }] } }] } });
    const g = ok(await editora.put(`${S}/contenidos/${id}`, { revision: c.revision, datos }));
    expect(g.datos.bloques[0].data.html).not.toContain('script');
    expect(g.estado).toBe('borrador');
    const enAula = ok(await alumna.get(`/me/courses/${curso.id}`));
    expect(JSON.stringify(enAula)).toContain('Contenido de Clase uno');
  });
  it('dos personas a la vez: la segunda recibe un aviso, no pisa a la primera', async () => {
    const c = ok(await admin.get(`${S}/contenidos/${id}`));
    const r = await admin.put(`${S}/contenidos/${id}`, { revision: c.revision - 1, datos: c.datos });
    expect(r.status).toBe(409);
    expect(r.data.error.code).toBe('revision_vieja');
  });
  it('no se publica sin aprobación, y editar no la hereda', async () => {
    expect((await editora.post(`${S}/contenidos/${id}/publicar`, {})).status).toBe(403);
    expect((await admin.post(`${S}/contenidos/${id}/publicar`, {})).data.error.code).toBe('sin_aprobar');
    ok(await editora.post(`${S}/contenidos/${id}/estado`, { a: 'pendiente_revision' }));
    expect((await editora.post(`${S}/contenidos/${id}/estado`, { a: 'aprobado' })).status).toBe(403);
    expect((await revisora.post(`${S}/contenidos/${id}/estado`, { a: 'borrador' })).status).toBe(400);
    ok(await revisora.post(`${S}/contenidos/${id}/estado`, { a: 'aprobado' }));
    const c = ok(await admin.get(`${S}/contenidos/${id}`));
    ok(await admin.put(`${S}/contenidos/${id}`, { revision: c.revision, datos: { ...c.datos, title: 'Clase uno revisada' } }));
    expect((await admin.post(`${S}/contenidos/${id}/publicar`, {})).data.error.code).toBe('sin_aprobar');
    ok(await admin.post(`${S}/contenidos/${id}/estado`, { a: 'aprobado' }));
  });
  it('publica solo esa clase: ids, avance e inscripción intactos', async () => {
    // Otro cambio a medio hacer en el curso no debe salir.
    ok(await admin.patch(`/admin/lessons/${clase2.id}`, { title: 'Clase dos SIN TERMINAR' }));
    const r = ok(await admin.post(`${S}/contenidos/${id}/publicar`, { motivo: 'Actualización con evidencia' }));
    expect(r.estado).toBe('publicado');
    expect(r.curso).toMatchObject({ publicada: true, version: 2, inscripciones: 1 });
    const visto = ok(await alumna.get(`/me/courses/${curso.id}`));
    const txt = JSON.stringify(visto);
    expect(txt).toContain('Texto mejorado');
    expect(txt).toContain('Pérez A. Título real. J Test. 2024;3:123-9.');
    const snap = (await app.db.query('SELECT v.snapshot FROM aula_courses c JOIN aula_course_versions v ON v.id = c.current_version_id WHERE c.id = $1', [curso.id])).rows[0].snapshot;
    expect(snap.modules[0].lessons.map((l) => [l.id, l.title])).toEqual([[clase1.id, 'Clase uno revisada'], [clase2.id, 'Clase dos']]);
    const p = (await app.db.query('SELECT lesson_id, status FROM aula_lesson_progress WHERE enrollment_id = $1', [inscripcion])).rows;
    expect(p).toEqual([{ lesson_id: clase1.id, status: 'completado' }]);
  });
  it('compara y restaura una versión anterior', async () => {
    const v = ok(await admin.get(`${S}/contenidos/${id}/versiones`)).versiones;
    expect(v.at(-1).clase).toBe('aula');
    const d = ok(await admin.get(`${S}/contenidos/${id}/comparar?a=1&b=borrador`));
    expect(d.cambios.some((x) => x.clase === 'cambiado' && x.antes.includes('Contenido de Clase uno'))).toBe(true);
    expect(d.cambios.some((x) => x.clase === 'agregado')).toBe(true);
    const r = ok(await admin.post(`${S}/contenidos/${id}/restaurar`, { numero: 1 }));
    expect(r.estado).toBe('borrador');
    expect(JSON.stringify(r.datos)).toContain('Contenido de Clase uno');
    ok(await admin.post(`${S}/contenidos/${id}/estado`, { a: 'aprobado' }));
    ok(await admin.post(`${S}/contenidos/${id}/publicar`, { motivo: 'Vuelta atrás' }));
    expect(JSON.stringify(ok(await alumna.get(`/me/courses/${curso.id}`)))).toContain('Contenido de Clase uno');
  });
  it('si alguien la cambia en el aula, Studio lo dice y no la pisa', async () => {
    const c = ok(await admin.get(`${S}/contenidos/${id}`));
    ok(await admin.put(`${S}/contenidos/${id}`, { revision: c.revision, datos: { ...c.datos, subtitle: 'Desde Studio' } }));
    ok(await admin.patch(`/admin/lessons/${clase1.id}`, { subtitle: 'Desde el aula' }));
    ok(await admin.post(`${S}/contenidos/${id}/estado`, { a: 'aprobado' }));
    expect(ok(await admin.get(`${S}/contenidos/${id}`)).aula.cambioFuera).toBe(true);
    expect((await admin.post(`${S}/contenidos/${id}/publicar`, {})).data.error.code).toBe('aula_cambio');
    ok(await admin.post(`${S}/contenidos/${id}/traer-del-aula`));
    expect(ok(await admin.get(`${S}/contenidos/${id}`)).datos.subtitle).toBe('Desde el aula');
  });
  it('un bloque a medio escribir se guarda como borrador pero no se aprueba', async () => {
    const c = ok(await admin.get(`${S}/contenidos/${id}`));
    const g = ok(await admin.put(`${S}/contenidos/${id}`, { revision: c.revision, auto: true, datos: { ...c.datos, bloques: [...c.datos.bloques, { type: 'enlace', data: { title: 'x', url: 'javascript:alert(1)' } }] } }));
    expect(JSON.stringify(g.datos)).not.toContain('javascript');
    expect((await admin.post(`${S}/contenidos/${id}/estado`, { a: 'aprobado' })).data.error.code).toBe('incompleto');
  });
  it('no se referencia un archivo que no es tuyo', async () => {
    const ajeno = await uploadFile(admin, { purpose: 'contenido', filename: 'privado.pdf', bytes: Buffer.concat([Buffer.from('%PDF-1.4\n'), Buffer.alloc(300, 0x20)]) });
    const c = ok(await editora.get(`${S}/contenidos/${id}`));
    const poner = (cli, rev) => cli.put(`${S}/contenidos/${id}`, { revision: rev, auto: true, datos: { ...c.datos, bloques: [...c.datos.bloques, { type: 'pdf', data: { fileId: ajeno.id, title: 'Privado' } }] } });
    expect((await poner(editora, c.revision)).data.error.field).toBe('archivo');
    ok(await poner(admin, c.revision));
  });
  it('la estructura: unidad y clase nuevas desde Studio', async () => {
    const u = ok(await admin.post(`${S}/cursos/${curso.id}/estructura`, { accion: 'crear_unidad', titulo: 'Unidad 2' }));
    const l = ok(await admin.post(`${S}/cursos/${curso.id}/estructura`, { accion: 'crear_clase', unidadId: u.id, titulo: 'Clase nueva' }));
    const nueva = ok(await admin.post(`${S}/clases/${l.id}/abrir`)).id;
    const c = ok(await admin.get(`${S}/contenidos/${nueva}`));
    ok(await admin.put(`${S}/contenidos/${nueva}`, { revision: c.revision, datos: { ...c.datos, bloques: [{ type: 'texto', data: { html: '<p>Hola</p>' } }] } }));
    ok(await admin.post(`${S}/contenidos/${nueva}/estado`, { a: 'aprobado' }));
    ok(await admin.post(`${S}/contenidos/${nueva}/publicar`, { motivo: 'Clase nueva' }));
    const arbol = ok(await admin.get(`${S}/cursos/${curso.id}`));
    expect(arbol.unidades[1].clases[0]).toMatchObject({ id: l.id, publicada: true });
  });
});

describe('artículos, fichas y monografías', () => {
  it('artículo nuevo: se ve en su dirección solo al publicarlo, y al archivarlo deja de verse', async () => {
    const id = ok(await redactora.post(`${S}/contenidos`, { tipo: 'articulo', titulo: 'Gestión del riesgo' }), 201).id;
    expect((await publico('/articulo/gestion-del-riesgo')).contenido).toBeNull();
    let c = ok(await redactora.get(`${S}/contenidos/${id}`));
    ok(await redactora.put(`${S}/contenidos/${id}`, { revision: c.revision, seo: { titulo: 'T', descripcion: 'D' }, datos: { bloques: [{ id: 'x', tipo: 'texto', datos: { html: '<h1>A</h1><p onclick="x()">Hola <a href="javascript:alert(1)">z</a></p>' } }] } }));
    ok(await admin.post(`${S}/contenidos/${id}/estado`, { a: 'aprobado' }));
    const aviso = await admin.post(`${S}/contenidos/${id}/publicar`, {});
    expect(aviso.data.error.code).toBe('con_avisos');
    ok(await admin.post(`${S}/contenidos/${id}/publicar`, { aceptarAvisos: true }));
    const p = (await publico('/articulo/gestion-del-riesgo')).contenido;
    expect(p.doc.bloques[0].datos.html).toBe('<h2>A</h2><p>Hola z</p>');
    ok(await admin.post(`${S}/contenidos/${id}/direccion`, { slug: 'riesgo-farmaceutico' }));
    expect((await publico('/redirecciones')).redirecciones).toContainEqual({ desde: '/articulos/gestion-del-riesgo', hacia: '/articulos/riesgo-farmaceutico' });
    ok(await admin.post(`${S}/contenidos/${id}/estado`, { a: 'archivado' }));
    expect((await publico('/articulo/riesgo-farmaceutico')).contenido).toBeNull();
  });
  it('importado: su lista de referencias pasa a la biblioteca y conserva el orden', async () => {
    const r = ok(await admin.post(`${S}/contenidos/importar`, { tipo: 'articulo', slug: 'viejo', titulo: 'Viejo', datos: { bloques: [{ tipo: 'texto', datos: { html: '<p>Uno [2]. Dos [1,2].</p>' } }] }, fuentes: [{ cita: 'Fuente A. doi:10.1000/abc.' }, { cita: 'Fuente B.' }, { cita: 'Fuente C, no citada.' }] }), 201);
    const c = ok(await admin.get(`${S}/contenidos/${r.id}`));
    expect(c.datos.bibliografia).toHaveLength(1);
    expect(c.avisos[0].mensaje).toContain('3 referencias pendientes');
    ok(await admin.post(`${S}/contenidos/${r.id}/estado`, { a: 'aprobado' }));
    ok(await admin.post(`${S}/contenidos/${r.id}/publicar`, { aceptarAvisos: true }));
    const p = (await publico('/articulo/viejo')).contenido;
    expect(p.referencias.map((x) => x.cita)).toEqual(['Fuente B.', 'Fuente A. doi:10.1000/abc.', 'Fuente C, no citada.']);
    expect(ok(await admin.post(`${S}/contenidos/importar`, { tipo: 'articulo', slug: 'viejo', titulo: 'Viejo', datos: {} }), 201)).toEqual({ id: r.id, nuevo: false });
  });
  it('una ficha solo cambia textos; precio y estructura están protegidos', async () => {
    const base = { slug: 'curso-x', titulo: 'Guía X', precio: 90000, puntos: ['a', 'b'], checkout: 'https://pay.hotmart.com/1' };
    const { id } = ok(await redactora.post(`${S}/contenidos/importar`, { tipo: 'guia', formato: 'ficha', slug: 'guia-x', ruta: '/guia/guia-x', titulo: 'Guía X', datos: base }), 201);
    const c = ok(await redactora.get(`${S}/contenidos/${id}`));
    const poner = (cli, d) => cli.put(`${S}/contenidos/${id}`, { revision: c.revision, datos: { ...base, ...d } });
    expect((await poner(redactora, { precio: 1 })).data.error.code).toBe('campo_protegido');
    expect((await poner(redactora, { checkout: 'https://malo.co' })).data.error.code).toBe('campo_protegido');
    expect((await poner(admin, { slug: 'otro' })).data.error.code).toBe('campo_protegido');
    ok(await poner(redactora, { titulo: 'Guía X, edición 2', puntos: ['a', 'b', 'c'] }));
    ok(await admin.post(`${S}/contenidos/${id}/estado`, { a: 'aprobado' }));
    ok(await admin.post(`${S}/contenidos/${id}/publicar`, {}));
    expect((await publico('/guia/guia-x')).contenido.cambios.sort((a, b) => (a.ruta > b.ruta ? -1 : 1))).toEqual([{ ruta: 'titulo', valor: 'Guía X, edición 2' }, { ruta: 'puntos', valor: ['a', 'b', 'c'] }]);
  });
  it('una monografía sin fuentes o con citas sueltas no se aprueba', async () => {
    const id = ok(await admin.post(`${S}/contenidos`, { tipo: 'monografia', titulo: 'Fármaco nuevo' }), 201).id;
    const r = await admin.post(`${S}/contenidos/${id}/estado`, { a: 'aprobado' });
    expect(r.data.error.problemas.map((p) => p.mensaje).join(' ')).toMatch(/sin referencias/);
  });
  it('programado: sale a su hora, por la tarea del servidor', async () => {
    const id = ok(await admin.post(`${S}/contenidos`, { tipo: 'landing', titulo: 'Campaña', datos: { bloques: [{ tipo: 'boton', datos: { texto: 'Ir', url: '/cursos' } }] } }), 201).id;
    ok(await admin.post(`${S}/contenidos/${id}/estado`, { a: 'aprobado' }));
    const cuando = new Date(Date.now() + 3600e3);
    ok(await admin.post(`${S}/contenidos/${id}/programar`, { programadoPara: cuando.toISOString() }));
    expect((await publicarProgramados(app.db)).total).toBe(0);
    expect(await publicarProgramados(app.db, { now: new Date(cuando.getTime() + 1000) })).toEqual({ listos: 1, total: 1 });
    expect((await publico('/landing/campana')).contenido.titulo).toBe('Campaña');
  });
});

describe('biblioteca multimedia', () => {
  it('solo lo público se sirve sin sesión', async () => {
    const f = await uploadFile(editora, { purpose: 'contenido', filename: 'foto.png', bytes: pngBytes() });
    expect((await editora.post(`${S}/medios`, { fileId: f.id, titulo: 'Foto' })).status).toBe(400);
    const m = ok(await editora.post(`${S}/medios`, { fileId: f.id, titulo: 'Foto', alt: 'Laboratorio' }), 201);
    const url = app.baseUrl.replace('/api/aula', `/api/contenido/medio/${m.clave}`);
    expect((await fetch(url)).status).toBe(404);
    ok(await editora.put(`${S}/medios/${m.id}`, { publico: true }));
    const r = await fetch(url);
    expect(r.status).toBe(200);
    expect(r.headers.get('content-security-policy')).toContain('sandbox');
  });
});

it('el tablero cuenta lo que hay', async () => {
  const t = ok(await admin.get(`${S}/tablero`));
  expect(t.aula.cursos).toBe((await app.db.query("SELECT count(*)::int n FROM aula_courses WHERE kind = 'edvanta' AND deleted_at IS NULL")).rows[0].n);
  expect(Object.values(t.porEstado).reduce((a, b) => a + b, 0)).toBe((await app.db.query('SELECT count(*)::int n FROM aula_studio_contenidos')).rows[0].n);
});
