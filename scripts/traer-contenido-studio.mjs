/**
 * scripts/traer-contenido-studio.mjs — lo publicado en Edvanta Studio, para el build
 *
 * Lee /api/contenido y guarda todo en un archivo temporal que usan después
 * prerenderizar-articulos, prerenderizar-paginas y publicar-studio
 * (scripts/lib/contenido-studio.mjs). Así Google recibe en el HTML lo mismo
 * que ve la persona.
 *
 * Si la API no responde o algo llega incompleto, no guarda nada, avisa y
 * sale con 0: el sitio se compila con el contenido del código, como siempre.
 *
 * Uso: VITE_API_URL=https://… node scripts/traer-contenido-studio.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { baseDeApi } from './lib/base-de-api.mjs';
import { ARCHIVO, GUARDADO_VACIO } from './lib/contenido-studio.mjs';

const A_LA_VEZ = 8;
const api = baseDeApi();

async function leer(ruta) {
  for (let intento = 1; ; intento += 1) {
    try {
      const r = await fetch(`${api}${ruta}`, { headers: { Accept: 'application/json', 'User-Agent': 'EdvantaStudio/1.0' }, signal: AbortSignal.timeout(20_000) });
      if (!r.ok) throw new Error(`respondió ${r.status}`);
      return await r.json();
    } catch (e) {
      if (intento === 3) throw new Error(`${ruta}: ${e.message}`);
      await new Promise((f) => { setTimeout(f, 500 * intento); });
    }
  }
}

let datos = GUARDADO_VACIO;
try {
  const { contenidos } = await leer('/api/contenido');
  if (!Array.isArray(contenidos)) throw new Error('la respuesta no trae contenidos');
  const { redirecciones = [] } = await leer('/api/contenido/redirecciones');
  const cola = [...contenidos];
  const items = [];
  await Promise.all(Array.from({ length: A_LA_VEZ }, async () => {
    for (let c = cola.shift(); c; c = cola.shift()) {
      const { contenido } = await leer(`/api/contenido/${[c.tipo, ...c.slug.split('/')].map(encodeURIComponent).join('/')}`);
      if (contenido) items.push(contenido);
    }
  }));
  datos = { api, items: items.sort((a, b) => a.ruta.localeCompare(b.ruta)), redirecciones };
  console.log(`Edvanta Studio: ${items.length} contenidos publicados y ${redirecciones.length} direcciones movidas (${api}).`);
} catch (e) {
  console.warn(`Edvanta Studio: sin lo publicado (${e.message}). El sitio se compila con el contenido del código.`);
}
fs.mkdirSync(path.dirname(ARCHIVO), { recursive: true });
fs.writeFileSync(ARCHIVO, JSON.stringify(datos));
