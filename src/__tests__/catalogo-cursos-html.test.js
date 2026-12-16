/**
 * /cursos con la lista de fichas en el HTML (12-dic-2026): antes no
 * enlazaba ninguna y Google veía el catálogo vacío.
 */
import { describe, expect, it } from 'vitest';
import { cargarCatalogoDeCursos, contenidoCatalogo } from '../../scripts/lib/contenido-catalogo.mjs';

const SITIO = 'https://edvanta.co';
const respuestas = {
  '/api/sitemap-cursos.xml': `<urlset><url><loc>${SITIO}/curso-de-arcgis</loc></url><url><loc>${SITIO}/curso-de-lean</loc></url><url><loc>${SITIO}/curso-de-lean/clase/intro</loc></url><url><loc>${SITIO}/curso-de-manipulacion-de-alimentos</loc></url></urlset>`,
  '/api/courses?limit=100&page=1': { data: [{ title: 'Lean', url: '/curso-de-lean', category: 'Gestión de calidad' }], pagination: { totalPages: 1 } },
  '/api/cursos-edvanta': { data: [{ title: 'Curso de Manipulación de Alimentos', to: '/curso-de-manipulacion-de-alimentos', category: 'Calidad e inocuidad' }] },
  '/api/ficha/curso-de-arcgis': { data: { titulo: 'ArcGIS', categoria: 'Legal, Ofimática e Ingeniería' } },
};
const fetcher = async (url) => {
  const r = respuestas[url.replace(SITIO, '')];
  return r ? { ok: true, json: async () => r, text: async () => r } : { ok: false };
};

describe('catálogo de /cursos en el HTML', () => {
  it('toma las fichas del sitemap (sin clases) y les pone título y categoría', async () => {
    const cursos = await cargarCatalogoDeCursos(SITIO, { fetcher });
    expect(cursos.map((c) => c.url).sort()).toEqual(['/curso-de-arcgis', '/curso-de-lean', '/curso-de-manipulacion-de-alimentos']);
    expect(cursos.find((c) => c.url === '/curso-de-arcgis')).toMatchObject({ titulo: 'ArcGIS', categoria: 'Legal, Ofimática e Ingeniería' });
  });

  it('con la API en otro origen, el sitemap y los datos salen de la API', async () => {
    const API = 'https://api.edvanta.co';
    const pedidas = [];
    const cursos = await cargarCatalogoDeCursos(SITIO, {
      api: API,
      fetcher: async (url) => {
        pedidas.push(url);
        if (!url.startsWith(`${API}/api/`)) return { ok: false };
        const r = respuestas[url.replace(API, '')];
        return r ? { ok: true, json: async () => r, text: async () => r } : { ok: false };
      },
    });
    expect(cursos.map((c) => c.url).sort()).toEqual(['/curso-de-arcgis', '/curso-de-lean', '/curso-de-manipulacion-de-alimentos']);
    expect(pedidas[0]).toBe(`${API}/api/sitemap-cursos.xml`);
  });

  it('agrupa por categoría, enlaza cada ficha y escapa el texto', () => {
    const html = contenidoCatalogo([
      { url: '/curso-de-lean', titulo: 'Lean <básico>', categoria: 'Gestión de calidad' },
      { url: '/curso-de-arcgis', titulo: 'ArcGIS', categoria: 'Otros cursos' },
    ]);
    expect(html).toContain('<h2>Todos los cursos (2)</h2>');
    expect(html).toContain('<a href="/curso-de-lean">Lean &lt;básico&gt;</a>');
    expect(html.indexOf('Gestión de calidad')).toBeLessThan(html.indexOf('Otros cursos'));
  });

  it('sin API no rompe: devuelve lista vacía y no agrega nada', async () => {
    expect(await cargarCatalogoDeCursos(SITIO, { fetcher: async () => { throw new Error('sin red'); } })).toEqual([]);
    expect(contenidoCatalogo([])).toBe('');
  });
});
