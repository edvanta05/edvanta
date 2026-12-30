/**
 * ============================================================
 *  verificar-cache.mjs — ¿Qué caché le da el sitio a cada cosa?
 *
 *  PageSpeed (23 y 24-dic-2026) medía «duración de la caché 3 segundos»
 *  en el CSS y el JavaScript de /assets. La regla que lo corrige
 *  (customHttp.yml, docs/CACHE-AMPLIFY.md) se aplica en AWS, fuera del
 *  repositorio. Este guion comprueba, sobre el sitio publicado o sobre un
 *  entorno de prueba, que la regla está y que no se pasó de la raya:
 *
 *   · los .js, .mjs y .css de /assets que nombra la página (con hash)
 *     → 200 y «public, max-age=31536000, immutable»;
 *   · el HTML, el respaldo de la SPA en una dirección inventada de
 *     /assets, un 404, las fuentes y las imágenes sin hash → nunca una
 *     caché larga (más de un día);
 *   · las cabeceras de seguridad que ya había siguen ahí.
 *
 *  Uso:
 *    node scripts/verificar-cache.mjs                     (https://edvanta.co)
 *    node scripts/verificar-cache.mjs https://<preview>   (entorno de prueba)
 *
 *  Sale con 1 si algo que no debe guardarse se guarda mucho tiempo, y con
 *  2 si la regla de /assets todavía no está (pendiente). Solo hace GET.
 * ============================================================
 */

const BASE = (process.argv[2] || 'https://edvanta.co').replace(/\/+$/, '');
const UN_DIA = 86400;
const AGENTE = 'edvanta-build/verificar-cache';

/** Los segundos que el navegador puede guardar la respuesta (max-age), o 0. */
export function maxAge(cacheControl) {
  const cc = String(cacheControl || '').toLowerCase();
  if (/no-store|no-cache|private/.test(cc)) return 0;
  const m = /(?:^|[,\s])max-age=(\d+)/.exec(cc);
  return m ? Number(m[1]) : 0;
}

/** ¿Es la cabecera de un archivo con hash, como se acordó? */
export function esInmutable(cacheControl) {
  const cc = String(cacheControl || '').toLowerCase();
  return maxAge(cc) >= 31536000 && cc.includes('immutable') && cc.includes('public');
}

/** Los archivos compilados que nombra una página: /assets/<nombre>-<hash>.(js|mjs|css). */
export function assetsDe(html) {
  return [...new Set([...String(html).matchAll(/\/assets\/[A-Za-z0-9_.-]+-[A-Za-z0-9_-]{8}\.(?:js|mjs|css)\b/g)].map((m) => m[0]))];
}

async function pedir(ruta) {
  const r = await fetch(`${BASE}${ruta}`, { redirect: 'manual', headers: { 'User-Agent': AGENTE }, signal: AbortSignal.timeout(20000) });
  const cuerpo = await r.text();
  return { estado: r.status, cc: r.headers.get('cache-control') || '', tipo: r.headers.get('content-type') || '', cabeceras: r.headers, cuerpo };
}

async function main() {
  const filas = [];
  let falla = false;
  let pendiente = false;
  const anotar = (estado, que, ruta, r, nota = '') => {
    filas.push([estado, que, ruta, r ? `${r.estado} ${r.cc || '(sin cache-control)'}` : '', nota]);
    if (estado === 'FALLA') falla = true;
    if (estado === 'PENDIENTE') pendiente = true;
  };

  // El HTML: nunca una caché larga. Y de él salen los archivos con hash.
  const paginas = ['/', '/curso-de-buenas-practicas-de-manufactura-bpm', '/articulos/como-consultar-registro-sanitario-invima'];
  const assets = new Set();
  let seguridad = null;
  for (const ruta of paginas) {
    const r = await pedir(ruta);
    seguridad ||= r.cabeceras;
    for (const a of assetsDe(r.cuerpo)) assets.add(a);
    anotar(r.estado === 200 && maxAge(r.cc) <= UN_DIA ? 'OK' : 'FALLA', 'HTML', ruta, r);
  }

  // Los archivos con hash: un año, «immutable».
  const lista = [...assets].sort((a, b) => Number(/\/index-/.test(b)) - Number(/\/index-/.test(a))).slice(0, 8);
  if (!lista.length) anotar('FALLA', 'assets', '(ninguno)', null, 'la página no nombra archivos de /assets');
  for (const ruta of lista) {
    const r = await pedir(ruta);
    if (r.estado !== 200) anotar('FALLA', 'asset con hash', ruta, r, 'no responde 200');
    else anotar(esInmutable(r.cc) ? 'OK' : 'PENDIENTE', 'asset con hash', ruta, r, esInmutable(r.cc) ? '' : 'falta la regla de un año');
  }

  // Lo que no debe guardarse mucho: el respaldo de la SPA, un 404 y lo que no lleva hash.
  const prohibidas = [
    ['respaldo SPA en /assets', '/assets/no-existe-verificar-cache'],
    ['respaldo SPA en /assets', '/assets/sub/no-existe'],
    ['404 con extensión', '/assets/no-existe-verificar-cache-00000000.js'],
    ['ruta inexistente', '/no-existe-verificar-cache'],
    ['fuente sin hash', '/fuentes/inter-es.woff2'],
    ['imagen sin hash', '/img/logo-edvanta.svg'],
  ];
  for (const [que, ruta] of prohibidas) {
    const r = await pedir(ruta);
    const larga = maxAge(r.cc) > UN_DIA || /immutable/i.test(r.cc);
    anotar(larga ? 'FALLA' : 'OK', que, ruta, r, larga ? 'no debe guardarse tanto' : '');
  }

  // Las cabeceras de seguridad que había el 24-dic-2026.
  for (const c of ['x-content-type-options', 'strict-transport-security']) {
    const v = seguridad?.get(c);
    anotar(v ? 'OK' : 'FALLA', 'seguridad', c, null, v || 'falta');
  }

  const ancho = [9, 24, 52];
  for (const [estado, que, ruta, resp, nota] of filas) {
    console.log(`${estado.padEnd(ancho[0])} ${que.padEnd(ancho[1])} ${ruta.padEnd(ancho[2])} ${resp}${nota ? `  · ${nota}` : ''}`);
  }
  console.log(`\n${BASE}: ${falla ? 'hay respuestas con una caché que no les toca' : pendiente ? 'sin problemas de más, pero la regla de /assets aún no está aplicada' : 'todo según la política'}.`);
  process.exitCode = falla ? 1 : pendiente ? 2 : 0;
}

const directo = process.argv[1] && process.argv[1].endsWith('verificar-cache.mjs');
if (directo) await main();
