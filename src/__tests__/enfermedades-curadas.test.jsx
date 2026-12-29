import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';
import { enfermedades, getEnfermedad } from '../data/enfermedades';
import { CURADAS } from '../data/enfermedadesCuradas';
import { REVISION_CURADAS } from '../data/revisionClinica';
import { conTextoCurado, partesDeTexto, sinMarcas } from '../lib/enfermedades/texto';
import { contenidoEnfermedad } from '../../scripts/lib/contenido-paginas-fijas.mjs';

const DIR = path.resolve('src/data/enfermedadesCuradas');
const slugs = readdirSync(DIR).filter((f) => f.endsWith('.js') && f !== 'index.js').map((f) => f.slice(0, -3));
const cargadas = await Promise.all(slugs.map(async (s) => (await import(`../data/enfermedadesCuradas/${s}.js`)).default));
const REVISION = { revisor: 'Karla Hernández, Química Farmacéutica', reviewedAt: '2099-01-01' };
/** Los textos del archivo; `link` e `icon` son destinos, no se leen en pantalla. */
const cadenas = (v) => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.entries(v).filter(([k]) => k !== 'link' && k !== 'icon').flatMap(([, x]) => cadenas(x)) : []);
const articulos = new Set(readdirSync(path.resolve('public/articulos/articulos_edvanta'), { recursive: true }).filter((f) => f.endsWith('.md')).map((f) => path.basename(f, '.md')));

let actual;
vi.mock('../lib/contenidoStudio', async (original) => ({ ...(await original()), useFicha: () => actual, useRelaciones: () => [] }));
afterEach(cleanup);

describe('páginas de enfermedades con fuentes', () => {
  it('nada curado se publica sin la revisión de Karla, ni se toma prestada la fecha anterior', () => {
    expect(Object.keys(CURADAS).sort()).toEqual(Object.keys(REVISION_CURADAS).sort());
    const base = getEnfermedad('hipotiroidismo');
    const curada = { slug: 'hipotiroidismo', heroText: 'nuevo', seo: {}, cambios: ['x'] };
    expect(conTextoCurado(base, curada, undefined)).toBe(base);
    const lista = conTextoCurado(base, curada, REVISION);
    expect(lista).toMatchObject({ heroText: 'nuevo', reviewedAt: '2099-01-01', name: base.name });
    expect(lista.cambios).toBeUndefined();
  });

  it('separa citas, enlaces y texto, y los quita de los datos estructurados', () => {
    const t = 'Se separa del hierro [2]; mira [la guía](/articulos/levotiroxina-hierro-calcio) [1].';
    expect(partesDeTexto(t).map((p) => p.cita || p.ruta || p.texto)).toEqual(['Se separa del hierro ', 2, '; mira ', '/articulos/levotiroxina-hierro-calcio', ' ', 1, '.']);
    expect(sinMarcas(t)).toBe('Se separa del hierro; mira la guía.');
  });

  it.each(cargadas.map((c) => [c.slug, c]))('%s: citas con su fuente, enlaces que existen y SEO en su medida', (slug, c) => {
    const base = getEnfermedad(slug);
    expect(base, slug).toBeTruthy();
    const { fuentes, seo, cambios, ...visible } = c;
    const partes = cadenas(visible).flatMap(partesDeTexto);
    const citadas = new Set(partes.map((p) => p.cita).filter(Boolean));
    expect([...citadas].sort((a, b) => a - b)).toEqual(fuentes.map((_, i) => i + 1));
    for (const { ruta } of partes.filter((p) => p.ruta)) {
      const [, tipo, destino] = ruta.split('/');
      const existe = tipo === 'enfermedades' ? enfermedades.some((e) => e.slug === destino) : tipo === 'articulos' && articulos.has(destino);
      expect(existe, ruta).toBe(true);
    }
    expect(seo.title.length, seo.title).toBeLessThanOrEqual(60);
    expect(seo.description.length, seo.description).toBeGreaterThanOrEqual(110);
    expect(seo.description.length, seo.description).toBeLessThanOrEqual(160);
    expect(c.intro.alarm.length).toBeGreaterThan(0);
    expect(cambios.length).toBeGreaterThan(0);
  });

  it.each(cargadas.map((c) => [c.slug, c]))('%s: la página y el HTML estático muestran lo mismo', async (slug, c) => {
    const { default: EnfermedadPage } = await import('../pages/EnfermedadPage');
    actual = conTextoCurado(getEnfermedad(slug), c, REVISION);
    render(<AuthProvider><CartProvider><MemoryRouter initialEntries={[`/enfermedades/${slug}`]}><Routes><Route path="/enfermedades/:slug" element={<EnfermedadPage />} /></Routes></MemoryRouter></CartProvider></AuthProvider>);
    const main = screen.getByRole('main');
    const html = document.createElement('div');
    html.innerHTML = contenidoEnfermedad(actual, {});
    const corrido = (n) => n.textContent.replace(/\s+/g, ' ');
    const { fuentes, seo, cambios, slug: _s, titulos, ...visible } = c;
    for (const t of cadenas(visible)) {
      const esperado = partesDeTexto(t).map((p) => (p.cita ? `[${p.cita}]` : p.texto)).join('').replace(/\s+/g, ' ').trim();
      expect(corrido(main), t).toContain(esperado);
      if (t !== c.heroText && t !== c.heroTitle) expect(corrido(html), t).toContain(esperado);
    }
    expect(within(main).getByRole('heading', { name: 'Fuentes' })).toBeTruthy();
    expect(main.querySelectorAll('.practi-fuentes li')).toHaveLength(fuentes.length);
    expect(html.querySelectorAll('ol li[id^="fuente-"]')).toHaveLength(fuentes.length);
  });

  it('cada página curada tiene su expediente de evidencia', () => {
    for (const s of slugs) {
      const e = JSON.parse(readFileSync(path.resolve(`seo/calidad/evidencia/${s}.json`), 'utf8'));
      expect(e.afirmaciones.every((a) => a.cita && a.fuente && a.texto), s).toBe(true);
    }
  });
});
