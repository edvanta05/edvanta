/** El sitio muestra lo publicado en Studio y, si la API falla, sigue igual que siempre. */
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CartProvider } from '../context/CartContext';
import { MONOGRAFIAS } from '../data/vademecum/index.js';
import { olvidarContenido } from '../lib/contenidoStudio';
import ArticuloPage from '../pages/ArticuloPage';
import PaginaPublicada from '../pages/PaginaPublicada';
import VademecumPagina from '../pages/VademecumPagina';

vi.mock('../components/edvanta/SiteHeader', () => ({ default: () => null }));
vi.mock('../components/edvanta/SiteFooter', () => ({ default: () => null }));

const EXISTENTE = 'levotiroxina-para-que-sirve';
let publicados; let redirecciones; let falla;
beforeEach(() => {
  olvidarContenido(); publicados = {}; redirecciones = []; falla = false;
  Element.prototype.scrollIntoView = vi.fn(); window.scrollTo = vi.fn();
  window.matchMedia ??= () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  vi.stubGlobal('IntersectionObserver', class { observe() {} unobserve() {} disconnect() {} });
  vi.stubGlobal('fetch', vi.fn(async (url) => {
    const u = String(url);
    if (u.includes('/api/contenido/') && falla) throw new TypeError('sin red');
    if (u.includes('/api/contenido/redirecciones')) return { ok: true, status: 200, json: async () => ({ redirecciones }) };
    const m = /\/api\/contenido\/(.+)$/.exec(u);
    if (m) return { ok: true, status: 200, json: async () => ({ contenido: publicados[m[1]] || null }) };
    const f = path.join('public', decodeURI(u.replace(/^https?:\/\/[^/]+/, '').replace(/\?.*$/, '')));
    if (/\.md$/.test(f)) return { ok: true, status: 200, headers: new Headers({ 'content-type': 'text/markdown' }), text: async () => readFileSync(f, 'utf8') };
    return { ok: true, status: 200, json: async () => ({ data: [] }), text: async () => '' };
  }));
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); document.head.innerHTML = ''; });

const Donde = () => <output data-testid="donde">{useLocation().pathname}</output>;
const abrir = (ruta) => render(<CartProvider><MemoryRouter initialEntries={[ruta]}><Donde /><Routes>
  <Route path="/articulos/:slug" element={<ArticuloPage />} /><Route path="/vademecum/:slug" element={<VademecumPagina />} /><Route path="/p/*" element={<PaginaPublicada />} />
</Routes></MemoryRouter></CartProvider>);
const meta = (n) => document.head.querySelector(`meta[name="${n}"]`)?.content;
const documento = (tipo, slug, ruta, extra = {}) => ({
  tipo, formato: 'documento', slug, ruta, titulo: 'Título de Studio', resumen: 'Resumen de Studio', autor: 'Autora', revisor: '', revisorUrl: '', portada: null, relacionados: [], categoria: 'Calidad farmacéutica', etiquetas: [], audiencia: 'profesional',
  seo: {}, relaciones: [], enlazadoDesde: [], referencias: [{ id: 5, cita: 'Fuente uno. https://fuente.org/a', url: 'https://fuente.org/a' }], actualizado: '2026-12-29', publicadoEn: '2026-12-29T00:00:00Z',
  doc: { v: 1, bloques: [{ id: 'a', tipo: 'encabezado', datos: { nivel: '2', texto: 'Sección de Studio' } }, { id: 'b', tipo: 'texto', datos: { html: '<p>Texto de Studio [@5].</p>' } }] }, ...extra,
});

describe('artículos', () => {
  it('uno del sitio pasa a mostrar lo publicado, con sus metadatos', async () => {
    publicados[`articulo/${EXISTENTE}`] = documento('articulo', EXISTENTE, `/articulos/${EXISTENTE}`, { seo: { titulo: 'Título para buscadores', descripcion: 'Descripción para buscadores.', indexar: false } });
    abrir(`/articulos/${EXISTENTE}`);
    expect(await screen.findByRole('heading', { level: 1, name: /Título\s+de Studio/ })).toBeTruthy();
    expect(await screen.findByRole('heading', { name: 'Sección de Studio' })).toBeTruthy();
    expect(screen.getByText('Resumen de Studio')).toBeTruthy();
    await waitFor(() => expect(document.title).toBe('Título para buscadores | Edvanta'));
    expect(meta('description')).toBe('Descripción para buscadores.');
    expect(meta('robots')).toContain('noindex');
    expect(document.head.querySelector('link[rel=canonical]').href).toBe(`https://edvanta.co/articulos/${EXISTENTE}`);
    // La cita se numera y su dirección se enlaza una sola vez.
    expect(document.querySelector('#ref-1').querySelectorAll('a')).toHaveLength(1);
    expect(document.body.textContent).not.toContain('[@5]');
  });
  it('uno que nació en Studio se abre por su dirección', async () => {
    publicados['articulo/nuevo-de-studio'] = documento('articulo', 'nuevo-de-studio', '/articulos/nuevo-de-studio');
    abrir('/articulos/nuevo-de-studio');
    expect(await screen.findByText('Texto de Studio', { exact: false })).toBeTruthy();
    expect(screen.queryByText(/No encontramos/)).toBeNull();
  });
  it('si la API falla, el del sitio sigue igual y el que no existe lo dice', async () => {
    falla = true;
    const consola = vi.spyOn(console, 'error').mockImplementation(() => {});
    const r = abrir(`/articulos/${EXISTENTE}`);
    expect(await screen.findByText(/hormona T4 hecha en laboratorio/, {}, { timeout: 5000 })).toBeTruthy();
    r.unmount();
    abrir('/articulos/esto-no-existe');
    expect(await screen.findByText(/No encontramos este artículo/)).toBeTruthy();
    expect(consola).not.toHaveBeenCalled();
    consola.mockRestore();
  });
  it('una dirección movida lleva a la nueva', async () => {
    redirecciones = [{ desde: '/articulos/direccion-vieja', hacia: '/p/destino' }];
    abrir('/articulos/direccion-vieja');
    await waitFor(() => expect(screen.getByTestId('donde').textContent).toBe('/p/destino'));
  });
});

describe('vademécum', () => {
  const original = MONOGRAFIAS.find((m) => m.slug === 'losartan');
  const publicada = (monografia, extra) => ({ tipo: 'monografia', formato: 'monografia', slug: monografia.slug, ruta: `/vademecum/${monografia.slug}`, titulo: monografia.titulo, seo: {}, relaciones: [], enlazadoDesde: [], actualizado: '2026-12-29', publicadoEn: 'x', monografia, ...extra });
  it('muestra la monografía publicada, sus campos nuevos y lo que se quitó no se hereda', async () => {
    const sinRevisor = { ...original, dci: 'Losartán DCI', formula: 'C22H23ClN6O', jurisdicciones: [{ pais: 'Colombia', autoridad: 'INVIMA', indicaciones: 'Hipertensión en adultos [1].' }], paraPacientes: 'Explicación para la persona.', secciones: original.secciones.map((s, i) => (i ? s : { ...s, bloques: ['Párrafo de Studio.', ...s.bloques] })) };
    delete sinRevisor.revisor;
    publicados['monografia/losartan'] = publicada(sinRevisor, { relaciones: [{ relacion: 'curso', etiqueta: 'Curso relacionado', destino: '/curso-de-x' }] });
    abrir('/vademecum/losartan');
    expect(await screen.findByText('Párrafo de Studio.')).toBeTruthy();
    for (const t of ['C22H23ClN6O', 'Explicación para la persona.', 'INVIMA']) expect(document.body.textContent).toContain(t);
    expect(screen.getAllByRole('link', { name: /Curso relacionado/ })[0].getAttribute('href')).toBe('/curso-de-x');
    await waitFor(() => expect(meta('robots')).toContain('noindex'));
  });
  it('sin nada publicado, la del sitio', async () => {
    abrir('/vademecum/losartan');
    expect(screen.getAllByText(/Losartán/).length).toBeGreaterThan(0);
    await waitFor(() => expect(fetch).toHaveBeenCalled());
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Losartán');
  });
});

describe('páginas de /p/', () => {
  it('muestra la publicada y avisa si no hay ninguna', async () => {
    publicados['p/mi-guia'] = documento('guia', 'mi-guia', '/p/mi-guia');
    const r = abrir('/p/mi-guia');
    expect(await screen.findByRole('heading', { level: 1, name: 'Título de Studio' })).toBeTruthy();
    await waitFor(() => expect(document.head.querySelector('link[rel=canonical]').href).toBe('https://edvanta.co/p/mi-guia'));
    r.unmount();
    abrir('/p/no-hay');
    expect(await screen.findByRole('heading', { level: 1, name: /no encontrada/i })).toBeTruthy();
  });
});

describe('peso del sitio', () => {
  it('nada público importa el editor: solo App.jsx lo carga, aparte y al entrar a /studio', () => {
    const archivos = [];
    const ver = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) { if (!/^src\/(studio|__tests__)$/.test(f)) ver(f); } else if (/\.jsx?$/.test(f)) archivos.push(f); } };
    ver('src');
    const culpables = [];
    for (const f of archivos) {
      for (const [linea, , desde] of readFileSync(f, 'utf8').matchAll(/(import|from)\s*\(?\s*['"](\.[^'"]+)['"]/g)) {
        if (path.join(path.dirname(f), desde).startsWith('src/studio/')) culpables.push([f, /^import\s*\(/.test(linea)]);
      }
    }
    expect(culpables).toEqual([['src/App.jsx', true]]);
  });
});
