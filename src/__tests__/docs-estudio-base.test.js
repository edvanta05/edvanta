/**
 * Edvanta Docs vive en dos direcciones con el mismo código: el subdominio
 * docs.edvanta.co (en la raíz) y edvanta.co/docs. Estas pruebas cuidan que
 * los enlaces se armen bien en las dos y que nadie salga del estudio por
 * un «volver» manipulado.
 */
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import {
  DOCS_BASE, esHostDeDocs, esRutaDeDocs, ruta,
} from '../docs/base';
import { destinoSeguro, urlDelSitio } from '../docs/lib/estructura';

describe('docs · host y base', () => {
  it('reconoce el subdominio del estudio y nada más', () => {
    expect(esHostDeDocs('docs.edvanta.co')).toBe(true);
    expect(esHostDeDocs('docs.localhost')).toBe(true);
    expect(esHostDeDocs('DOCS.edvanta.co')).toBe(true);
    expect(esHostDeDocs('edvanta.co')).toBe(false);
    expect(esHostDeDocs('www.edvanta.co')).toBe(false);
    expect(esHostDeDocs('misdocs.edvanta.co')).toBe(false);
    expect(esHostDeDocs('localhost')).toBe(false);
    expect(esHostDeDocs('')).toBe(false);
  });

  it('en las pruebas (localhost) el estudio vive en /docs', () => {
    expect(DOCS_BASE).toBe('/docs');
  });

  it('arma las rutas en el subdominio (base vacía) y en /docs', () => {
    expect(ruta('/', '')).toBe('/');
    expect(ruta('', '')).toBe('/');
    expect(ruta('/cursos/3', '')).toBe('/cursos/3');
    expect(ruta('cursos', '')).toBe('/cursos');
    expect(ruta('/', '/docs')).toBe('/docs');
    expect(ruta('/cursos/3/clases/9', '/docs')).toBe('/docs/cursos/3/clases/9');
    expect(ruta('equipo', '/docs')).toBe('/docs/equipo');
    expect(ruta('/cursos')).toBe('/docs/cursos');
  });

  it('distingue las rutas del sitio que son del estudio', () => {
    expect(esRutaDeDocs('/docs')).toBe(true);
    expect(esRutaDeDocs('/docs/cursos/1')).toBe(true);
    expect(esRutaDeDocs('/docsx')).toBe(false);
    expect(esRutaDeDocs('/aula/docs')).toBe(false);
    expect(esRutaDeDocs('/')).toBe(false);
  });
});

describe('docs · a dónde se vuelve después de entrar', () => {
  it('acepta solo páginas internas del estudio', () => {
    expect(destinoSeguro('/docs/cursos/4?ver=publicar', '/docs')).toBe('/docs/cursos/4?ver=publicar');
    expect(destinoSeguro('/docs', '/docs')).toBe('/docs');
    expect(destinoSeguro('/cursos/4', '')).toBe('/cursos/4');
  });

  it('descarta lo externo, lo del sitio y las pantallas de acceso', () => {
    expect(destinoSeguro('https://otro.com/docs', '/docs')).toBe('/docs');
    expect(destinoSeguro('//otro.com/docs', '/docs')).toBe('/docs');
    expect(destinoSeguro('/aula/admin', '/docs')).toBe('/docs');
    expect(destinoSeguro('/docs/entrar', '/docs')).toBe('/docs');
    expect(destinoSeguro('/docs/acceso', '/docs')).toBe('/docs');
    expect(destinoSeguro('/docs/recuperar?x=1', '/docs')).toBe('/docs');
    expect(destinoSeguro('/entrar', '')).toBe('/');
    expect(destinoSeguro(null, '')).toBe('/');
    expect(destinoSeguro(undefined, '/docs')).toBe('/docs');
  });

  it('los enlaces al sitio son relativos en /docs y absolutos en el subdominio', () => {
    expect(urlDelSitio('/aula/admin/cursos', '/docs')).toBe('/aula/admin/cursos');
    expect(urlDelSitio('/aula/admin/cursos', '')).toBe('https://edvanta.co/aula/admin/cursos');
  });
});

describe('docs · montaje', () => {
  const leer = (f) => readFileSync(path.join(process.cwd(), f), 'utf8');

  it('main.jsx monta el estudio en el subdominio, cargado aparte', () => {
    const main = leer('src/main.jsx');
    expect(main).toMatch(/esHostDeDocs\(\)/);
    expect(main).toMatch(/lazy\(\(\) => import\('\.\/docs\/DocsApp\.jsx'\)\)/);
    // Sin import estático del estudio: el sitio no lo descarga.
    expect(main).not.toMatch(/^import .*docs\/DocsApp/m);
    expect(main).toMatch(/noindex,nofollow/);
    // El sitio sigue conservando su texto estático mientras carga.
    expect(main).toMatch(/__EDVANTA_HTML_INICIAL__ = raiz\.innerHTML/);
  });

  it('App.jsx lo monta en /docs/* como aplicación, sin carrito', () => {
    const app = leer('src/App.jsx');
    expect(app).toMatch(/<Route path="\/docs\/\*" element={<DocsApp \/>} \/>/);
    expect(app).toMatch(/const DocsApp = lazy\(\(\) => import\('\.\/docs\/DocsApp'\)\)/);
    expect(app).toMatch(/'\/aula', '\/campus', '\/docs'\]/);
    expect(app).toMatch(/APLICACIONES = \[[^\]]*'\/docs'/);
  });

  it('el menú de administración del Aula y Edvanta Design enlazan el estudio', async () => {
    const { ADMIN_NAV } = await import('../aula/nav');
    const opciones = ADMIN_NAV.flatMap((g) => g.items || []);
    expect(opciones.find((o) => o.to === '/docs')?.label).toBe('Edvanta Docs');
    expect(leer('src/pages/AdminDesign.jsx')).toMatch(/to="\/docs"/);
  });

  it('el estudio no se indexa ni se guarda en caché', () => {
    expect(leer('public/robots.txt')).toMatch(/^Disallow: \/docs$/m);
    expect(leer('customHttp.yml')).toMatch(/pattern: '\/docs\/\*\*'\n\s+headers:\n\s+- key: Cache-Control\n\s+value: 'no-store'/);
  });
});
