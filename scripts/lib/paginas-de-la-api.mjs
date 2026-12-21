/**
 * Páginas que arma la API (fichas de curso, clases abiertas, carreras, rutas
 * y competencias), guardadas como archivos en el build.
 *
 * Con nginx, /curso-…, /carreras/…, /rutas/… y /competencias/… se pedían a la
 * API en cada visita (proxy_pass). Amplify Gen 3 no hace proxy: esas
 * direcciones caían en index.html, con el título del inicio, sin contenido y
 * con canonical a https://edvanta.co/. Google las veía como copias del
 * inicio (auditoría del 21-dic-2026: 935 de las 2.409 URL de los sitemaps).
 *
 * Estas funciones no tocan la red ni el disco: las usa
 * scripts/prerenderizar-paginas-de-la-api.mjs y se prueban en
 * src/__tests__/paginas-de-la-api.test.js.
 */

/** Las <loc> de un sitemap, como rutas del sitio (sin dominio). */
export function rutasDelSitemap(xml, sitio) {
  const base = String(sitio).replace(/\/+$/, '');
  const rutas = [];
  for (const [, loc] of String(xml || '').matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) {
    const url = loc.replaceAll('&amp;', '&');
    if (!url.startsWith(`${base}/`)) continue;
    rutas.push(url.slice(base.length));
  }
  return rutas;
}

/** Solo letras, números y guiones por segmento: nada de «..», «?» ni «%». */
const RUTA_SEGURA = /^(\/[a-z0-9][a-z0-9-]*)+$/i;

export function rutaSegura(ruta) {
  return typeof ruta === 'string' && RUTA_SEGURA.test(ruta) && ruta.length <= 300;
}

/** La dirección en la API que arma la página, o null si no es de la API. */
export function rutaEnLaApi(ruta) {
  if (!rutaSegura(ruta)) return null;
  if (/^\/curso-[a-z0-9-]+(\/clase\/[a-z0-9-]+)?$/i.test(ruta)) return `/api/paginas/slug${ruta}`;
  if (/^\/(carreras|rutas|competencias)\/[a-z0-9-]+$/i.test(ruta)) return `/api/paginas${ruta}`;
  return null;
}

/** «/assets/index-Z9adx2l8.js» → «index.js»: el archivo sin el hash. */
function claveDeArchivo(ref) {
  const nombre = ref.slice('/assets/'.length);
  const m = nombre.match(/^(.*)-[A-Za-z0-9_]{6,}(\.[a-z0-9]+)$/);
  return m ? `${m[1]}${m[2]}` : nombre;
}

const REF_DE_ARCHIVO = /\/assets\/[A-Za-z0-9._-]+/g;

/**
 * La API arma la página sobre el index.html publicado en ese momento, que
 * apunta a los archivos compilados del despliegue anterior. Al guardarla en
 * este build se cambian por los de este build (mismo nombre, otro hash).
 * Devuelve null si algún archivo no tiene equivalente: mejor dejar la
 * dirección como estaba que publicar una página que no arranca.
 */
export function conArchivosDelBuild(html, plantilla) {
  const nuevos = new Map();
  for (const ref of String(plantilla).match(REF_DE_ARCHIVO) || []) nuevos.set(claveDeArchivo(ref), ref);
  let falta = false;
  const salida = String(html).replace(REF_DE_ARCHIVO, (ref) => {
    const nuevo = nuevos.get(claveDeArchivo(ref));
    if (!nuevo) falta = true;
    return nuevo || ref;
  });
  return falta ? null : salida;
}

const escHtml = (s) => String(s)
  .replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

/**
 * Revisa que la página sea la que se pidió antes de guardarla: documento
 * completo, contenido dentro de #root y canonical propio (no el del inicio).
 */
export function problemaDeLaPagina(html, canonical) {
  const texto = String(html || '');
  if (!/<\/html>\s*$/i.test(texto)) return 'documento incompleto';
  if (!texto.includes('<div id="root">') || texto.includes('<div id="root"></div>')) return 'sin contenido';
  const propio = texto.match(/<link rel="canonical" href="([^"]*)"/);
  if (!propio) return 'sin canonical';
  if (propio[1] !== escHtml(canonical)) return `canonical ${propio[1]}`;
  return '';
}

/**
 * Página de una dirección antigua (/curso/53, un slug anterior…). La API
 * respondía 301; un sitio estático lo dice con un meta refresh inmediato,
 * que Google trata como redirección permanente, y el canonical al destino.
 */
export function paginaDeRedireccion(destino) {
  const url = escHtml(destino);
  const js = JSON.stringify(String(destino)).replaceAll('<', '\\u003c');
  return [
    '<!doctype html>',
    '<html lang="es">',
    '<head>',
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<title>Esta página cambió de dirección | Edvanta</title>',
    `<link rel="canonical" href="${url}">`,
    `<meta http-equiv="refresh" content="0; url=${url}">`,
    `<script>location.replace(${js} + location.search + location.hash)</script>`,
    '</head>',
    '<body>',
    `<p>Esta página ahora está en <a href="${url}">${url}</a>.</p>`,
    '</body>',
    '</html>',
    '',
  ].join('\n');
}

/** Ejecuta las tareas de a `limite` a la vez, en orden de llegada. */
export async function deAPocos(lista, limite, tarea) {
  let siguiente = 0;
  const trabajador = async () => {
    while (siguiente < lista.length) {
      const i = siguiente++;
      await tarea(lista[i], i);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limite, lista.length) }, trabajador));
}
