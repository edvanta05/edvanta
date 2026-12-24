/**
 * ============================================================
 *  fuentes-subconjunto.mjs — Inter y Manrope, solo con lo que el sitio usa
 *
 *  Core Web Vitals (23-dic-2026): en el inicio, los 48 KB de Inter le
 *  disputaban la red a la imagen de portada, que es el elemento que
 *  Google cronometra. Las versiones completas traen alfabetos que el
 *  sitio no escribe nunca.
 *
 *  Este guion lee todo el HTML compilado, reúne los caracteres que
 *  aparecen de verdad, les suma un margen fijo (el latín completo y la
 *  puntuación tipográfica, para el texto que todavía no existe) y
 *  recorta las dos fuentes a esa lista.
 *
 *  No corre en el build: las fuentes recortadas van al repositorio.
 *  Se vuelve a correr cuando el sitio empiece a usar un signo nuevo;
 *  src/__tests__/fuentes.test.js avisa cuando eso pasa.
 *
 *  Uso: node scripts/fuentes-subconjunto.mjs
 *  Necesita Python con fonttools y brotli (pip install fonttools brotli).
 * ============================================================
 */

import { execFileSync } from 'node:child_process';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const RAIZ = new URL('..', import.meta.url).pathname;
const DIST = join(RAIZ, 'dist');
const FUENTES = join(RAIZ, 'public', 'fuentes');

/**
 * El margen fijo: lo que el sitio podría escribir mañana sin avisar.
 * Latín básico y extendido-A (español, portugués y catalán completos),
 * puntuación tipográfica, flechas, subíndices y signos matemáticos.
 */
export const MARGEN = [
  [0x20, 0x7e], [0xa0, 0xff], [0x100, 0x17f], [0x192, 0x192], [0x2c6, 0x2dd],
  [0x2000, 0x206f], [0x2070, 0x209f], [0x20a0, 0x20bf], [0x2122, 0x2122],
  [0x2190, 0x2199], [0x2212, 0x2215], [0x2248, 0x2248], [0x2260, 0x2265],
  [0x25a0, 0x25cf], [0x2713, 0x2714], [0xfeff, 0xfeff], [0xfffd, 0xfffd],
];

/** Los caracteres del margen, como conjunto de puntos de código. */
export function puntosDelMargen() {
  const salida = new Set();
  for (const [a, b] of MARGEN) for (let c = a; c <= b; c++) salida.add(c);
  return salida;
}

/** Todos los .html de una carpeta. */
async function htmls(dir) {
  const salida = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const ruta = join(dir, e.name);
    if (e.isDirectory()) salida.push(...(await htmls(ruta)));
    else if (e.name.endsWith('.html')) salida.push(ruta);
  }
  return salida;
}

async function principal() {
  if (!existsSync(DIST)) throw new Error('falta dist: corre antes «npm run build»');
  const puntos = puntosDelMargen();
  let paginas = 0;
  for (const archivo of await htmls(DIST)) {
    const texto = (await readFile(archivo, 'utf8')).replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ');
    for (const c of texto) puntos.add(c.codePointAt(0));
    paginas++;
  }
  // Los sustitutos sueltos y los caracteres de control no son letras.
  for (const c of [...puntos]) if (c < 0x20 || (c >= 0xd800 && c <= 0xdfff)) puntos.delete(c);

  const lista = [...puntos].sort((a, b) => a - b).map((c) => `U+${c.toString(16).toUpperCase()}`).join(',');
  await writeFile(join(FUENTES, 'caracteres.txt'), `${lista}\n`);

  for (const familia of ['inter', 'manrope']) {
    const entrada = join(FUENTES, `${familia}-latin.woff2`);
    const salida = join(FUENTES, `${familia}-es.woff2`);
    execFileSync('python3', [
      '-m', 'fontTools.subset', entrada,
      `--unicodes-file=${join(FUENTES, 'caracteres.txt')}`,
      '--layout-features=kern,liga,calt,ccmp,locl,mark,mkmk,rlig',
      '--flavor=woff2', `--output-file=${salida}`, '--no-hinting', '--desubroutinize',
    ], { stdio: ['ignore', 'ignore', 'inherit'] });
    const antes = statSync(entrada).size;
    const despues = statSync(salida).size;
    console.log(`  ${familia.padEnd(8)} ${(antes / 1024).toFixed(1)} KB → ${(despues / 1024).toFixed(1)} KB`);
  }
  console.log(`${puntos.size} caracteres, leídos en ${paginas} páginas`);
}

if (import.meta.url === `file://${process.argv[1]}`) await principal();
