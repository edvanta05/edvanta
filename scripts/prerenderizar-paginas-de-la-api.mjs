/**
 * scripts/prerenderizar-paginas-de-la-api.mjs — fichas, clases, carreras,
 * rutas y competencias como archivos del build (Amplify Gen 3).
 *
 * nginx le pedía estas páginas a la API en cada visita. Amplify Gen 3 no hace
 * proxy, así que sin este paso caen en index.html: título del inicio, sin
 * contenido y canonical a https://edvanta.co/ (auditoría del 21-dic-2026).
 *
 * 1. Lee dist/sitemap-cursos.xml y dist/sitemap-profesional.xml (los copia
 *    generar-sitemaps.mjs desde la API) y guarda cada página en
 *    dist/<ruta>/index.html, con los archivos compilados de este build.
 * 2. Las direcciones antiguas (/api/direcciones: /curso/53, slugs
 *    anteriores…) quedan como páginas de redirección al destino.
 *
 * Nunca rompe el build: si la API no responde, la dirección queda como antes
 * (index.html) y se avisa en el registro. No pisa archivos que ya existan.
 *
 * Uso: node scripts/prerenderizar-paginas-de-la-api.mjs [dist]
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { baseDeApi } from './lib/base-de-api.mjs';
import {
  conArchivosDelBuild, deAPocos, paginaDeRedireccion, problemaDeLaPagina,
  rutaEnLaApi, rutaSegura, rutasDelSitemap,
} from './lib/paginas-de-la-api.mjs';

const SITIO = 'https://edvanta.co';
const dist = path.resolve(process.argv[2] || 'dist');
const api = baseDeApi();
const A_LA_VEZ = 6;

const archivoDe = (ruta) => path.join(dist, ...ruta.split('/').filter(Boolean), 'index.html');
// x.html también cuenta: amplify-urls-limpias lo copia después a x/index.html.
const yaExiste = (ruta) => existsSync(archivoDe(ruta)) || existsSync(path.join(dist, `${ruta.slice(1)}.html`));

async function pedir(url, tipo = 'text') {
  let ultimo;
  for (let intento = 0; intento < 2; intento++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(20000), headers: { 'User-Agent': 'edvanta-prerender' } });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return tipo === 'json' ? await r.json() : await r.text();
    } catch (e) {
      ultimo = e;
    }
  }
  throw ultimo;
}

async function principal() {
  const plantilla = readFileSync(path.join(dist, 'index.html'), 'utf8');

  const rutas = new Set();
  for (const archivo of ['sitemap-cursos.xml', 'sitemap-profesional.xml']) {
    const xml = path.join(dist, archivo);
    if (!existsSync(xml)) {
      console.warn(`Páginas de la API: falta ${archivo} en dist; esas direcciones quedan como antes.`);
      continue;
    }
    for (const ruta of rutasDelSitemap(readFileSync(xml, 'utf8'), SITIO)) {
      if (rutaEnLaApi(ruta)) rutas.add(ruta);
    }
  }

  const fallas = [];
  let guardadas = 0;
  let existentes = 0;
  await deAPocos([...rutas], A_LA_VEZ, async (ruta) => {
    const destino = archivoDe(ruta);
    if (yaExiste(ruta)) { existentes++; return; }
    try {
      const html = await pedir(`${api}${rutaEnLaApi(ruta)}`);
      const problema = problemaDeLaPagina(html, `${SITIO}${ruta}`);
      if (problema) throw new Error(problema);
      const final = conArchivosDelBuild(html, plantilla);
      if (!final) throw new Error('archivos compilados sin equivalente');
      mkdirSync(path.dirname(destino), { recursive: true });
      writeFileSync(destino, final);
      guardadas++;
    } catch (e) {
      fallas.push(`${ruta} (${e.message})`);
    }
  });
  console.log(`Páginas de la API: ${guardadas} guardadas de ${rutas.size}${existentes ? `, ${existentes} ya existían` : ''}${fallas.length ? `, ${fallas.length} quedan como antes` : ''}.`);
  if (fallas.length) console.warn(`  ${fallas.slice(0, 10).join('\n  ')}${fallas.length > 10 ? `\n  … y ${fallas.length - 10} más` : ''}`);

  // Direcciones antiguas → redirección al destino.
  let redirecciones = 0;
  try {
    const { data = [] } = await pedir(`${api}/api/direcciones`, 'json');
    for (const { antigua, nueva } of data) {
      if (!rutaSegura(antigua) || !rutaSegura(nueva) || antigua === nueva) continue;
      // Una dirección del sitemap nunca se vuelve redirección, aunque su
      // página no se haya podido guardar.
      if (rutas.has(antigua) || yaExiste(antigua)) continue;
      const destino = archivoDe(antigua);
      mkdirSync(path.dirname(destino), { recursive: true });
      writeFileSync(destino, paginaDeRedireccion(`${SITIO}${nueva}`));
      redirecciones++;
    }
    console.log(`Direcciones antiguas: ${redirecciones} páginas de redirección.`);
  } catch (e) {
    console.warn(`Direcciones antiguas: la API no respondió (${e.message}); quedan como antes.`);
  }
}

try {
  await principal();
} catch (e) {
  console.warn(`Páginas de la API: no se generaron (${e.message}).`);
}
