/**
 * Lo publicado en Edvanta Studio, mezclado con los datos del código antes de
 * escribir el HTML estático. Cada script del postbuild es un proceso aparte:
 * los objetos de src/data se cambian en memoria y no se escribe en el repo.
 *
 * Sin archivo (la API no respondió o no hay nada publicado), nada cambia.
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { aplicarCambios, relacionesDe } from '../../src/lib/studio/fichas.js';
import { articuloPublicado, monografiaPublicada } from '../../src/lib/studio/mezcla.js';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const ARCHIVO = process.env.STUDIO_CONTENIDO || path.join(raiz, 'node_modules', '.cache', 'edvanta-studio', 'contenido.json');
export const GUARDADO_VACIO = { api: null, items: [], redirecciones: [] };

let guardado;
export function publicado() {
  if (!guardado) {
    try { guardado = existsSync(ARCHIVO) ? { ...GUARDADO_VACIO, ...JSON.parse(readFileSync(ARCHIVO, 'utf8')) } : GUARDADO_VACIO; } catch { guardado = GUARDADO_VACIO; }
  }
  return guardado;
}
export const urlDeMedio = (src) => (/^medio:/.test(String(src || '')) ? `${publicado().api}/api/contenido/medio/${src.slice(6)}` : src || '');
const esc = (t) => String(t ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

/** Artículos: cambia los que existen y agrega los nuevos. `articulos` es el arreglo de src/data. */
export function mezclarArticulos(articulos) {
  let n = 0;
  for (const c of publicado().items.filter((x) => x.tipo === 'articulo' && x.doc)) {
    const i = articulos.findIndex((a) => a.slug === c.slug);
    const nuevo = articuloPublicado(articulos[i], c, urlDeMedio);
    if (i >= 0) articulos[i] = nuevo; else articulos.push(nuevo);
    n += 1;
  }
  return n;
}

/** Vademécum: cambia las que existen y agrega las nuevas (con su grupo, si lo tienen). */
export function mezclarVademecum({ PAGINAS_VADEMECUM, MONOGRAFIAS, GRUPOS_VADEMECUM }) {
  let n = 0;
  for (const c of publicado().items.filter((x) => x.tipo === 'monografia' && x.monografia)) {
    const p = PAGINAS_VADEMECUM.find((x) => x.slug === c.slug);
    const nueva = monografiaPublicada(p, c, urlDeMedio);
    if (p) {
      for (const k of Object.keys(p)) if (!(k in nueva)) delete p[k];
      Object.assign(p, nueva);
    } else {
      PAGINAS_VADEMECUM.push(nueva);
      (nueva.tipo === 'grupo' ? GRUPOS_VADEMECUM : MONOGRAFIAS).push(nueva);
    }
    n += 1;
  }
  return n;
}

/** Páginas con diseño propio: sus textos cambiados, sobre el mismo objeto de src/data. */
export async function mezclarFichas() {
  const items = publicado().items.filter((x) => x.formato === 'ficha' && x.tipo !== 'ruta');
  if (!items.length) return 0;
  const { fichasDe } = await import('../../src/studio/catalogo/fichas.js');
  let n = 0;
  for (const tipo of new Set(items.map((x) => x.tipo))) {
    const porRuta = new Map((await fichasDe(tipo)).map((f) => [f.ruta, f]));
    for (const c of items.filter((x) => x.tipo === tipo)) {
      const f = porRuta.get(c.ruta);
      if (!f) { console.warn(`Edvanta Studio: ${c.ruta} ya no existe en el sitio; sus cambios no se aplican.`); continue; }
      const nuevo = aplicarCambios(f.objeto, c.cambios);
      if (f.corta && f.corta !== f.objeto) {
        // Ficha de medicamento con texto ampliado: son dos objetos en src/data.
        const { ampliada, ...corta } = nuevo;
        Object.assign(f.objeto.ampliada, ampliada);
        Object.assign(f.corta, corta);
      } else Object.assign(f.objeto, nuevo);
      n += 1;
    }
  }
  return n;
}

export const htmlDeRelacionado = (c, lista = []) => {
  const grupos = relacionesDe(c);
  const propios = lista.filter((x) => x?.titulo && x.url);
  if (!grupos.length && !propios.length) return '';
  const ul = (l) => `<ul>${l.map(([t, u]) => `<li><a href="${esc(u)}">${esc(t)}</a></li>`).join('')}</ul>`;
  return `<section><h2>Contenido relacionado</h2>${propios.length ? ul(propios.map((x) => [x.titulo, x.url])) : ''}${grupos.map((g) => `<h3>${esc(g.titulo)}</h3>${ul(g.items.map((x) => [x.etiqueta, x.destino]))}`).join('')}</section>`;
};

/** Deja el contenido en la página: la aplicación lo pinta sin esperar a la API. */
export const conContenido = (html, c) => html.replace('</body>', () => `<script type="application/json" id="edvanta-studio">${JSON.stringify(c).replaceAll('<', '\\u003c')}</script>\n</body>`);

/** Cambia en el <head> solo lo que llega. */
export function conCabecera(html, { titulo, descripcion, canonica, imagen, robots }) {
  const poner = (h, re, v) => (v ? h.replace(re, (_, a, b) => `${a}${esc(v)}${b}`) : h);
  let h = titulo ? html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(titulo)}</title>`) : html;
  for (const [atributo, v] of [['name="description"', descripcion], ['name="robots"', robots], ['property="og:title"', titulo], ['property="og:description"', descripcion], ['property="og:url"', canonica],
    ['property="og:image"', imagen], ['name="twitter:title"', titulo], ['name="twitter:description"', descripcion], ['name="twitter:image"', imagen]]) h = poner(h, new RegExp(`(<meta ${atributo} content=")[^"]*(")`), v);
  return poner(h, /(<link rel="canonical" href=")[^"]*(")/, canonica);
}
