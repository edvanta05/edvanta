/**
 * ============================================================
 *  poda-por-rendimiento.mjs — Qué URL salen del índice por no rendir
 *
 *  Plan de recuperación del core update, fase 1, paso 6
 *  (seo/plan-recuperacion-core-update.md). Cruza:
 *    - seo/geo-seo/gsc-<fecha>/paginas-con-impresiones.tsv: todas las URL
 *      con alguna impresión en Search Console en 3 meses (Rendimiento →
 *      Páginas, 637 filas al 12-dic-2026: la lista completa);
 *    - los sitemaps en vivo (seo/geo-seo/gsc-<fecha>/sitemap-*.txt);
 *    - el texto principal de cada página en dist/ (palabras dentro de <main>).
 *
 *  Sale del índice (noindex,follow, fuera del sitemap; la URL sigue
 *  respondiendo) lo que cumple las tres condiciones:
 *    1. cero impresiones en 3 meses;
 *    2. contenido delgado (< 400 palabras en <main>) o noticia vieja;
 *    3. de una plantilla en serie: /salud/*, /medicamentos/*, /br/*,
 *       /academia/*, /comunidad/temas/*, noticias internacionales e INVIMA.
 *
 *  No se tocan cursos ni clases (Google los veía rotos hasta el 11-dic por
 *  robots.txt: su cero no mide calidad), ni páginas institucionales, ni lo
 *  publicado después del 1-nov (aún no tiene 6 semanas).
 *
 *  Uso: node scripts/poda-por-rendimiento.mjs --fecha=2026-12-12
 *  Escribe src/data/seo/podaPorRendimiento.js. Una página reescrita a mano
 *  sale de la lista y vuelve al índice con el siguiente build.
 * ============================================================
 */
import fs from 'node:fs';
import path from 'node:path';

const fecha = (process.argv.find((a) => a.startsWith('--fecha=')) || '--fecha=2026-12-12').split('=')[1];
const dir = path.join('seo', 'geo-seo', `gsc-${fecha}`);
const leer = (f) => fs.readFileSync(path.join(dir, f), 'utf8').split('\n').map((l) => l.trim()).filter(Boolean);

const conImpresiones = new Set(leer('paginas-con-impresiones.tsv').map((l) => l.split('\t')[0]));
const enSitemap = fs.readdirSync(dir).filter((f) => /^sitemap-.*\.txt$/.test(f)).flatMap((f) => leer(f));

const palabras = (ruta) => {
  const archivo = [`dist${ruta}.html`, `dist${ruta}/index.html`].find((p) => fs.existsSync(p));
  if (!archivo) return null;
  const main = /<main[\s\S]*?<\/main>/.exec(fs.readFileSync(archivo, 'utf8'))?.[0] || '';
  return main.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
};

const archivosMd = {};
(function recorrer(d) {
  for (const n of fs.readdirSync(d)) {
    const p = path.join(d, n);
    if (fs.statSync(p).isDirectory()) recorrer(p);
    else if (n.endsWith('.md')) archivosMd[n.slice(0, -3)] = p.split(path.sep).join('/');
  }
})(path.join('public', 'articulos'));

const PLANTILLAS = [/^\/salud\/[^/]+$/, /^\/medicamentos\/[^/]+$/, /^\/br\//, /^\/academia\//, /^\/comunidad\/temas\//];
const CARPETAS_NOTICIAS = ['/noticias-internacionales/', '/noticias-invima/'];

const podadas = [];
for (const ruta of [...new Set(enSitemap)].sort()) {
  if (conImpresiones.has(ruta)) continue;
  if (PLANTILLAS.some((re) => re.test(ruta))) {
    const n = palabras(ruta);
    if (n !== null && n < 400) podadas.push(ruta);
    continue;
  }
  const slug = /^\/articulos\/([a-z0-9-]+)$/.exec(ruta)?.[1];
  if (slug && CARPETAS_NOTICIAS.some((c) => (archivosMd[slug] || '').includes(c))) podadas.push(ruta);
}

const salida = `/**
 * URL fuera del índice por rendimiento (generado por
 * scripts/poda-por-rendimiento.mjs con Search Console al ${fecha}).
 * Cero impresiones en 3 meses + contenido delgado de plantilla.
 * Siguen respondiendo y enlazando (noindex,follow); salen del sitemap.
 * Para devolver una al índice: reescríbela a mano y quítala de aquí.
 */
export const RUTAS_PODADAS = new Set(${JSON.stringify(podadas, null, 2)});

export const estaPodada = (ruta) => RUTAS_PODADAS.has(String(ruta || '').replace(/^https:\\/\\/edvanta\\.co/, '').replace(/\\/$/, '') || '/');
`;
fs.mkdirSync(path.join('src', 'data', 'seo'), { recursive: true });
fs.writeFileSync(path.join('src', 'data', 'seo', 'podaPorRendimiento.js'), salida);
const porGrupo = {};
for (const r of podadas) {
  const g = r.startsWith('/articulos/') ? 'noticias' : r.split('/')[1];
  porGrupo[g] = (porGrupo[g] || 0) + 1;
}
console.log(`Poda: ${podadas.length} URL de ${enSitemap.length} en sitemaps`, porGrupo);
