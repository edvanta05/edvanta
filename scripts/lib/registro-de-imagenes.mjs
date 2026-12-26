/** Imágenes científicas de las clases con su texto alternativo, crédito y licencia. */
import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const PAQUETES = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../contenido/experiencias');

export const LICENCIAS = {
  'CC0 1.0': 'https://creativecommons.org/publicdomain/zero/1.0/deed.es',
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/deed.es',
  'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/deed.es',
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/deed.es',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/deed.es',
};

/** Imagen → texto alternativo y crédito, tal como los declara la clase. */
export async function registroDeImagenes() {
  const mapa = new Map();
  for (const p of readdirSync(PAQUETES)) {
    if (!existsSync(path.join(PAQUETES, p, 'imagenes.json'))) continue;
    const { CLASES = [] } = await import(pathToFileURL(path.join(PAQUETES, p, 'index.mjs')).href);
    const recorrer = (o) => {
      if (!o || typeof o !== 'object') return;
      if (typeof o.src === 'string' && o.src.startsWith('/img/clases/') && o.credito && !mapa.has(o.src)) mapa.set(o.src, o);
      Object.values(o).forEach(recorrer);
    };
    recorrer(CLASES);
  }
  return mapa;
}
