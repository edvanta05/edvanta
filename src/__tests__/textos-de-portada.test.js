/**
 * Texto editorial de las portadas (src/data/edvanta/textosDePortada.js).
 * 23-dic-2026: veintiuna portadas llegaban a Google con menos de cincuenta
 * palabras. Cada texto debe estar completo, no repetirse y enlazar a
 * páginas que existen en el sitio.
 */
import { describe, expect, it } from 'vitest';
import { RUTAS_FIJAS } from '../../scripts/seo-rutas-fijas.mjs';
import { HERRAMIENTAS } from '../data/edvanta/herramientas.js';
import { TEXTOS_DE_PORTADA, faqDeTextoDePortada, htmlDeTextoDePortada, textoDePortada } from '../data/edvanta/textosDePortada.js';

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

/**
 * 23-dic-2026, segunda vuelta. Karla pidió textos más amplios: cada
 * portada suma un párrafo y sus preguntas frecuentes, que también van
 * al JSON-LD como FAQPage para que los asistentes de IA las extraigan.
 */
describe('las portadas responden preguntas', () => {
  const palabras = (t) => t.trim().split(/\s+/).filter(Boolean).length;
  const normal = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, '').trim();

  it('cada portada pasa de 180 palabras', () => {
    for (const [ruta, t] of Object.entries(TEXTOS_DE_PORTADA)) {
      const todo = [t.titulo, ...(t.parrafos || []), ...(t.lista || []), ...(t.preguntas || []).flatMap((q) => [q.p, q.r])].join(' ');
      expect(palabras(todo), `${ruta}: ${palabras(todo)} palabras`).toBeGreaterThan(180);
    }
  });

  it('cada portada trae al menos dos preguntas, con pregunta y respuesta', () => {
    for (const [ruta, t] of Object.entries(TEXTOS_DE_PORTADA)) {
      expect(t.preguntas?.length || 0, ruta).toBeGreaterThanOrEqual(2);
      for (const q of t.preguntas) {
        expect(q.p.endsWith('?'), `${ruta}: ${q.p}`).toBe(true);
        expect(palabras(q.r), `${ruta}: ${q.p}`).toBeGreaterThanOrEqual(15);
      }
    }
  });

  it('ninguna pregunta se repite entre portadas', () => {
    const vistas = new Map();
    for (const [ruta, t] of Object.entries(TEXTOS_DE_PORTADA)) {
      for (const q of t.preguntas || []) {
        expect(vistas.has(normal(q.p)), `${q.p} está en ${vistas.get(normal(q.p))} y en ${ruta}`).toBe(false);
        vistas.set(normal(q.p), ruta);
      }
    }
  });

  it('el HTML y el FAQPage llevan las mismas preguntas', () => {
    for (const [ruta, t] of Object.entries(TEXTOS_DE_PORTADA)) {
      const html = htmlDeTextoDePortada(t);
      const faq = faqDeTextoDePortada(t);
      expect(faq.mainEntity.length, ruta).toBe(t.preguntas.length);
      for (const q of t.preguntas) {
        expect(html.includes(q.p.replaceAll('¿', '¿')), `${ruta}: ${q.p}`).toBe(true);
        expect(faq.mainEntity.some((x) => x.name === q.p && x.acceptedAnswer.text === q.r), `${ruta}: ${q.p}`).toBe(true);
      }
    }
  });
});
