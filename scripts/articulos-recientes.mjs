#!/usr/bin/env node
/**
 * Escribe dist/datos/articulos-recientes.json: las 12 tarjetas de la fila
 * «Artículos» del inicio de profesionales y del de pacientes (21-dic-2026).
 * Así el inicio no descarga el índice completo de artículos (1,6 MB de JS)
 * para mostrar 12 tarjetas. La regla de selección es la misma de la página
 * (src/lib/articulosRecientes.js).
 *
 * Uso: node scripts/articulos-recientes.mjs [dist]
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.resolve(raiz, process.argv[2] || 'dist');
const importar = (rel) => import(pathToFileURL(path.join(raiz, rel)).href);

const { articulos } = await importar('src/data/articulos.js');
(await importar('scripts/lib/contenido-studio.mjs')).mezclarArticulos(articulos); // Lo publicado en Edvanta Studio.
const { recientesPorPublico, RUTA_RECIENTES } = await importar('src/lib/articulosRecientes.js');

const datos = recientesPorPublico(articulos);
const destino = path.join(dist, RUTA_RECIENTES);
mkdirSync(path.dirname(destino), { recursive: true });
writeFileSync(destino, `${JSON.stringify(datos)}\n`);
console.log(`Artículos recientes: ${Object.entries(datos).map(([p, l]) => `${p} ${l.length}`).join(' · ')} → ${path.relative(raiz, destino)}`);
