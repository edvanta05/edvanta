/**
 * ============================================================
 *  referencias-del-vademecum.mjs — La lista de referencias de los
 *  artículos del vademécum
 *
 *  Los artículos de public/articulos/articulos_edvanta/vademecum/ citan
 *  con los números de su monografía ([1], [2]…), pero salieron sin la
 *  lista. Este script toma las fuentes de la monografía enlazada, numera
 *  las citas por orden de aparición (Vancouver) y escribe
 *  «## Referencias» solo con las fuentes que el artículo cita.
 *
 *    node scripts/referencias-del-vademecum.mjs            comprueba
 *    node scripts/referencias-del-vademecum.mjs --escribir agrega las que falten
 *
 *  Un artículo que ya tiene su lista no se toca. Hay que correrlo después
 *  de generar artículos nuevos y ANTES de cambiar las referencias de su
 *  monografía: usa los números con que se escribió el artículo.
 * ============================================================
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MONOGRAFIAS_COMO_SE_ESCRIBIERON } from '../src/data/vademecum/index.js';
import { ordenDeCitas, renumerar } from '../src/lib/vademecum/citasEnOrden.js';

const CARPETA = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public/articulos/articulos_edvanta/vademecum');
const escribir = process.argv.includes('--escribir');
const porSlug = new Map(MONOGRAFIAS_COMO_SE_ESCRIBIERON.map((m) => [m.slug, m]));

/** La referencia con sus enlaces en Markdown (DOI, PMID o dirección). */
export function enMarkdown({ texto, url }) {
  let t = texto.trim()
    .replace(/doi:\s*(10\.\S+?)\.?(?=\s|$)/i, (_, d) => `doi: [${d}](https://doi.org/${encodeURI(d).replace(/\(/g, '%28').replace(/\)/g, '%29')}).`)
    .replace(/(Disponible en: )(https?:\/\/\S+?)\.?$/, (_, a, u) => `${a}[${u}](${u})`);
  const pmid = url?.match(/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)/)?.[1];
  if (pmid && !t.includes(pmid)) t = `${t.replace(/\.?$/, '.')} PMID: [${pmid}](${url}).`;
  else if (url && !t.includes('](')) t = `${t.replace(/\.?$/, '.')} Disponible en: [${url}](${url})`;
  return t;
}

let hechos = 0; const problemas = [];
for (const archivo of readdirSync(CARPETA).filter((f) => f.endsWith('.md')).sort()) {
  const ruta = path.join(CARPETA, archivo);
  const md = readFileSync(ruta, 'utf8');
  if (/^##\s+Referencias/m.test(md)) continue;
  const m = porSlug.get(md.match(/\]\(\/vademecum\/([\w-]+)\)/)?.[1]);
  if (!m) { problemas.push(`${archivo}: no enlaza su monografía`); continue; }
  const nuevo = ordenDeCitas(md, m.referencias.length);
  if (!nuevo.size) { problemas.push(`${archivo}: no cita ninguna fuente`); continue; }
  const lista = [...nuevo].map(([antes, n]) => `${n}. ${enMarkdown(m.referencias[antes - 1])}`);
  if (escribir) writeFileSync(ruta, `${renumerar(md, nuevo).trimEnd()}\n\n## Referencias\n\n${lista.join('\n')}\n`);
  hechos += 1;
}
console.log(`${escribir ? 'Con referencias nuevas' : 'Sin lista de referencias'}: ${hechos}. Problemas: ${problemas.length}.`);
problemas.forEach((p) => console.log(`  ${p}`));
if (!escribir && (hechos || problemas.length)) process.exitCode = 1;
