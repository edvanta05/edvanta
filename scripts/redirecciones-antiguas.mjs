/**
 * scripts/redirecciones-antiguas.mjs — las direcciones antiguas de cursos y perfiles
 *
 * Con Coolify, la API respondía 301 a /curso/<n>, /cursos/<slug-viejo>,
 * /cursos-gratis/<código>, los slugs anteriores de las fichas y los nombres
 * anteriores de carreras, rutas y competencias. Amplify no pasa esas
 * direcciones a la API: respondían 200 con la aplicación y el canonical del
 * inicio. Search Console las marcaba como «Duplicada, Google eligió otra
 * canónica» (19-dic-2026).
 *
 * Amplify admite 100 rutas y ya se usan casi 80, así que no caben como 301.
 * Este paso lee la tabla de la API (/api/direcciones) y escribe, para cada
 * dirección antigua, dist/<antigua>.html: un HTML mínimo con canonical a la
 * vigente, meta refresh en 0 segundos (Google lo trata como redirección
 * permanente) y un enlace visible. Sin noindex: chocaría con el canonical. amplify-urls-limpias lo copia
 * luego a <antigua>/index.html.
 *
 * Si la API no responde, no escribe nada y no detiene el despliegue.
 *
 * Uso: node scripts/redirecciones-antiguas.mjs [dist]
 */

import fs from 'node:fs';
import path from 'node:path';
import { baseDeApi } from './lib/base-de-api.mjs';

const SITIO = 'https://edvanta.co';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Una ruta que se puede guardar como archivo: /a/b-c, sin consulta ni puntos. */
export function rutaValida(ruta) {
  return typeof ruta === 'string' && /^\/[a-z0-9][a-z0-9/_-]*$/i.test(ruta) && !ruta.includes('//') && !ruta.endsWith('/');
}

/** Pares antigua → nueva sin repetidos, sin ciclos y sin destinos inválidos. */
export function paresDeRedireccion(filas) {
  const pares = new Map();
  for (const { antigua, nueva } of filas || []) {
    if (!rutaValida(antigua) || !rutaValida(nueva) || antigua === nueva) continue;
    if (!pares.has(antigua)) pares.set(antigua, nueva);
  }
  // Una sola redirección, nunca una cadena: si la nueva también es antigua, se sigue.
  for (const [antigua, nueva] of pares) {
    let destino = nueva;
    const vistos = new Set([antigua]);
    while (pares.has(destino) && !vistos.has(destino)) { vistos.add(destino); destino = pares.get(destino); }
    if (vistos.has(destino)) pares.delete(antigua); else pares.set(antigua, destino);
  }
  return pares;
}

export function htmlDeRedireccion(destino) {
  const url = esc(`${SITIO}${destino}`);
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<title>Esta página cambió de dirección | Edvanta</title>
<link rel="canonical" href="${url}" />
<meta http-equiv="refresh" content="0; url=${url}" />
<script>location.replace(${JSON.stringify(`${SITIO}${destino}`)} + location.search + location.hash);</script>
</head>
<body>
<p>Esta página ahora está en <a href="${url}">${url}</a>.</p>
</body>
</html>
`;
}

async function main() {
  const dist = path.resolve(process.argv[2] || 'dist');
  const api = baseDeApi();
  let filas = [];
  try {
    const r = await fetch(`${api}/api/direcciones`, { signal: AbortSignal.timeout(30_000) });
    if (r.ok) filas = (await r.json()).data || [];
    else console.warn(`redirecciones-antiguas: la API respondió ${r.status}; no se escribe nada.`);
  } catch (e) {
    console.warn(`redirecciones-antiguas: sin respuesta de ${api} (${e.message}); no se escribe nada.`);
  }

  let escritas = 0;
  let existentes = 0;
  for (const [antigua, nueva] of paresDeRedireccion(filas)) {
    const destino = path.join(dist, `${antigua}.html`);
    // Un HTML propio del build manda: nunca se pisa una página real.
    if (fs.existsSync(destino) || fs.existsSync(path.join(dist, antigua, 'index.html'))) { existentes++; continue; }
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.writeFileSync(destino, htmlDeRedireccion(nueva));
    escritas++;
  }
  console.log(`Direcciones antiguas: ${escritas} redirecciones escritas, ${existentes} con página propia (${api}).`);
}

const ejecutadoDirecto = process.argv[1] && path.basename(process.argv[1]) === 'redirecciones-antiguas.mjs';
if (ejecutadoDirecto) await main();
