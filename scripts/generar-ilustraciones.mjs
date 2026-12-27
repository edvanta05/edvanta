/**
 * Ilustraciones de las salas y el concurso (public/img/ilustraciones.svg).
 *
 * Toma los íconos de Streamline «Ultimate Color» (CC BY 4.0, el crédito está
 * en las salas), los pasa a la paleta de Edvanta y deja un solo archivo.
 *
 *   npm pack @iconify-json/streamline-ultimate-color   (fuera del repositorio)
 *   node scripts/generar-ilustraciones.mjs <ruta de icons.json>
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { ILUSTRACIONES } from '../src/aula/salas/ilustraciones.js';

const PALETA = {
  '#191919': '#152d60', '#6b6b6b': '#55607c', '#b2b2b2': '#aab3c9', '#e3e3e3': '#e2e6f1', '#c1d4d9': '#c9d3e4', '#98b7c0': '#aab3c9',
  '#66e1ff': '#58c4bd', '#c2f3ff': '#c4ece8', '#e4f1f5': '#e4f4f3', '#78eb7b': '#27808a', '#c9f7ca': '#a5dcd5', '#bbf5bd': '#a5dcd5',
  '#ffef5e': '#ffc857', '#fff9bf': '#ffe6ab', '#fff7ae': '#ffe6ab', '#ffbc44': '#f0a63a', '#ffdda1': '#ffd9a0',
  '#ff808c': '#ef6a75', '#ffbfc5': '#fbc5ca', '#c77f67': '#8d7be0', '#e3bfb3': '#d2c8fa', '#d480ff': '#8d7be0', '#eabfff': '#d2c8fa',
};
const { icons } = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const faltan = ILUSTRACIONES.filter((n) => !icons[n]);
if (faltan.length) throw new Error(`No existen: ${faltan.join(', ')}`);
const simbolos = ILUSTRACIONES.map((n) => `<symbol id="${n}" viewBox="0 0 24 24">${icons[n].body.replace(/#[0-9a-f]{3,6}/gi, (c) => PALETA[c.toLowerCase()] || c)}</symbol>`);
writeFileSync(new URL('../public/img/ilustraciones.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg">${simbolos.join('')}</svg>\n`);
console.log(`${simbolos.length} ilustraciones`);
