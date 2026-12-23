/**
 * Texto editorial de las portadas (src/data/edvanta/textosDePortada.js).
 * 23-dic-2026: veintiuna portadas llegaban a Google con menos de cincuenta
 * palabras. Cada texto debe estar completo, no repetirse y enlazar a
 * páginas que existen en el sitio.
 */
import { describe, expect, it } from 'vitest';
import { RUTAS_FIJAS } from '../../scripts/seo-rutas-fijas.mjs';
import { HERRAMIENTAS } from '../data/edvanta/herramientas.js';
import { TEXTOS_DE_PORTADA, htmlDeTextoDePortada, textoDePortada } from '../data/edvanta/textosDePortada.js';

// Estas dos las arma prerenderizar-paginas.mjs, no seo-rutas-fijas.mjs.
// Las dos están publicadas y responden 200 (comprobado el 23-dic-2026).
// Las arma prerenderizar-paginas.mjs fuera de RUTAS_FIJAS: las dos primeras
// a mano, las de herramientas recorriendo HERRAMIENTAS.
const FUERA_DE_RUTAS_FIJAS = [
  '/empresas/marketing',
  '/escuelas/marketing-y-comunicacion-farmaceutica',
  '/herramientas',
  ...HERRAMIENTAS.map((h) => `/herramientas/${h.slug}`),
];
const rutasDelSitio = new Set([...RUTAS_FIJAS.map((r) => r.ruta), ...FUERA_DE_RUTAS_FIJAS]);

describe('texto editorial de las portadas', () => {
  it('cada portada con texto existe en el sitio', () => {
    for (const ruta of Object.keys(TEXTOS_DE_PORTADA)) {
      expect(rutasDelSitio.has(ruta), ruta).toBe(true);
    }
  });

  it('cada texto está completo y pasa de 100 palabras', () => {
    for (const [ruta, t] of Object.entries(TEXTOS_DE_PORTADA)) {
      expect(t.titulo, ruta).toBeTruthy();
      expect(t.parrafos.length, ruta).toBeGreaterThanOrEqual(2);
      expect(t.lista.length, ruta).toBeGreaterThanOrEqual(3);
      expect(t.enlaces.length, ruta).toBeGreaterThanOrEqual(2);
      const palabras = htmlDeTextoDePortada(t).replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
      expect(palabras, ruta).toBeGreaterThan(100);
    }
  });

  it('los enlaces apuntan a páginas del sitio', () => {
    for (const [ruta, t] of Object.entries(TEXTOS_DE_PORTADA)) {
      for (const [, url] of t.enlaces) {
        expect(url.startsWith('/'), `${ruta} → ${url}`).toBe(true);
        expect(url, `${ruta} → ${url}`).not.toBe(ruta);
      }
    }
  });

  it('ningún párrafo se repite entre portadas', () => {
    const todos = Object.values(TEXTOS_DE_PORTADA).flatMap((t) => t.parrafos);
    expect(todos.filter((p, i) => todos.indexOf(p) !== i)).toEqual([]);
  });

  it('textoDePortada ignora la barra final y devuelve null si no hay texto', () => {
    expect(textoDePortada('/recursos/')).toBe(TEXTOS_DE_PORTADA['/recursos']);
    expect(textoDePortada('/una-pagina-que-no-tiene-texto')).toBe(null);
    expect(textoDePortada('')).toBe(null);
  });
});
