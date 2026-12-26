/**
 * Páginas de muestra de cada ebook para su página de venta: el índice y
 * dos páginas interiores (de preferencia con una figura o una imagen).
 *
 *   node scripts/ebooks/muestras.mjs [--ebook slug]
 *
 * Lee los PDF digitales de salida/ebooks/pdf/ (npm run ebooks) y escribe
 *   public/img/ebooks/muestras/<ebook>-<n>.webp   (560 px de ancho)
 *   src/data/ebooks/muestras.js                   (qué páginas son)
 * Necesita pdftotext y pdftoppm (poppler-utils).
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const DESTINO = path.join(RAIZ, 'public', 'img', 'ebooks', 'muestras');
const MODULO = path.join(RAIZ, 'src', 'data', 'ebooks', 'muestras.js');
const i = process.argv.indexOf('--ebook');
const SOLO = i > 0 ? process.argv[i + 1] : null;

const { EBOOKS } = await import(pathToFileURL(path.join(RAIZ, 'src/data/ebooks/catalogo.js')).href);
// Los PDF propios traen sus páginas de muestra elegidas en el plan.
const { EBOOKS_PROPIOS } = await import(pathToFileURL(path.join(RAIZ, 'contenido/ebooks/plan.mjs')).href);
const FIJAS = Object.fromEntries(EBOOKS_PROPIOS.map((p) => [p.slug, p.muestras]));
const previo = existsSync(MODULO) ? JSON.parse(readFileSync(MODULO, 'utf8').match(/export const MUESTRAS = (\{[\s\S]*\});/)?.[1] || '{}') : {};
const muestras = { ...previo };
mkdirSync(DESTINO, { recursive: true });
const tmp = mkdtempSync(path.join(os.tmpdir(), 'muestras-'));

/**
 * Elige el índice y dos páginas interiores que luzcan: una con figura o
 * imagen de revista y otra con la apertura de un capítulo (o con figura).
 * Nunca una página de referencias. Devuelve números de página (1 = cubierta).
 */
function elegir(paginas) {
  const n = paginas.length;
  const indice = paginas.findIndex((t) => /^\s*Índice\s*$/m.test(t)) + 1 || 5;
  const largo = (t) => t.replace(/\s+/g, ' ').length;
  const deReferencias = (t) => (t.match(/https?:\/\//g) || []).length > 3 || /^\s*REFERENCIAS/m.test(t);
  const conFigura = (t) => /^\s*(imagen|figura)\s+\d+(\.\d+)?\b/im.test(t) && largo(t) > 700;
  const apertura = (t) => /Al terminar podrás|Al resolverlo podrás|^\s*En resumen\s*$/m.test(t) && largo(t) > 700;
  const buscar = (desde, prueba, menos = []) => {
    for (let p = Math.max(indice + 2, desde); p < n - 3; p++) {
      const t = paginas[p - 1];
      if (!menos.includes(p) && !deReferencias(t) && prueba(t)) return p;
    }
    return null;
  };
  const texto = (t) => largo(t) > 1400;
  const a = buscar(Math.floor(n * 0.2), conFigura) || buscar(Math.floor(n * 0.2), texto) || indice + 3;
  const b = buscar(Math.floor(n * 0.45), apertura, [a]) || buscar(Math.floor(n * 0.45), conFigura, [a])
    || buscar(Math.floor(n * 0.45), texto, [a]) || Math.min(a + 6, n - 3);
  return [indice, a, b];
}

let hechos = 0;
for (const e of EBOOKS.filter((x) => !SOLO || x.slug === SOLO)) {
  const pdf = path.join(RAIZ, 'salida', 'ebooks', 'pdf', e.coleccion, `${e.slug}.pdf`);
  if (!existsSync(pdf)) { console.warn(`✗ ${e.slug}: falta el PDF`); continue; }
  const texto = execFileSync('pdftotext', ['-layout', pdf, '-'], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const paginas = texto.split('\f');
  if (paginas.at(-1).trim() === '') paginas.pop();
  const elegidas = FIJAS[e.slug] || elegir(paginas);
  for (const [k, p] of elegidas.entries()) {
    const base = path.join(tmp, `${e.slug}-${k}`);
    execFileSync('pdftoppm', ['-r', '90', '-f', String(p), '-l', String(p), '-png', '-singlefile', pdf, base]);
    await sharp(`${base}.png`).resize({ width: 560 }).webp({ quality: 70 }).toFile(path.join(DESTINO, `${e.slug}-${k + 1}.webp`));
  }
  muestras[e.slug] = elegidas;
  hechos++;
}
rmSync(tmp, { recursive: true, force: true });
const ordenadas = Object.fromEntries(Object.keys(muestras).sort().map((k) => [k, muestras[k]]));
writeFileSync(MODULO, `/**
 * Páginas de muestra de cada ebook (número de página en el PDF digital,
 * donde la 1 es la cubierta): índice y dos páginas interiores; las de los
 * PDF propios, las que fija contenido/ebooks/plan.mjs.
 * ARCHIVO GENERADO por scripts/ebooks/muestras.mjs. Las imágenes están en
 * public/img/ebooks/muestras/<ebook>-<1|2|3>.webp.
 */
export const MUESTRAS = ${JSON.stringify(ordenadas)};
`);
console.log(`${hechos} ebooks con páginas de muestra → ${path.relative(RAIZ, DESTINO)}`);
