/**
 * scripts/publicar-studio.mjs — los últimos retoques de Edvanta Studio en dist/
 *
 * Corre después del prerender y antes de los sitemaps. Los textos ya van en
 * el HTML (prerenderizar-articulos y prerenderizar-paginas los mezclan);
 * aquí se pone lo que va por página:
 *
 *   · título, descripción, imagen, canónica y «no indexar» de las fichas;
 *   · el contenido publicado, dentro de la página, para pintarla sin espera;
 *   · las páginas nuevas de /p/<slug>;
 *   · una página de redirección por cada dirección movida.
 *
 * Una dirección movida no puede ser un 301 de Amplify (admite 100 rutas y
 * casi no quedan): es un HTML con canonical y meta refresh en 0 segundos,
 * que Google trata como redirección permanente, igual que en
 * redirecciones-antiguas.mjs.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { recortarDescripcion, tituloCorto } from '../api/lib/meta-seo.js';
import { formulaMathML } from '../api/lib/estudio/formula.js';
import { htmlDeDocumento } from '../api/lib/estudio/html.js';
import { seoDePagina } from '../src/lib/studio/mezcla.js';
import { conContenidoEstatico } from './lib/contenido-estatico.mjs';
import { conCabecera, conContenido, htmlDeRelacionado, publicado, urlDeMedio } from './lib/contenido-studio.mjs';
import { htmlDeRedireccion, paresDeRedireccion } from './redirecciones-antiguas.mjs';

const dist = path.resolve(process.argv[2] || process.env.DIST_DIR || 'dist');
const SITIO = 'https://edvanta.co';
const absoluta = (u) => (!u || /^https?:/.test(u) ? u : `${SITIO}${u}`);
const esc = (t) => String(t ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const { items, redirecciones } = publicado();
/** Una página puede estar como x.html, como x/index.html o de las dos formas. */
const archivosDe = (ruta) => [`${ruta}.html`, `${ruta}/index.html`].map((f) => path.join(dist, f)).filter((f) => existsSync(f));
const escribir = (ruta, html) => {
  const f = path.join(dist, `${ruta}.html`);
  mkdirSync(path.dirname(f), { recursive: true });
  writeFileSync(f, html);
};
const plantilla = items.length && existsSync(path.join(dist, 'index.html')) ? readFileSync(path.join(dist, 'index.html'), 'utf8') : null;

let tocadas = 0; let nuevas = 0; const sinPagina = [];
for (const c of items) {
  if (/^\/p\//.test(c.ruta) && c.doc && plantilla) {
    const s = seoDePagina(c, urlDeMedio);
    const cuerpo = `<main><nav aria-label="Ruta de navegación"><a href="/">Inicio</a></nav><article><h1>${esc(c.titulo)}</h1>${c.resumen ? `<p>${esc(c.resumen)}</p>` : ''}${c.portada?.src ? `<img src="${esc(urlDeMedio(c.portada.src))}" alt="${esc(c.portada.alt)}" fetchpriority="high" decoding="async" style="width:100%;height:auto" />` : ''}${c.autor ? `<p>Por ${esc(c.autor)}</p>` : ''}${c.revisor ? `<p>Revisado por ${esc(c.revisor)}</p>` : ''}${htmlDeDocumento(c.doc, { medio: urlDeMedio, formula: formulaMathML, referencias: c.referencias })}</article>${htmlDeRelacionado(c, c.relacionados)}</main>`;
    let html = conCabecera(plantilla, { ...s, titulo: tituloCorto(s.titulo), descripcion: recortarDescripcion(s.descripcion) });
    html = html.replace('</head>', () => `<script type="application/ld+json" data-prerender>${JSON.stringify(s.jsonLd).replaceAll('</', '<\\/')}</script>\n</head>`);
    escribir(c.ruta, conContenido(conContenidoEstatico(html, cuerpo), c));
    nuevas += 1;
    continue;
  }
  const archivos = archivosDe(c.ruta);
  // Las rutas de aprendizaje las arma la API: aún no tienen archivo en este paso.
  if (!archivos.length) { sinPagina.push(c.ruta); continue; }
  for (const f of archivos) {
    let html = readFileSync(f, 'utf8');
    if (c.formato === 'ficha') {
      html = conCabecera(html, {
        titulo: c.seo?.titulo && tituloCorto(c.seo.titulo), descripcion: c.seo?.descripcion && recortarDescripcion(c.seo.descripcion),
        canonica: absoluta(c.seo?.canonica), imagen: absoluta(urlDeMedio(c.seo?.imagen)), robots: c.seo?.indexar === false ? 'noindex,follow' : null,
      });
      const relacionado = htmlDeRelacionado(c);
      if (relacionado) html = html.replace('</main>', () => `${relacionado}</main>`);
    } else if (c.formato === 'monografia') {
      html = conCabecera(html, { canonica: absoluta(c.seo?.canonica), imagen: absoluta(urlDeMedio(c.seo?.imagen)) });
    }
    writeFileSync(f, conContenido(html, c));
  }
  tocadas += 1;
}

const vigentes = new Set(items.map((c) => c.ruta));
let movidas = 0;
for (const [desde, hacia] of paresDeRedireccion(redirecciones.map((r) => ({ antigua: r.desde, nueva: r.hacia })))) {
  // Nunca encima de una página que existe: puede ser la del código.
  if (vigentes.has(desde) || archivosDe(desde).length) continue;
  escribir(desde, htmlDeRedireccion(hacia));
  movidas += 1;
}
console.log(`Edvanta Studio en el HTML: ${tocadas} páginas con lo publicado, ${nuevas} páginas nuevas en /p/, ${movidas} direcciones movidas${sinPagina.length ? ` · sin HTML propio: ${sinPagina.join(', ')}` : ''}`);
