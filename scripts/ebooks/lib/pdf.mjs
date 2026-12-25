/**
 * De HTML a PDF con Chromium (Playwright), en dos pasadas:
 *   1. Imprime y lee con pdf.js a qué página lleva cada enlace del índice.
 *   2. Escribe esos números en el índice y vuelve a imprimir.
 * El índice no cambia de largo entre pasadas: los números van en una
 * columna de ancho fijo. También saca la portada en webp para la tienda.
 */
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);

export async function abrirNavegador() {
  let chromium;
  try {
    ({ chromium } = require('playwright'));
  } catch {
    throw new Error('La fábrica de ebooks necesita playwright: instálalo con «npm i -D playwright» y «npx playwright install chromium».');
  }
  return chromium.launch();
}

/** webp de las clases → jpg para el PDF (Chromium guarda el jpg tal cual; un webp lo inflaría). */
export function preparadorDeImagenes(raiz, cache) {
  const sharp = require('sharp');
  mkdirSync(cache, { recursive: true });
  const listas = new Map();
  const pendientes = [];
  return {
    ruta(src) {
      const origen = path.join(raiz, 'public', src.replace(/^\//, ''));
      if (!existsSync(origen)) throw new Error(`No existe la imagen ${src}`);
      const destino = path.join(cache, `${src.replace(/^\/img\//, '').replace(/[/\\]/g, '__').replace(/\.\w+$/, '')}.jpg`);
      if (!listas.has(destino)) {
        listas.set(destino, true);
        const vieja = existsSync(destino) && statSync(destino).mtimeMs >= statSync(origen).mtimeMs;
        if (!vieja) {
          pendientes.push(sharp(origen).flatten({ background: '#ffffff' }).resize({ width: 1400, withoutEnlargement: true })
            .jpeg({ quality: 84, mozjpeg: true }).toFile(destino));
        }
      }
      return pathToFileURL(destino).href;
    },
    listo: () => Promise.all(pendientes.splice(0)),
  };
}

async function paginasDelIndice(pdf) {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const loading = pdfjs.getDocument({ data: new Uint8Array(pdf), useSystemFonts: false, isEvalSupported: false, verbosity: 0 });
  const doc = await loading.promise;
  const paginas = {};
  // El índice está entre las primeras páginas: se revisan hasta encontrarlo.
  for (let i = 1; i <= Math.min(doc.numPages, 14); i++) {
    const pagina = await doc.getPage(i);
    for (const a of await pagina.getAnnotations()) {
      if (a.subtype !== 'Link' || !a.dest) continue;
      const dest = typeof a.dest === 'string' ? await doc.getDestination(a.dest) : a.dest;
      if (!dest) continue;
      const nombre = typeof a.dest === 'string' ? a.dest : null;
      const indice = typeof dest[0] === 'object' ? await doc.getPageIndex(dest[0]) : dest[0];
      if (nombre) paginas[nombre] = indice + 1;
      paginas[`@${i}:${Math.round(a.rect[1])}`] = indice + 1;
    }
  }
  const total = doc.numPages;
  await doc.cleanup?.();
  await loading.destroy?.();
  return { paginas, total };
}

const OPCIONES = { format: 'A4', printBackground: true, preferCSSPageSize: true, outline: true, tagged: true };

/**
 * Imprime el libro. Devuelve el número de páginas y escribe el PDF y la
 * portada. `html` ya trae las imágenes y fuentes como file://.
 */
export async function imprimir(navegador, { html, archivoHtml, archivoPdf, archivoPortada }) {
  writeFileSync(archivoHtml, html);
  const contexto = await navegador.newContext({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 1 });
  const page = await contexto.newPage();
  try {
    await page.goto(pathToFileURL(archivoHtml).href, { waitUntil: 'load', timeout: 120000 });
    await page.evaluate(() => document.fonts.ready);
    // Pasada 1: dónde quedó cada capítulo.
    const primera = await page.pdf(OPCIONES);
    const { paginas } = await paginasDelIndice(primera);
    const ids = await page.$$eval('.toc-p', (els) => els.map((e) => e.dataset.id));
    const faltan = ids.filter((id) => !paginas[id]);
    if (faltan.length) {
      // Sin destinos con nombre: se ubica cada enlace por su orden en el índice.
      const porOrden = Object.entries(paginas).filter(([k]) => k.startsWith('@')).sort((a, b) => {
        const [pa, ya] = a[0].slice(1).split(':').map(Number);
        const [pb, yb] = b[0].slice(1).split(':').map(Number);
        return pa - pb || yb - ya;
      }).map(([, v]) => v);
      ids.forEach((id, i) => { paginas[id] ??= porOrden[i]; });
    }
    await page.$$eval('.toc-p', (els, pags) => els.forEach((e) => { e.textContent = pags[e.dataset.id] ?? ''; }), paginas);
    // Pasada 2: el índice con sus números.
    const pdf = await page.pdf(OPCIONES);
    writeFileSync(archivoPdf, pdf);
    if (archivoPortada) {
      const sharp = require('sharp');
      const png = await page.locator('.portada').screenshot({ type: 'png' });
      await sharp(png).resize({ width: 640 }).webp({ quality: 82 }).toFile(archivoPortada);
    }
    const { total } = await paginasDelIndice(pdf);
    return { paginas: total, bytes: pdf.length, sinNumero: ids.filter((id) => !paginas[id]) };
  } finally {
    await contexto.close();
  }
}
