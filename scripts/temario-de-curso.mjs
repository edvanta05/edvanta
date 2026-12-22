/**
 * Escribe docs/temarios/<archivo>.md con los títulos exactos de un curso y
 * crea un paquete vacío por unidad en contenido/experiencias.
 *
 *   node scripts/temario-de-curso.mjs <slug-curso> <una-clase> <archivo> <paquete> <primera-migración>
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const [slug, clase, archivo, paquete, primera] = process.argv.slice(2);
if (!primera) { console.error('Uso: node scripts/temario-de-curso.mjs <slug-curso> <una-clase> <archivo> <paquete> <primera-migración>'); process.exit(1); }
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const { data } = await (await fetch(`https://api.edvanta.co/api/clase-publica/${slug}/${clase}`)).json();
const curso = data.curso.titulo;
const unidades = [...new Set(data.indice.map((c) => c.unidad))];

let md = `# Temario: ${curso}\n\nTítulos exactos de la plataforma. La versión anterior de cada clase se lee en\n\`https://api.edvanta.co/api/clase-publica<ruta>\`.\n`;
let n = 0;
for (const unidad of unidades) {
  md += `\n## ${unidad}\n\n`;
  for (const c of data.indice.filter((x) => x.unidad === unidad)) md += `${n += 1}. ${c.titulo} — \`${c.ruta.replace('/clase/', '/')}\`\n`;
}
writeFileSync(path.join(raiz, 'docs', 'temarios', `${archivo}.md`), md);

unidades.forEach((unidad, i) => {
  const dir = path.join(raiz, 'contenido', 'experiencias', `${paquete}-${i + 1}`);
  if (existsSync(dir)) return;
  mkdirSync(dir);
  writeFileSync(path.join(dir, 'index.mjs'), `/**
 * ${curso}, ${unidad}: clases en el formato de
 * diciembre de 2026 (docs/PLANTILLA-CLASE.md).
 */
export const CURSO = '${curso}';
export const MIGRACION = '${Number(primera) + i}_clases_texto_${archivo.replaceAll('-', '_')}_${i + 1}.sql';
export const CLASES = [];
`);
});
console.log(`${curso}: ${data.indice.length} clases, ${unidades.length} unidades.`);
