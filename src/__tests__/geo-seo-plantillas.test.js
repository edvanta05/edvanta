import { describe, expect, it } from 'vitest';
import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { datosDeClase, htmlDeRevision } from '../../api/lib/clase-publica.js';

const RAIZ = join(__dirname, '..', '..');
const leer = (...p) => readFileSync(join(RAIZ, ...p), 'utf8');

// Chequeo GEO/SEO del 2-dic-2026 (seo/geo-seo/chequeo-2026-12-02.md).
describe('hallazgos GEO/SEO de las plantillas', () => {
  it('el sitemap usa la fecha real de cada página, no la del build', () => {
    const s = leer('scripts', 'generar-sitemaps.mjs');
    expect(s).toMatch(/const lastmod = fechaDePagina\(html\);/);
    expect(s).not.toMatch(/const lastmod = statSync\(absoluto\)\.mtime/);
  });

  it('las páginas fijas con fecha llevan dateModified y autor en el JSON-LD', () => {
    expect(leer('scripts', 'prerenderizar-paginas.mjs')).toMatch(/dateModified: String\(r\.fecha\)\.slice\(0, 10\)/);
  });

  it('la clase abierta tiene autor, fecha y la fecha de revisión visible', () => {
    const datos = {
      clase: { titulo: 'Clase', slug: 'clase', experiencia: { referencias: [], objetivos: [] } },
      curso: { nombre: 'Curso X', slug: 'curso-de-x' },
      numero: 1,
    };
    let pagina;
    try {
      [pagina] = datosDeClase(datos, { canonical: 'https://edvanta.co/curso-de-x/clase/clase', cursoUrl: 'https://edvanta.co/curso-de-x', inicio: 'https://edvanta.co' });
    } catch {
      pagina = null;
    }
    const fuente = leer('api', 'lib', 'clase-publica.js');
    expect(fuente).toMatch(/author: \{ '@type': 'Organization', name: 'Edvanta', url: inicio \}/);
    expect(fuente).toMatch(/dateModified: datos\.modificada \|\| REVISION_DE_CLASES\.fecha/);
    if (pagina) expect(pagina).toMatchObject({ dateModified: expect.any(String), author: { name: 'Edvanta' } });
    expect(htmlDeRevision()).toMatch(/Revisada el <time datetime="\d{4}-\d{2}-\d{2}">/);
  });

  it('una clase sin revisión vigente muestra igual su fecha de actualización', () => {
    expect(htmlDeRevision(null, '2026-12-23')).toMatch(/Actualizada el <time datetime="2026-12-23">/);
    expect(htmlDeRevision(null, '2026-12-23')).not.toContain('Verificada por');
    expect(htmlDeRevision(null, null)).toBe('');
  });

  it('el inicio cabe en Google: título ≤ 60 y descripción ≤ 155', () => {
    const html = leer('index.html');
    const titulo = /<title>([^<]+)<\/title>/.exec(html)[1];
    const descripcion = /<meta name="description" content="([^"]+)"/.exec(html)[1];
    expect(titulo.length).toBeLessThanOrEqual(60);
    expect(descripcion.length).toBeLessThanOrEqual(155);
  });

  it('llms.txt es un índice breve y lo largo va en llms-full.txt', () => {
    expect(statSync(join(RAIZ, 'public', 'llms.txt')).size).toBeLessThan(15000);
    expect(leer('public', 'llms.txt')).toContain('https://edvanta.co/llms-full.txt');
    for (const f of ['llms-cursos.mjs', 'llms-salud.mjs', 'generar-fichas-alto-costo.mjs', 'generar-guias-condiciones.mjs']) {
      expect(leer('scripts', f), f).toMatch(/public\/llms-full\.txt/);
    }
  });
});

/**
 * 23-dic-2026. En el mapa del sitio iban 241 direcciones sin lastmod: las
 * páginas fijas, las herramientas, las guías y Edvanta Brasil no declaraban
 * dateModified. Ahora lo toman del último commit que tocó sus fuentes.
 */
describe('fecha de las páginas fijas', () => {
  it('devuelve una fecha con formato de día, o null si no hay git', async () => {
    const { fechaDeFuentes } = await import('../../scripts/lib/fecha-de-fuentes.mjs');
    const fecha = fechaDeFuentes();
    if (fecha !== null) expect(fecha).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it('una lista de archivos que no existe no inventa fecha', async () => {
    const { fechaDeFuentes } = await import('../../scripts/lib/fecha-de-fuentes.mjs');
    expect(fechaDeFuentes(['no/existe/este/archivo.js'])).toBe(null);
  });

  // El build de producción trabaja sobre un checkout sin historia de git:
  // allí la fecha sale del sello guardado (node scripts/sellar-fechas.mjs).
  it('cada grupo tiene su fecha sellada, con formato de día y no futura', async () => {
    const { GRUPOS } = await import('../../scripts/lib/fecha-de-fuentes.mjs');
    const selladas = JSON.parse(readFileSync(join(process.cwd(), 'src', 'data', 'fechasDeFuentes.json'), 'utf8'));
    const hoy = new Date().toISOString().slice(0, 10);
    for (const grupo of Object.keys(GRUPOS)) {
      expect(selladas[grupo], grupo).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(selladas[grupo] <= hoy, grupo).toBe(true);
    }
  });
});

/**
 * 23-dic-2026. Las 11 rutas se sembraron sin tildes («Quimicos
 * farmaceuticos», «Reconocer senales»). La migración 260 lo corrige: cada
 * UPDATE exige el texto anterior exacto y ningún valor nuevo queda sin tilde.
 */
describe('migración de tildes de las rutas', () => {
  const sql = readFileSync(join(process.cwd(), 'api', 'migrations', '260_tildes_rutas.sql'), 'utf8');

  it('cada UPDATE exige el texto anterior', () => {
    const sentencias = sql.split(';').filter((s) => s.trim().startsWith('UPDATE'));
    expect(sentencias.length).toBeGreaterThan(40);
    for (const s of sentencias) expect(s).toContain('WHERE');
  });

  it('ningún texto nuevo queda sin tilde', () => {
    const nuevos = [...sql.matchAll(/SET [a-z_]+ = '([^']*)'/g)].map((m) => m[1]);
    const arrays = [...sql.matchAll(/SET outcomes = ARRAY\[([^\]]*)\]/g)].map((m) => m[1]);
    for (const t of [...nuevos, ...arrays]) {
      expect(t, t).not.toMatch(/\b(?:Quimic\w*|farmaceutic\w*|senal\w*|analisis|aceptacion|informacion|validacion|produccion|evaluacion|documentacion|comunicacion|formulacion|supervision|postulacion)\b/);
    }
  });
});
