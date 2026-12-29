/** Edvanta Studio en la compilación: lo publicado llega al HTML que leen los buscadores. */
import { execFile } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { seedUser, startTestApp } from './helpers.js';
import { fichasDe } from '../../src/studio/catalogo/fichas.js';
import { indiceDelVademecum } from '../../src/studio/catalogo/vademecum.js';

const raiz = path.resolve(__dirname, '..', '..');
const correr = promisify(execFile);
let app; let admin; let dist; let env;
const S = '/studio';
const ok = (r, s = 200) => { expect(r.data?.error?.message ?? null, JSON.stringify(r.data?.error)).toBeNull(); expect(r.status).toBe(s); return r.data; };
const guion = (n) => correr('node', [`scripts/${n}.mjs`], { cwd: raiz, env, maxBuffer: 1e8 }).then((r) => r.stdout + r.stderr);
const html = (f) => readFileSync(path.join(dist, f), 'utf8');
const publicar = async (id) => { ok(await admin.post(`${S}/contenidos/${id}/estado`, { a: 'aprobado' })); ok(await admin.post(`${S}/contenidos/${id}/publicar`, { aceptarAvisos: true })); };
async function traerYCambiar(entrada, cambiar) {
  const { id } = ok(await admin.post(`${S}/contenidos/importar`, await entrada.cargar()), 201);
  const c = ok(await admin.get(`${S}/contenidos/${id}`));
  const { datos, seo } = cambiar(structuredClone(c.datos));
  ok(await admin.put(`${S}/contenidos/${id}`, { revision: c.revision, datos, ...(seo ? { seo: { ...c.seo, ...seo } } : {}) }));
  await publicar(id);
}

beforeAll(async () => {
  app = await startTestApp({ studio: {} });
  await seedUser(app.db, { email: 'admin@t.co', role: 'admin' });
  admin = app.client(); await admin.login('admin@t.co', 'clave-segura-123');
  dist = mkdtempSync(path.join(tmpdir(), 'studio-dist-'));
  mkdirSync(path.join(dist, 'articulos'));
  copyFileSync(path.join(raiz, 'index.html'), path.join(dist, 'index.html'));
  env = { ...process.env, VITE_API_URL: app.baseUrl.replace('/api/aula', ''), DIST_DIR: dist, STUDIO_CONTENIDO: path.join(dist, 'contenido.json') };
}, 180000);
afterAll(async () => { await app?.close(); if (dist) rmSync(dist, { recursive: true, force: true }); });

describe('compilación', () => {
  it('mezcla artículos nuevos, monografías, fichas y páginas nuevas, con sus metadatos y redirecciones', async () => {
    const doc = (html_) => ({ resumen: 'Resumen breve del contenido.', bloques: [{ id: 'a', tipo: 'encabezado', datos: { nivel: '2', texto: 'Primera parte' } }, { id: 'b', tipo: 'texto', datos: { html: html_ } }] });
    const art = ok(await admin.post(`${S}/contenidos`, { tipo: 'articulo', titulo: 'Artículo nacido en Studio', categoria: 'Calidad', datos: doc('<p>Texto con $1 y $& que no se rompe.</p>') }), 201).id;
    await publicar(art);
    const guia = ok(await admin.post(`${S}/contenidos`, { tipo: 'guia', titulo: 'Guía nueva', datos: doc('<p>Cuerpo de la guía.</p>'), seo: { titulo: 'Guía nueva de prueba', descripcion: 'Descripción propia.' } }), 201).id;
    await publicar(guia);
    ok(await admin.post(`${S}/contenidos/${guia}/direccion`, { slug: 'guia-movida' }));
    const mono = (await indiceDelVademecum()).find((m) => m.slug === 'metformina');
    await traerYCambiar(mono, (d) => ({ datos: { ...d, resumen: `${d.resumen} Frase agregada en Studio.` } }));
    const comunidad = (await fichasDe('comunidad'))[0];
    await traerYCambiar(comunidad, (d) => ({ datos: { ...d, intro: [`${d.intro[0]} Bienvenida desde Studio.`, ...d.intro.slice(1)] }, seo: { titulo: 'Título de comunidad desde Studio' } }));
    const larga = (await fichasDe('contigo')).find((f) => f.objeto.ampliada);
    await traerYCambiar(larga, (d) => ({ datos: { ...d, ampliada: { ...d.ampliada, olvido: 'Olvido editado en Studio.' } } }));

    expect(await guion('traer-contenido-studio')).toMatch(/5 contenidos publicados y 1 direcciones movidas/);
    await guion('prerenderizar-articulos');
    await guion('prerenderizar-paginas');
    expect(await guion('publicar-studio')).toMatch(/4 páginas con lo publicado, 1 páginas nuevas en \/p\/, 1 direcciones movidas/);

    const a = html('articulos/articulo-nacido-en-studio.html');
    expect(a).toContain('Texto con $1 y $&amp; que no se rompe.');
    expect(a).toContain('<title>Artículo nacido en Studio');
    expect(a).toMatch(/id="edvanta-studio">\{/);
    expect(html('sitemap.xml')).toContain('/articulos/articulo-nacido-en-studio');
    expect(html('vademecum/metformina.html')).toContain('Frase agregada en Studio.');
    const c = html(`${comunidad.slug}.html`);
    expect(c).toContain('Bienvenida desde Studio.');
    expect(c).toContain('<title>Título de comunidad desde Studio</title>');
    expect(html(`${larga.slug}.html`)).toContain('Olvido editado en Studio.');
    const g = html('p/guia-movida.html');
    expect(g).toContain('Cuerpo de la guía.');
    expect(g).toContain('<title>Guía nueva de prueba</title>');
    expect(g).toContain('href="https://edvanta.co/p/guia-movida"');
    expect(html('p/guia-nueva.html')).toContain('url=https://edvanta.co/p/guia-movida');
  }, 240000);

  it('sin respuesta de la API compila igual que siempre', async () => {
    const otro = path.join(dist, 'nada.json');
    env = { ...env, VITE_API_URL: 'http://127.0.0.1:9', STUDIO_CONTENIDO: otro };
    expect(await guion('traer-contenido-studio')).toMatch(/se compila con el contenido del código/);
    expect(JSON.parse(readFileSync(otro, 'utf8')).items).toEqual([]);
    expect(await guion('publicar-studio')).toMatch(/0 páginas con lo publicado, 0 páginas nuevas/);
  }, 60000);
});
