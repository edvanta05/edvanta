/**
 * Optimiza en su sitio las imágenes pesadas de public/img (12-dic-2026).
 *
 *   node scripts/optimizar-imagenes.mjs [--min=100] [--seco]
 *
 * Mismo nombre y mismo formato: ninguna URL cambia. Solo se reemplaza el
 * archivo si queda al menos un 10 % más liviano (el original queda en git).
 *  - PNG: paleta de 256 colores con difuminado; si mide más de 1.200 px de
 *    ancho, se reduce. og-edvanta.png conserva sus 1200×630 (Open Graph).
 *  - WebP: calidad 78 y como máximo 1.440 px de ancho.
 *  - JPG: mozjpeg calidad 78 y como máximo 1.440 px de ancho.
 */
import { createRequire } from 'node:module';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const require = createRequire(path.resolve('api/package.json'));
const sharp = require('sharp');

const minKb = Number(process.argv.find((a) => a.startsWith('--min='))?.split('=')[1] || 100);
const seco = process.argv.includes('--seco');

const archivos = [];
(function recorrer(dir) {
  for (const n of readdirSync(dir)) {
    const p = path.join(dir, n);
    const s = statSync(p);
    if (s.isDirectory()) recorrer(p);
    else if (/\.(png|jpe?g|webp)$/i.test(n) && s.size > minKb * 1024) archivos.push(p);
  }
})(path.join('public', 'img'));

let antes = 0;
let despues = 0;
for (const p of archivos) {
  const original = readFileSync(p);
  const meta = await sharp(original).metadata();
  const ext = path.extname(p).toLowerCase();
  let img = sharp(original, { failOn: 'none' }).rotate();
  let buf;
  if (ext === '.png') {
    if (meta.width > 1200 && !/og-edvanta/.test(p)) img = img.resize({ width: 1200, withoutEnlargement: true });
    buf = await img.png({ palette: true, quality: 85, effort: 10, dither: 1, compressionLevel: 9 }).toBuffer();
  } else if (ext === '.webp') {
    if (meta.width > 1440) img = img.resize({ width: 1440, withoutEnlargement: true });
    buf = await img.webp({ quality: 78, effort: 6 }).toBuffer();
  } else {
    if (meta.width > 1440) img = img.resize({ width: 1440, withoutEnlargement: true });
    buf = await img.jpeg({ quality: 78, mozjpeg: true }).toBuffer();
  }
  const ahorro = 1 - buf.length / original.length;
  const linea = `${Math.round(original.length / 1024)} → ${Math.round(buf.length / 1024)} KB (${Math.round(ahorro * 100)} %) ${p}`;
  if (ahorro >= 0.1) {
    antes += original.length;
    despues += buf.length;
    if (!seco) writeFileSync(p, buf);
    console.log(linea);
  } else {
    console.log(`sin cambio: ${linea}`);
  }
}
console.log(`\n${archivos.length} imágenes revisadas · ${Math.round(antes / 1024)} KB → ${Math.round(despues / 1024)} KB${seco ? ' (simulación)' : ''}`);
