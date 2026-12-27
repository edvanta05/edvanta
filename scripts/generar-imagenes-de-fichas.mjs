/**
 * Escribe src/data/medicamentos/imagenesAmpliadas.js: texto alternativo,
 * medidas, crédito y licencia de las imágenes de las fichas ampliadas.
 *
 *   node scripts/generar-imagenes-de-fichas.mjs
 */
import { existsSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FICHAS_AMPLIADAS } from '../src/data/medicamentos/ampliadas.js';
import { LICENCIAS, registroDeImagenes } from './lib/registro-de-imagenes.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const registro = await registroDeImagenes();
const salida = {};
for (const [slug, f] of Object.entries(FICHAS_AMPLIADAS)) {
  if (!f.imagen) continue;
  const src = `/img/clases/${f.imagen[0]}.webp`;
  const im = registro.get(src);
  if (!im || !existsSync(path.join(raiz, 'public', src)) || !LICENCIAS[im.credito.licencia]) throw new Error(`${slug}: ${src} sin archivo, crédito o licencia`);
  salida[slug] = {
    src, alt: im.alt, ancho: im.ancho, alto: im.alto,
    credito: { ...im.credito, urlLicencia: LICENCIAS[im.credito.licencia] },
  };
}
writeFileSync(path.join(raiz, 'src/data/medicamentos/imagenesAmpliadas.js'),
  `// GENERADO por scripts/generar-imagenes-de-fichas.mjs. No editar a mano.\nexport const IMAGENES_AMPLIADAS = ${JSON.stringify(salida, null, 2)};\n`);
console.log(`${Object.keys(salida).length} imágenes de fichas`);
