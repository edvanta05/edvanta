/**
 * ============================================================
 *  fecha-de-fuentes.mjs — Cuándo cambió por última vez una página fija
 *
 *  23-dic-2026. En el mapa del sitio, 241 direcciones iban sin lastmod:
 *  las páginas fijas, las herramientas, las guías y Edvanta Brasil no
 *  declaraban dateModified en su JSON-LD, porque su texto no vive en un
 *  artículo con fecha sino en los datos y los scripts que las arman.
 *
 *  La fecha honesta es la del último commit que tocó esos archivos. Se
 *  pregunta a git cuando hay historia; en el build de producción, que
 *  trabaja sobre un checkout sin historia, se lee la que dejó sellada
 *  `node scripts/sellar-fechas.mjs` en src/data/fechasDeFuentes.json.
 *
 *  Es una fecha real y verificable, no es por página —varias comparten
 *  fecha— y se mueve solo cuando el contenido se mueve, que es lo que
 *  Google espera de un lastmod. Si no hay ni git ni sello, devuelve
 *  null y la página sigue sin fecha, como antes.
 * ============================================================
 */
import { execFileSync, } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

/** Los grupos de páginas que no tienen fecha propia, con sus fuentes. */
export const GRUPOS = {
  paginasFijas: [
    'scripts/seo-rutas-fijas.mjs',
    'scripts/prerenderizar-paginas.mjs',
    'scripts/lib/contenido-paginas-fijas.mjs',
    'scripts/lib/contenido-grafo-profesional.mjs',
    'scripts/lib/contenido-catalogo.mjs',
    'scripts/lib/contenido-escuela-marketing.mjs',
    'scripts/lib/contenido-brasil.mjs',
    'src/data/edvanta',
  ],
  guias: ['src/data/guiasVenta.js', 'src/data/preciosGuias.js', 'src/data/seoGuias.js'],
};

const selladas = (() => {
  try {
    return JSON.parse(readFileSync(path.join(raiz, 'src', 'data', 'fechasDeFuentes.json'), 'utf8'));
  } catch {
    return {};
  }
})();

const esFecha = (f) => /^\d{4}-\d{2}-\d{2}$/.test(String(f || ''));
const cache = new Map();

/**
 * La fecha (AAAA-MM-DD) del último commit que tocó esos archivos, o null.
 * @param {string[]} fuentes rutas relativas a la raíz del repositorio.
 * @param {{sinSello?: boolean}} opciones sinSello: no recurrir al sello guardado.
 */
export function fechaDeFuentes(fuentes = GRUPOS.paginasFijas, { sinSello = false } = {}) {
  const clave = `${sinSello ? 'git:' : ''}${fuentes.join('|')}`;
  if (cache.has(clave)) return cache.get(clave);
  let fecha = null;
  try {
    const salida = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...fuentes], {
      cwd: raiz, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (esFecha(salida)) fecha = salida;
  } catch {
    fecha = null;
  }
  if (!fecha && !sinSello) {
    // Sin historia de git (el build de producción): la fecha sellada del grupo.
    const grupo = Object.entries(GRUPOS).find(([, a]) => a.join('|') === fuentes.join('|'))?.[0];
    if (grupo && esFecha(selladas[grupo])) fecha = selladas[grupo];
  }
  cache.set(clave, fecha);
  return fecha;
}
