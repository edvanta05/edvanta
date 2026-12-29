/** Edvanta Studio: SEO, enlaces, redirecciones, relaciones y fichas del sitio. */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { seedUser, startTestApp } from './helpers.js';
import { analizarMetadatos, repetidasDe, unirPaginas } from '../lib/aula/studio/seo/metadatos.js';
import { fechaDeRevision } from '../lib/aula/studio/seo/relacionesPublicas.js';
import { sugerirEnlaces } from '../lib/aula/studio/seo/sugerencias.js';

let app; let admin; let editora; let seo; let conCurso;
const pedidos = [];
const S = '/studio';
const ok = (r, s = 200) => { expect(r.data?.error?.message ?? null, JSON.stringify(r.data?.error)).toBeNull(); expect(r.status).toBe(s); return r.data; };
const publico = async (ruta) => (await fetch(app.baseUrl.replace('/api/aula', `/api/contenido${ruta}`))).json();
const articulo = (titulo, extra = {}) => ({ tipo: 'articulo', titulo, datos: { bloques: [{ id: 'a', tipo: 'texto', datos: { html: `<p>${extra.html || 'Texto del artículo.'}</p>` } }] }, seo: extra.seo });
const publicar = async (id) => {
  ok(await admin.post(`${S}/contenidos/${id}/estado`, { a: 'aprobado' }));
  return ok(await admin.post(`${S}/contenidos/${id}/publicar`, { aceptarAvisos: true }));
};

beforeAll(async () => {
  const html = (s) => new Response(s, { headers: { 'content-type': 'text/html' } });
  app = await startTestApp({ studio: {
    sitio: 'https://sitio.test',
    comprobarEnlace: async (url) => { pedidos.push(url); return /roto/.test(url) ? { estado: 'roto', codigo: 404, detalle: 'No existe.' } : { estado: 'bien', codigo: 200 }; },
    fetch: async (url) => { pedidos.push(url); return /existe$/.test(url) ? html('<link rel="canonical" href="x">') : html('<meta name="robots" content="noindex">'); },
  } });
  await seedUser(app.db, { email: 'admin@t.co', role: 'admin' });
  for (const e of ['editora', 'seo', 'concurso']) await seedUser(app.db, { email: `${e}@t.co` });
  [admin, editora, seo, conCurso] = await Promise.all(['admin', 'editora', 'seo', 'concurso'].map(async (e) => { const c = app.client(); await c.login(`${e}@t.co`, 'clave-segura-123'); return c; }));
  const curso = ok(await admin.post('/admin/courses', { title: 'Curso', kind: 'edvanta', category: 'Calidad' }), 201);
  ok(await admin.put(`${S}/permisos`, { email: 'editora@t.co', roles: ['editor'] }));
  ok(await admin.put(`${S}/permisos`, { email: 'seo@t.co', roles: ['especialista_seo'] }));
  ok(await admin.put(`${S}/permisos`, { email: 'concurso@t.co', roles: ['editor'], cursos: [curso.id] }));
}, 180000);
afterAll(() => app?.close());

describe('metadatos y sugerencias', () => {
  it('encuentra repetidos entre Studio y el sitio, y lo de Studio manda', () => {
    const paginas = unirPaginas([{ ruta: '/a', titulo: 'Metformina: dosis', descripcion: '' }], [
      { ruta: '/a', titulo: 'Viejo', descripcion: 'Del sitio' }, { ruta: '/b', titulo: 'METFORMINA, dosis | Edvanta', descripcion: 'Otra' }, { ruta: '/c', titulo: 'Sin descripción' }]);
    const r = analizarMetadatos(paginas);
    expect(r.titulosRepetidos[0].paginas.map((p) => p.ruta)).toEqual(['/a', '/b']);
    expect(paginas[0].descripcion).toBe('Del sitio');
    expect(r.sinDescripcion.map((p) => p.ruta)).toEqual(['/c']);
    expect(repetidasDe(paginas, { ruta: '/a', titulo: 'metformina dosis' }).titulo).toHaveLength(1);
  });
  it('sugiere solo páginas nombradas que aún no se enlazan', () => {
    const paginas = [{ ruta: '/vademecum/metformina', titulo: 'Metformina: guía' }, { ruta: '/vademecum/losartan', titulo: 'Losartán' }, { ruta: '/vademecum/digoxina', titulo: 'Digoxina' }];
    const r = sugerirEnlaces({ texto: '<p>La metformina y el losartán.</p>', enlaces: ['https://edvanta.co/vademecum/losartan'], paginas });
    expect(r.map((x) => x.ruta)).toEqual(['/vademecum/metformina']);
  });
});

describe('alcance', () => {
  it('con cursos asignados no se ve ni se toca lo del sitio', async () => {
    const id = ok(await admin.post(`${S}/contenidos`, articulo('Del sitio')), 201).id;
    for (const r of [await conCurso.get(`${S}/seo/paginas`), await conCurso.get(`${S}/seo/enlaces`), await conCurso.post(`${S}/seo/enlaces/revisar`, {}), await conCurso.post(`${S}/seo/redirecciones`, { desde: '/x', hacia: '/y' }),
      await conCurso.get(`${S}/seo/relaciones/${id}`), await conCurso.put(`${S}/seo/relaciones/${id}`, { relaciones: [] })]) expect(r.status).toBe(403);
  });
  it('quien hace SEO no cambia relaciones; quien edita sí', async () => {
    const id = ok(await admin.post(`${S}/contenidos`, articulo('Con permiso')), 201).id;
    expect((await seo.put(`${S}/seo/relaciones/${id}`, { relaciones: [] })).status).toBe(403);
    ok(await editora.put(`${S}/seo/relaciones/${id}`, { relaciones: [] }));
  });
});

describe('índice de una sección', () => {
  it('trae lo del tipo con sus avisos y no se abre con cursos asignados', async () => {
    const { contenidos } = ok(await admin.get(`${S}/contenidos/indice?tipo=articulo`));
    expect(contenidos.find((c) => c.titulo === 'Con permiso')).toMatchObject({ origen: 'studio', estado: 'borrador', publicado: false, vencida: false, sinFuentes: true, ruta: '/articulos/con-permiso' });
    expect((await conCurso.get(`${S}/contenidos/indice?tipo=articulo`)).status).toBe(403);
    expect((await admin.get(`${S}/contenidos/indice?tipo=clase`)).status).toBe(400);
  });
  it('dos tipos no comparten la misma dirección /p/', async () => {
    ok(await admin.post(`${S}/contenidos`, { ...articulo('Misma dirección'), tipo: 'guia' }), 201);
    expect((await admin.post(`${S}/contenidos`, { ...articulo('Misma dirección'), tipo: 'landing' })).data.error.code).toBe('slug_ocupado');
  });
});

describe('relaciones', () => {
  it('se publican con el contenido, se leen en los dos sentidos y un cambio exige volver a aprobar', async () => {
    const a = ok(await admin.post(`${S}/contenidos`, articulo('Artículo A')), 201).id;
    const b = ok(await admin.post(`${S}/contenidos`, articulo('Artículo B')), 201).id;
    const rel = [{ relacion: 'articulo', etiqueta: 'El B', destino: 'https://edvanta.co/articulos/articulo-b' }, { relacion: 'patologia', etiqueta: 'Hipotiroidismo', destino: '/enfermedades/hipotiroidismo' }];
    expect(ok(await editora.put(`${S}/seo/relaciones/${a}`, { relaciones: rel })).relaciones[0].destino).toBe('/articulos/articulo-b');
    await publicar(a); await publicar(b);
    expect((await publico('/articulo/articulo-a')).contenido.relaciones).toHaveLength(2);
    expect((await publico('/articulo/articulo-b')).contenido.enlazadoDesde).toEqual([{ relacion: 'articulo', etiqueta: 'Artículo A', destino: '/articulos/articulo-a' }]);
    expect(ok(await editora.put(`${S}/seo/relaciones/${a}`, { relaciones: [rel[0]] })).estado).toBe('borrador');
    expect((await publico('/articulo/articulo-a')).contenido.relaciones).toHaveLength(2);
    expect((await admin.post(`${S}/contenidos/${a}/publicar`, {})).data.error.code).toBe('sin_aprobar');
  });
  it('rechaza destinos de fuera y a sí mismo', async () => {
    const id = ok(await admin.post(`${S}/contenidos`, articulo('Solo dentro')), 201).id;
    for (const destino of ['https://otra.com/x', '//otra.com', 'javascript:alert(1)', '/articulos/solo-dentro']) {
      expect((await admin.put(`${S}/seo/relaciones/${id}`, { relaciones: [{ relacion: 'articulo', etiqueta: 'x', destino }] })).status).toBe(400);
    }
  });
});

describe('enlaces', () => {
  it('comprueba por tandas y distingue una página propia de una dirección que no existe', async () => {
    ok(await admin.post(`${S}/contenidos`, articulo('Con enlaces', { html: '<a href="https://fuera.test/roto">a</a> <a href="https://fuera.test/bien">b</a> <a href="/pagina/existe">c</a> <a href="/pagina/no">d</a> <a href="/aula">e</a> <a href="/articulos/articulo-b">f</a>' })), 201);
    let r;
    do { r = ok(await seo.post(`${S}/seo/enlaces/revisar`, {})); } while (r.quedan);
    const l = ok(await seo.get(`${S}/seo/enlaces?estado=roto`));
    expect(l.items.map((x) => x.url).sort()).toEqual(['/pagina/no', 'https://fuera.test/roto']);
    expect(l.items[0].contenidos[0].titulo).toBe('Con enlaces');
    expect(l.resumen).toMatchObject({ total: 6, rotos: 2, bien: 3, noComprobables: 1, sinRevisar: 0 });
    expect(pedidos).toContain('https://sitio.test/pagina/existe');
    expect(ok(await seo.post(`${S}/seo/enlaces/revisar`, {})).revisados).toBe(0);
  });
});

describe('redirecciones', () => {
  it('sin cadenas, sin círculos y sin tapar algo publicado', async () => {
    ok(await seo.post(`${S}/seo/redirecciones`, { desde: '/vieja', hacia: '/media' }), 201);
    expect(ok(await seo.post(`${S}/seo/redirecciones`, { desde: '/media', hacia: '/final' }), 201).hacia).toBe('/final');
    expect((await publico('/redirecciones')).redirecciones).toEqual([{ desde: '/media', hacia: '/final' }, { desde: '/vieja', hacia: '/final' }]);
    expect((await seo.post(`${S}/seo/redirecciones`, { desde: '/final', hacia: '/vieja' })).status).toBe(400);
    expect((await seo.post(`${S}/seo/redirecciones`, { desde: '/articulos/articulo-b', hacia: '/x' })).status).toBe(409);
    expect((await seo.post(`${S}/seo/redirecciones`, { desde: '/studio', hacia: '/x' })).status).toBe(400);
    ok(await seo.del(`${S}/seo/redirecciones?desde=${encodeURIComponent('/vieja')}`));
    expect((await publico('/redirecciones')).redirecciones).toHaveLength(1);
  });
});

describe('ficha', () => {
  it('no deja entrar etiquetas donde el original no las tenía y limpia donde sí', async () => {
    const id = ok(await admin.post(`${S}/contenidos/importar`, { tipo: 'comunidad', slug: 'x', ruta: '/comunidades/x', titulo: 'X', datos: { nombre: 'Uno', cuerpoHtml: '<p>Dos</p>' } }), 201).id;
    let c = ok(await admin.get(`${S}/contenidos/${id}`));
    expect((await admin.put(`${S}/contenidos/${id}`, { revision: c.revision, datos: { ...c.datos, nombre: 'Uno <script>x</script>' } })).status).toBe(400);
    c = ok(await admin.put(`${S}/contenidos/${id}`, { revision: c.revision, datos: { nombre: 'Menos de <18 años', cuerpoHtml: '<p>Tres<script>x</script></p>' } }));
    expect(c.datos.cuerpoHtml).toBe('<p>Tres</p>');
    expect(c.datos.nombre).toBe('Menos de <18 años');
  });
  it('una lista con nombre y las parejas conservan su largo', async () => {
    const id = ok(await admin.post(`${S}/contenidos/importar`, { tipo: 'caso_clinico', formato: 'ficha', slug: 'casos-clinicos/z', ruta: '/casos-clinicos/z', titulo: 'Z', datos: { preguntas: [{ opciones: ['A', 'B'], pares: [['a', 'b'], ['c', 'd']] }] } }), 201).id;
    const c = ok(await admin.get(`${S}/contenidos/${id}`));
    const con = (p) => admin.put(`${S}/contenidos/${id}`, { revision: c.revision, datos: { preguntas: [{ ...c.datos.preguntas[0], ...p }] } });
    expect((await con({ opciones: ['A'] })).status).toBe(400);
    expect((await con({ pares: [['a', 'b']] })).status).toBe(400);
    ok(await con({ opciones: ['A2', 'B'] }));
  });
  it('una lista que se vació se puede volver a llenar, y un precio solo cambia con permiso', async () => {
    const id = ok(await admin.post(`${S}/contenidos/importar`, { tipo: 'herramienta', slug: 'herramientas/h', ruta: '/herramientas/h', titulo: 'H', datos: { nombre: 'H', puntos: ['Uno', 'Dos'], precio: 'COP 10.000' } }), 201).id;
    const poner = async (quien, datos) => { const c = ok(await admin.get(`${S}/contenidos/${id}`)); return quien.put(`${S}/contenidos/${id}`, { revision: c.revision, datos: { ...c.datos, ...datos } }); };
    expect(ok(await poner(admin, { puntos: [] })).datos.puntos).toEqual([]);
    expect(ok(await poner(admin, { puntos: ['Uno', 'Tres'] })).datos.puntos).toEqual(['Uno', 'Tres']);
    expect(ok(await poner(admin, { precio: 'COP 12.000' })).datos.precio).toBe('COP 12.000');
    expect((await poner(editora, { precio: 'COP 1' })).data.error).toMatchObject({ code: 'campo_protegido', field: 'precio' });
    // Quien no puede cambiar el precio sí guarda lo demás sin deshacer el que otra persona puso.
    expect(ok(await poner(editora, { puntos: ['Cuatro'] })).datos).toMatchObject({ puntos: ['Cuatro'], precio: 'COP 12.000' });
  });
});

describe('monografía nueva', () => {
  it('dice qué falta, pide la descripción como aviso y se publica completa', async () => {
    const { id } = ok(await admin.post(`${S}/contenidos`, { tipo: 'monografia', titulo: 'Fármaco de prueba' }), 201);
    const c = ok(await admin.get(`${S}/contenidos/${id}`));
    const rutas = c.problemas.map((p) => p.ruta);
    expect(rutas).toEqual(expect.arrayContaining(['atc', 'secciones']));
    expect(rutas).not.toContain('seo.descripcion');
    expect(c.problemas.every((p) => p.mensaje)).toBe(true);
    expect((await admin.post(`${S}/contenidos/${id}/estado`, { a: 'aprobado' })).data.error.code).toBe('incompleto');
  });
});

describe('página pública /p/', () => {
  it('se lee publicada con su dirección, y lo que no está publicado responde null', async () => {
    const { id } = ok(await admin.post(`${S}/contenidos`, { ...articulo('Guía pública'), tipo: 'guia' }), 201);
    const { slug, ruta } = ok(await admin.get(`${S}/contenidos/${id}`));
    expect(ruta).toBe(`/p/${slug}`);
    expect((await publico(`/p/${slug}`)).contenido).toBeNull();
    await publicar(id);
    expect((await publico(`/p/${slug}`)).contenido).toMatchObject({ slug, ruta, titulo: 'Guía pública' });
    expect((await publico('/p/no-existe')).contenido).toBeNull();
  });
});

describe('fecha de la revisión', () => {
  it('solo la da la persona que el contenido nombra como revisora', async () => {
    const nombre = (await app.db.query("SELECT id, first_name, last_name FROM aula_users WHERE email = 'admin@t.co'")).rows[0];
    const c = { datos: { revisor: `Dra. ${nombre.first_name} ${nombre.last_name}, QF` }, revisado_cientifico_en: '2026-12-01', revisor_cientifico_id: nombre.id };
    expect(await fechaDeRevision(app.db, c)).toBe('2026-12-01');
    expect(await fechaDeRevision(app.db, { ...c, datos: { revisor: 'Otra Persona' } })).toBeNull();
    expect(await fechaDeRevision(app.db, { ...c, revisado_cientifico_en: null })).toBeNull();
  });
});
