/**
 * De HTML a PDF con Chromium (Playwright).
 *
 * Digital, dos pasadas:
 *   1. Imprime y lee con pdf.js a qué página lleva cada enlace.
 *   2. Escribe los números en el índice y vuelve a imprimir.
 * Imprenta, lo mismo y además, entre las dos pasadas, inserta páginas en
 * blanco para que cada capítulo, unidad y anexo abra en página impar, y
 * completa el total a un múltiplo de 4 (antes del colofón). Chromium no
 * hace «break-before: right», por eso se calcula aquí.
 *
 * El índice no cambia de largo entre pasadas: los números van en una
 * columna de ancho fijo. Después de imprimir se comprueba que el índice
 * diga la verdad y que cada apertura haya caído en página impar.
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

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

/** webp de las clases → jpg para el PDF (Chromium guarda el jpg tal cual; un webp lo inflaría). */
export function preparadorDeImagenes(raiz, cache) {
  const sharp = require('sharp');
  mkdirSync(cache, { recursive: true });
  const listas = new Map();
  const pendientes = [];
  const origenDe = (src) => {
    const origen = path.join(raiz, 'public', src.replace(/^\//, ''));
    if (!existsSync(origen)) throw new Error(`No existe la imagen ${src}`);
    return origen;
  };
  const nombre = (src, sufijo = '') => path.join(cache, `${src.replace(/^\/img\//, '').replace(/[/\\]/g, '__').replace(/\.\w+$/, '')}${sufijo}.jpg`);
  const vigente = (destino, origen) => existsSync(destino) && statSync(destino).mtimeMs >= statSync(origen).mtimeMs;
  return {
    ruta(src) {
      const origen = origenDe(src);
      const destino = nombre(src);
      if (!listas.has(destino)) {
        listas.set(destino, true);
        if (!vigente(destino, origen)) {
          pendientes.push(sharp(origen).flatten({ background: '#ffffff' }).resize({ width: 1400, withoutEnlargement: true })
            .jpeg({ quality: 84, mozjpeg: true }).toFile(destino));
        }
      }
      return pathToFileURL(destino).href;
    },
    /** La imagen de cubierta en duotono: las sombras en el color hondo de la marca, las luces en su color claro. */
    duotono(src, oscuro, claro) {
      const origen = origenDe(src);
      const destino = nombre(src, `__duo2-${oscuro.slice(1)}-${claro.slice(1)}`);
      if (!listas.has(destino)) {
        listas.set(destino, true);
        if (!vigente(destino, origen)) {
          pendientes.push((async () => {
            const { data, info } = await sharp(origen).flatten({ background: '#ffffff' }).resize({ width: 1800, withoutEnlargement: true })
              .toColourspace('b-w').normalise().raw().toBuffer({ resolveWithObject: true });
            const [a, b] = [hex(oscuro), hex(claro)];
            const n = info.width * info.height;
            // Figuras sobre fondo blanco (PET, radiografías impresas, láminas): se invierten para
            // que el fondo quede oscuro y la imagen se funda con la cubierta.
            let suma = 0;
            for (let i = 0; i < n; i++) suma += data[i * info.channels];
            const invertir = suma / n > 140;
            const out = Buffer.alloc(n * 3);
            for (let i = 0; i < n; i++) {
              const v = data[i * info.channels] / 255;
              const t = Math.pow(invertir ? 1 - v : v, 1.15);
              for (let k = 0; k < 3; k++) out[i * 3 + k] = Math.round(a[k] + (b[k] - a[k]) * t);
            }
            await sharp(out, { raw: { width: info.width, height: info.height, channels: 3 } }).jpeg({ quality: 86, mozjpeg: true }).toFile(destino);
          })());
        }
      }
      return pathToFileURL(destino).href;
    },
    listo: () => Promise.all(pendientes.splice(0)),
  };
}

/** Página a la que lleva cada enlace con destino con nombre (#id), en las primeras páginas. */
async function destinos(pdf, hasta = 16) {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const loading = pdfjs.getDocument({ data: new Uint8Array(pdf), useSystemFonts: false, isEvalSupported: false, verbosity: 0 });
  const doc = await loading.promise;
  const paginas = {};
  const enIndice = [];
  for (let i = 1; i <= Math.min(doc.numPages, hasta); i++) {
    const pagina = await doc.getPage(i);
    for (const a of await pagina.getAnnotations()) {
      if (a.subtype !== 'Link' || typeof a.dest !== 'string') continue;
      const dest = await doc.getDestination(a.dest);
      if (!dest) continue;
      const n = (typeof dest[0] === 'object' ? await doc.getPageIndex(dest[0]) : dest[0]) + 1;
      paginas[a.dest] = n;
      enIndice.push({ id: a.dest, n, pagina: i });
    }
  }
  const total = doc.numPages;
  await doc.cleanup?.();
  await loading.destroy?.();
  return { paginas, enIndice, total };
}

const OPCIONES = { printBackground: true, preferCSSPageSize: true, outline: true, tagged: true };

/**
 * Imprime el libro. `rectos`: ids que deben abrir en página impar (solo
 * imprenta). Devuelve páginas, bytes y los problemas encontrados.
 */
export async function imprimir(navegador, { html, rectos = [], multiploDe = 0, archivoHtml, archivoPdf, archivoPortada }) {
  writeFileSync(archivoHtml, html);
  const contexto = await navegador.newContext({ viewport: { width: 760, height: 1000 }, deviceScaleFactor: 2 });
  const page = await contexto.newPage();
  try {
    await page.goto(pathToFileURL(archivoHtml).href, { waitUntil: 'load', timeout: 120000 });
    await page.evaluate(() => document.fonts.ready);
    if (archivoPortada) {
      const sharp = require('sharp');
      const png = await page.locator('.cub-frente').first().screenshot({ type: 'png' });
      await sharp(png).resize({ width: 640 }).webp({ quality: 84 }).toFile(archivoPortada);
    }
    // Pasada 1: dónde quedó cada cosa.
    const { paginas, total: total1 } = await destinos(await page.pdf(OPCIONES));
    let blancas = 0;
    if (rectos.length) {
      const insertar = [];
      for (const id of rectos) {
        if (!paginas[id]) continue;
        if ((paginas[id] + blancas) % 2 === 0) { insertar.push(id); blancas++; }
      }
      const finales = (total1 + blancas) % (multiploDe || 1);
      const relleno = multiploDe && finales ? multiploDe - finales : 0;
      await page.evaluate(({ insertar, relleno }) => {
        const blanca = () => Object.assign(document.createElement('div'), { className: 'blanca' });
        for (const id of insertar) { const el = document.getElementById(id); el.parentNode.insertBefore(blanca(), el); }
        const colofon = document.getElementById('colofon');
        for (let i = 0; i < relleno; i++) colofon.parentNode.insertBefore(blanca(), colofon);
      }, { insertar, relleno });
      blancas += relleno;
      // Las nuevas páginas: cada id se corre lo que suman las blancas antes de él.
      const desplazamiento = {};
      let s = 0;
      const orden = await page.$$eval('[id]', (els) => els.map((e) => e.id));
      const antes = new Set(insertar);
      for (const id of orden) { if (antes.has(id)) s++; desplazamiento[id] = s; }
      for (const id of Object.keys(paginas)) paginas[id] += desplazamiento[id] ?? 0;
      if (paginas.colofon) paginas.colofon += relleno;
    }
    const ids = await page.$$eval('.toc-p', (els) => els.map((e) => e.dataset.id));
    await page.$$eval('.toc-p', (els, pags) => els.forEach((e) => { e.textContent = pags[e.dataset.id] ?? ''; }), paginas);
    await page.evaluate(() => document.querySelector('.sondas')?.remove());
    // Pasada 2: el libro definitivo.
    const pdf = await page.pdf(OPCIONES);
    writeFileSync(archivoPdf, pdf);
    // Comprobación: el índice lleva a donde dice y las aperturas caen en impar.
    const final = await destinos(pdf);
    const problemas = [];
    for (const id of ids) if (final.paginas[id] !== paginas[id]) problemas.push(`índice: ${id} dice ${paginas[id]} y está en ${final.paginas[id]}`);
    for (const id of rectos) if (final.paginas[id] && final.paginas[id] % 2 === 0) problemas.push(`${id} abre en página par (${final.paginas[id]})`);
    if (multiploDe && final.total % multiploDe) problemas.push(`total de ${final.total} páginas, no múltiplo de ${multiploDe}`);
    return { paginas: final.total, bytes: pdf.length, blancas, problemas, sinNumero: ids.filter((id) => !paginas[id]) };
  } finally {
    await contexto.close();
  }
}

/** Imprime una página suelta (la cubierta de imprenta). */
export async function imprimirPagina(navegador, { html, archivoHtml, archivoPdf, archivoPng }) {
  writeFileSync(archivoHtml, html);
  const contexto = await navegador.newContext({ viewport: { width: 1400, height: 1000 }, deviceScaleFactor: 1 });
  const page = await contexto.newPage();
  try {
    await page.goto(pathToFileURL(archivoHtml).href, { waitUntil: 'load', timeout: 60000 });
    await page.evaluate(() => document.fonts.ready);
    const pdf = await page.pdf(OPCIONES);
    writeFileSync(archivoPdf, pdf);
    if (archivoPng) await page.locator('.pliego').screenshot({ path: archivoPng, type: 'png' });
    return { bytes: pdf.length };
  } finally {
    await contexto.close();
  }
}
