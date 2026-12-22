#!/usr/bin/env node
/**
 * variantes-de-imagenes.mjs — Copias de 480, 640 y 960 px para srcset
 *
 * Recorre las carpetas de src/data/imagenesResponsivas.js y, para cada
 * <nombre>.webp original, escribe <nombre>-480.webp, -640.webp y -960.webp
 * en la misma carpeta, con la misma proporción. No toca los originales ni
 * rehace una copia que ya existe y es más nueva que su original.
 *
 * Uso:
 *   node scripts/variantes-de-imagenes.mjs           genera lo que falte
 *   node scripts/variantes-de-imagenes.mjs --todas   las rehace todas
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { ANCHOS_RESPONSIVOS, CARPETAS_RESPONSIVAS, copiaDe } from '../src/data/imagenesResponsivas.js';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const todas = process.argv.includes('--todas');
const COPIA = /-\d{3,4}\.webp$/;

let hechas = 0;
let antes = 0;
let despues = 0;
for (const { carpeta } of CARPETAS_RESPONSIVAS) {
  const dir = path.join(raiz, 'public', carpeta);
  const originales = fs.readdirSync(dir).filter((f) => f.endsWith('.webp') && !COPIA.test(f));
  for (const f of originales) {
    const origen = path.join(dir, f);
    const meta = await sharp(origen).metadata();
    for (const ancho of ANCHOS_RESPONSIVOS) {
      const destino = path.join(raiz, 'public', copiaDe(`${carpeta}${f}`, ancho));
      const vigente = fs.existsSync(destino) && fs.statSync(destino).mtimeMs >= fs.statSync(origen).mtimeMs;
      if (vigente && !todas) continue;
      // Calidad 78 con el esfuerzo máximo: a 640 px no se distingue del original.
      await sharp(origen)
        .resize({ width: Math.min(ancho, meta.width), withoutEnlargement: true })
        .webp({ quality: 78, effort: 6, smartSubsample: true })
        .toFile(destino);
      hechas += 1;
      antes += fs.statSync(origen).size;
      despues += fs.statSync(destino).size;
    }
  }
}
console.log(`Variantes: ${hechas} escritas${hechas ? ` (originales ${Math.round(antes / 1024)} KiB por copia → ${Math.round(despues / 1024)} KiB en total)` : ''}`);
