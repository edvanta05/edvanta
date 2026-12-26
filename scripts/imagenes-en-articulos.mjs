/**
 * Coloca en los artículos las imágenes científicas ya licenciadas para las
 * clases (public/img/clases), con pie, crédito y licencia.
 *
 *   node scripts/imagenes-en-articulos.mjs            coloca las que falten
 *   node scripts/imagenes-en-articulos.mjs --validar  solo revisa
 *
 * El plan está en seo/articulos/imagenes-de-articulos.txt. El crédito sale de
 * contenido/experiencias/<paquete>/imagenes.json, nunca se escribe a mano.
 * Volver a correrlo no duplica imágenes.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LICENCIAS, registroDeImagenes } from './lib/registro-de-imagenes.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const validar = process.argv.includes('--validar');
const ARTICULOS = path.join(raiz, 'public/articulos/articulos_edvanta');
const archivos = new Map();
for (const c of readdirSync(ARTICULOS, { withFileTypes: true })) {
  if (!c.isDirectory()) continue;
  for (const f of readdirSync(path.join(ARTICULOS, c.name))) if (f.endsWith('.md')) archivos.set(f.slice(0, -3), path.join(ARTICULOS, c.name, f));
}

const imagenes = await registroDeImagenes();
const plan = readFileSync(path.join(raiz, 'seo/articulos/imagenes-de-articulos.txt'), 'utf8')
  .split('\n').filter((l) => l.trim() && !l.startsWith('#')).map((l) => l.split('|'));
const errores = [];
let puestas = 0; let estaban = 0;

for (const [slug, seccion, nombre, pie] of plan) {
  const src = `/img/clases/${nombre}.webp`;
  const img = imagenes.get(src);
  const archivo = archivos.get(slug);
  if (!archivo) { errores.push(`${slug}: no existe el artículo`); continue; }
  if (!img || !existsSync(path.join(raiz, 'public', src))) { errores.push(`${slug}: falta ${src} o su crédito`); continue; }
  const licencia = LICENCIAS[img.credito.licencia];
  if (!licencia) { errores.push(`${slug}: licencia no admitida ${img.credito.licencia}`); continue; }
  const texto = readFileSync(archivo, 'utf8');
  if (texto.includes(`](${src})`)) { estaban += 1; continue; }

  const salto = texto.includes('\r\n') ? '\r\n' : '\n';
  const lineas = texto.split(/\r?\n/);
  const h = lineas.findIndex((l) => l.startsWith(`## ${seccion}`));
  if (h < 0) { errores.push(`${slug}: no encuentro la sección «${seccion}»`); continue; }
  // Después del primer párrafo; si presenta una lista, después de la lista.
  let i = h + 1;
  const bloque = () => {
    while (i < lineas.length && !lineas[i].trim()) i += 1;
    const inicio = i;
    if (/^#{2,3} /.test(lineas[i] || '')) return '';
    while (i < lineas.length && lineas[i].trim()) i += 1;
    return lineas.slice(inicio, i).join('\n');
  };
  if (/:\**$/.test(bloque().trim())) bloque();
  const cambios = img.credito.cambios ? ` ${img.credito.cambios}` : '';
  const figura = [
    '', `![${img.alt.replace(/[[\]]/g, '')}](${src})`, '',
    `*${pie} Imagen: [${img.credito.fuente}](${img.credito.url}). Licencia [${img.credito.licencia}](${licencia}).${cambios}*`, '',
  ];
  while (i < lineas.length && !lineas[i].trim()) lineas.splice(i, 1);
  lineas.splice(i, 0, ...figura);
  if (!validar) writeFileSync(archivo, lineas.join(salto));
  puestas += 1;
}

console.log(`${plan.length} imágenes en el plan · ${puestas} ${validar ? 'por colocar' : 'colocadas'} · ${estaban} ya estaban`);
if (errores.length) { console.error(errores.join('\n')); process.exit(1); }
