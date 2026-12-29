/**
 * Prueba integral con el Curso de Gestión de Calidad Farmacéutica real del
 * catálogo: una estudiante con avance no pierde nada mientras una clase se
 * abre, se edita, se publica y se restaura desde Studio.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { canonico, legible, medirClase } from '../../scripts/medir-clases-studio.mjs';
import { studioLocal } from '../../scripts/studio-local.mjs';
import { revisarCitas, usaVancouver } from '../lib/citas-vancouver.js';
import { recomputeEnrollment } from '../lib/aula/progress.js';
import { diferencias } from '../lib/aula/studio/contenidos.js';
import { PERMISOS } from '../lib/aula/studio/permisos.js';
import { agregarFuente, renumerar } from '../lib/estudio/citas-de-clase.js';
import { createClient } from './helpers.js';

let e; let admin; let editora; let alumna; let curso; let clases; let inscripcion; let clase; let contenido; let antes;
const S = '/studio';
const ok = (r) => { expect(r.data?.error?.message ?? null, JSON.stringify(r.data?.error)).toBeNull(); return r.data; };
const q = async (sql, p = []) => (await e.db.query(sql, p)).rows;
const foto = async () => (await q('SELECT v.id, v.version_number AS n, v.snapshot FROM aula_courses c JOIN aula_course_versions v ON v.id = c.current_version_id WHERE c.id = $1', [curso.id]))[0];
const estructura = (s) => s.modules.map((m) => [m.id, m.title, m.lessons.map((l) => [l.id, l.isRequired])]);
const avance = () => q('SELECT lesson_id, status, completed_at FROM aula_lesson_progress WHERE enrollment_id = $1 ORDER BY lesson_id', [inscripcion]);

beforeAll(async () => {
  e = await studioLocal({ puerto: 0 });
  const base = `http://127.0.0.1:${e.servidor.address().port}/api/aula`;
  [admin, editora, alumna] = await Promise.all(['admin', 'editor', 'estudiante'].map(async (n) => { const c = createClient(base); await c.login(`${n}@local.test`, 'clave-segura-123'); return c; }));
  [curso] = await q("SELECT id, title FROM aula_courses WHERE title = 'Curso de Gestión de Calidad Farmacéutica' AND deleted_at IS NULL");
  ok(await admin.post(`/admin/courses/${curso.id}/publish`, { changeSummary: 'Primera publicación' }));
  clases = await q('SELECT l.id, l.title FROM aula_lessons l JOIN aula_modules m ON m.id = l.module_id AND m.deleted_at IS NULL WHERE l.course_id = $1 AND l.deleted_at IS NULL ORDER BY m.sort_order, m.id, l.sort_order, l.id', [curso.id]);
  const { id: version } = await foto();
  inscripcion = (await q('INSERT INTO aula_enrollments (user_id, course_id, course_version_id, first_access_at) VALUES ($1, $2, $3, NOW()) RETURNING id', [e.personas.estudiante.id, curso.id, version]))[0].id;
  for (const c of clases.slice(0, 5)) await q("INSERT INTO aula_lesson_progress (enrollment_id, lesson_id, status, completed_at) VALUES ($1, $2, 'completado', NOW())", [inscripcion, c.id]);
  await recomputeEnrollment(e.db, inscripcion);
}, 240000);
afterAll(() => e?.cerrar());

describe('el curso real de Gestión de Calidad Farmacéutica', () => {
  it('todas sus clases se abren y se guardan sin cambios con la misma huella', async () => {
    expect(clases.length).toBeGreaterThan(30);
    const ctx = { studio: { roles: ['superadministrador'], permisos: new Set(Object.keys(PERMISOS)), cursos: null }, actor: { ...e.personas.admin, role: 'admin' }, ip: null, now: new Date() };
    const mal = [];
    for (const c of clases) { const r = await medirClase(e.db, c.id, ctx); if (r.fallos.length || r.problemas.length) mal.push([c.title, r.fallos, r.problemas]); }
    expect(mal).toEqual([]);
  }, 60000);

  it('una clase con avance se edita en borrador: la estudiante no nota nada', async () => {
    antes = { foto: await foto(), avance: await avance() };
    clase = antes.foto.snapshot.modules.flatMap((m) => m.lessons).slice(0, 5).find((l) => l.blocks.some((b) => b.type === 'experiencia' && usaVancouver(b.data) && b.data.referencias.length < 25));
    expect(clase).toBeTruthy();
    const id = ok(await editora.post(`${S}/clases/${clase.id}/abrir`)).id;
    contenido = ok(await editora.get(`${S}/contenidos/${id}`));
    const datos = structuredClone(contenido.datos);
    const i = datos.bloques.findIndex((b) => b.type === 'experiencia');
    // Una fuente nueva citada al principio: se renumera toda la clase.
    const f = agregarFuente(datos.bloques[i].data, { cita: 'Fuente de prueba. Norma de ejemplo. 2026.', url: 'https://example.org/norma' });
    f.datos.gancho.texto = `Texto añadido en la prueba [${f.numero}]. ${f.datos.gancho.texto}`;
    datos.bloques[i].data = renumerar(f.datos);
    expect(revisarCitas(datos.bloques[i].data)).toBeNull();
    // Y un bloque de Studio con un diagrama y una cita de la biblioteca.
    const ref = ok(await editora.post(`${S}/referencias`, { tipo: 'libro', titulo: 'Referencia de prueba', autores: [{ apellido: 'Prueba', nombre: 'A' }], anio: 2026, editorial: 'Ejemplo', url: 'https://example.org/libro' }));
    const refId = ref.referencia?.id ?? ref.id;
    datos.bloques.push({ type: 'documento', data: { bloques: [
      { id: 'd1', tipo: 'texto', datos: { html: `<p>Lo que sigue resume la clase [@${refId}].</p>` } },
      { id: 'd2', tipo: 'ishikawa', datos: { problema: 'Reproceso en la prueba', categorias: [{ nombre: 'Método', causas: ['Sin procedimiento'] }, { nombre: 'Personal', causas: ['Sin entrenamiento'] }] } },
    ] } });
    const g = ok(await editora.put(`${S}/contenidos/${id}`, { revision: contenido.revision, datos }));
    expect(g.estado).toBe('borrador');
    expect(canonico((await foto()).snapshot)).toBe(canonico(antes.foto.snapshot));
    expect(JSON.stringify(ok(await alumna.get(`/me/courses/${curso.id}`)))).not.toContain('Texto añadido en la prueba');
  });

  it('comparar versiones no marca como nuevo lo que solo pasó al editor visual', () => {
    const p = 'Un párrafo que no cambió.'; const nodo = (t) => ({ type: 'paragraph', content: [{ type: 'text', text: t }] });
    const con = (secciones) => ({ title: 'Clase', subtitle: '', bloques: [{ id: 1, type: 'experiencia', data: { secciones } }] });
    const antes_ = con([{ titulo: 'S', parrafos: [p] }]);
    const luego = con([{ titulo: 'S', parrafos: [p, 'Otro.'], documento: { type: 'doc', content: [nodo(p), nodo('Otro.'), { type: 'material', attrs: { titulo: 'Tabla nueva' } }] } }]);
    expect(diferencias('clase', antes_, luego).map((x) => [x.clase, x.despues])).toEqual([['agregado', 'Otro.'], ['agregado', 'Tabla nueva']]);
  });

  it('se aprueba y se publica: ids, unidades, inscripción y avance intactos', async () => {
    const id = contenido.id;
    expect((await editora.post(`${S}/contenidos/${id}/estado`, { a: 'aprobado' })).status).toBe(403);
    ok(await admin.post(`${S}/contenidos/${id}/estado`, { a: 'aprobado' }));
    const r = ok(await admin.post(`${S}/contenidos/${id}/publicar`, { motivo: 'Prueba integral', aceptarAvisos: true }));
    expect(r.curso).toMatchObject({ publicada: true, version: antes.foto.n + 1 });

    const luego = await foto();
    expect(estructura(luego.snapshot)).toEqual(estructura(antes.foto.snapshot));
    const de = (s) => s.modules.flatMap((m) => m.lessons).find((l) => l.id === clase.id);
    // Los bloques que había conservan su id; el nuevo va al final.
    expect(de(luego.snapshot).blocks.slice(0, -1).map((b) => b.id)).toEqual(de(antes.foto.snapshot).blocks.map((b) => b.id));
    expect(de(luego.snapshot).blocks.at(-1).type).toBe('documento');
    // Las demás clases, iguales.
    const otras = (s) => canonico(s.modules.flatMap((m) => m.lessons).filter((l) => l.id !== clase.id));
    expect(otras(luego.snapshot)).toBe(otras(antes.foto.snapshot));

    expect(await avance()).toEqual(antes.avance);
    const [i] = await q('SELECT course_version_id, withdrawn_at, lessons_done FROM aula_enrollments WHERE id = $1', [inscripcion]);
    expect(i).toMatchObject({ course_version_id: luego.id, withdrawn_at: null, lessons_done: 5 });
    const visto = JSON.stringify(ok(await alumna.get(`/me/courses/${curso.id}`)));
    for (const t of ['Texto añadido en la prueba [1]', 'Reproceso en la prueba', 'Referencia de prueba']) expect(visto).toContain(t);
  });

  it('se restaura la versión anterior y la clase queda como estaba', async () => {
    const id = contenido.id;
    const { versiones } = ok(await admin.get(`${S}/contenidos/${id}/versiones`));
    ok(await admin.post(`${S}/contenidos/${id}/restaurar`, { numero: versiones.at(-1).numero }));
    ok(await admin.post(`${S}/contenidos/${id}/estado`, { a: 'aprobado' }));
    ok(await admin.post(`${S}/contenidos/${id}/publicar`, { motivo: 'Vuelta a la versión anterior', aceptarAvisos: true }));
    const luego = await foto();
    const sin = (s) => canonico(legible(s.modules));
    expect(sin(luego.snapshot)).toBe(sin(antes.foto.snapshot));
    expect(await avance()).toEqual(antes.avance);
    expect(JSON.stringify(ok(await alumna.get(`/me/courses/${curso.id}`)))).not.toContain('Texto añadido en la prueba');
    // La historia se conserva: lo publicado antes se puede volver a abrir.
    const vs = ok(await admin.get(`${S}/contenidos/${id}/versiones`)).versiones;
    expect(vs.filter((v) => v.clase === 'publicacion')).toHaveLength(2);
  });
});
