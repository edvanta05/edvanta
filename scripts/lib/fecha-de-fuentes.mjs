/**
 * ============================================================
 *  fecha-de-fuentes.mjs — Cuándo cambió por última vez una página fija
 *
 *  23-dic-2026. En el mapa del sitio, 241 direcciones iban sin lastmod:
 *  las páginas fijas, las herramientas y Edvanta Brasil no declaraban
 *  dateModified en su JSON-LD, porque su texto no vive en un artículo
 *  con fecha sino en los datos y los scripts que las arman.
 *
 *  Aquí se pregunta a git cuándo cambiaron esos archivos por última vez.
 *  Es una fecha real y verificable: el día del último commit que tocó
 *  el contenido de esas páginas. No es por página —varias comparten
 *  fecha— pero no inventa nada y se mueve solo cuando el contenido se
 *  mueve, que es lo que Google espera de un lastmod.
 *
 *  Si git no está disponible (un checkout sin historia, por ejemplo),
 *  devuelve null y la página sigue sin fecha, como antes.
 * ============================================================
 */
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

/** Los archivos de los que sale el texto de las páginas fijas. */
const FUENTES = [
  'scripts/seo-rutas-fijas.mjs',
  'scripts/prerenderizar-paginas.mjs',
  'scripts/lib/contenido-paginas-fijas.mjs',
  'scripts/lib/contenido-grafo-profesional.mjs',
  'scripts/lib/contenido-catalogo.mjs',
  'scripts/lib/contenido-brasil.mjs',
  'src/data/edvanta',
];

const cache = new Map();

/**
 * La fecha (AAAA-MM-DD) del último commit que tocó esos archivos, o null.
 * @param {string[]} fuentes rutas relativas a la raíz del repositorio.
 */
export function fechaDeFuentes(fuentes = FUENTES) {
  const clave = fuentes.join('|');
  if (cache.has(clave)) return cache.get(clave);
  let fecha = null;
  try {
    const salida = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...fuentes], {
      cwd: raiz, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(salida)) fecha = salida;
  } catch {
    fecha = null;
  }
  cache.set(clave, fecha);
  return fecha;
}
