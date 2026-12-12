/**
 * Auditoría del sitio construido (dist/): enlaces, URL, botones y pesos.
 *
 *   node scripts/auditoria-sitio.mjs            → solo dist/ (sin red)
 *   node scripts/auditoria-sitio.mjs --live     → además pide a edvanta.co
 *                                                 los destinos que no están en dist/
 *
 * Revisa en cada HTML prerenderizado:
 *  - enlaces internos: destino inexistente (404), con redirección (301) o
 *    mal escritos (mayúsculas, tildes, «_», «//», espacios, barra final);
 *  - botones y enlaces sin nombre accesible, enlaces vacíos o «#»;
 *  - imágenes: sin alt, sin medidas, y el peso del archivo en public/.
 * Salida: seo/geo-seo/auditoria-sitio-<fecha>.json y un resumen en consola.
 */
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const raiz = process.cwd();
const dist = path.join(raiz, 'dist');
const publico = path.join(raiz, 'public');
const SITIO = 'https://edvanta.co';
const live = process.argv.includes('--live');
const hoy = new Date().toISOString().slice(0, 10);

const htmls = [];
(function recorrer(dir) {
  for (const n of readdirSync(dir)) {
    const p = path.join(dir, n);
    if (statSync(p).isDirectory()) recorrer(p);
    else if (n.endsWith('.html')) htmls.push(p);
  }
})(dist);

const rutaDe = (archivo) => {
  let r = '/' + path.relative(dist, archivo).replaceAll('\\', '/');
  r = r.replace(/index\.html$/, '').replace(/\.html$/, '');
  return r.length > 1 ? r.replace(/\/$/, '') : '/';
};
const rutasEnDist = new Set(htmls.map(rutaDe));

const sinEtiquetas = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
const attr = (tag, nombre) => new RegExp(`\\s${nombre}="([^"]*)"`, 'i').exec(tag)?.[1];

const enlaces = new Map(); // destino → Set(páginas)
const malEscritos = [];
const botonesSinNombre = [];
const enlacesSinNombre = [];
const enlacesVacios = [];
const imgs = new Map(); // src → { paginas, sinAlt, sinMedidas }

const anota = (mapa, k, pagina) => { if (!mapa.has(k)) mapa.set(k, new Set()); mapa.get(k).add(pagina); };

for (const archivo of htmls) {
  const pagina = rutaDe(archivo);
  const html = readFileSync(archivo, 'utf8');
  // Solo el cuerpo visible: dentro de #root (el resto es la plantilla).
  const cuerpo = html.slice(html.indexOf('<body'));

  for (const m of cuerpo.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const href = attr(m[1], 'href');
    const nombre = sinEtiquetas(m[2]) || attr(m[1], 'aria-label') || attr(m[1], 'title') || (/<img[^>]+alt="[^"]+"/i.test(m[2]) ? 'img' : '');
    if (href === undefined || href === '' || href === '#') { enlacesVacios.push({ pagina, html: m[0].slice(0, 160) }); continue; }
    if (!nombre) enlacesSinNombre.push({ pagina, href });
    let destino = href;
    if (destino.startsWith(SITIO)) destino = destino.slice(SITIO.length) || '/';
    if (!destino.startsWith('/') || destino.startsWith('//')) continue;
    const [ruta] = destino.split('#');
    if (!ruta) continue;
    const sinQuery = ruta.split('?')[0];
    if (/[A-Z]|[^\x21-\x7e]|_|\/\/|\s|%20/.test(sinQuery) || (sinQuery.length > 1 && sinQuery.endsWith('/'))) {
      if (!/\.(pdf|png|jpe?g|webp|svg|xml|txt|ico|zip|docx?|xlsx?)$/i.test(sinQuery)) malEscritos.push({ pagina, href });
    }
    anota(enlaces, ruta, pagina);
  }

  for (const m of cuerpo.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/gi)) {
    const nombre = sinEtiquetas(m[2]) || attr(m[1], 'aria-label') || attr(m[1], 'title');
    if (!nombre) botonesSinNombre.push({ pagina, html: m[0].slice(0, 160) });
  }

  for (const m of cuerpo.matchAll(/<img\b([^>]*)>/gi)) {
    const src = attr(m[1], 'src');
    if (!src) continue;
    const e = imgs.get(src) || { paginas: new Set(), sinAlt: 0, sinMedidas: 0 };
    e.paginas.add(pagina);
    if (attr(m[1], 'alt') === undefined) e.sinAlt++;
    if (!attr(m[1], 'width') || !attr(m[1], 'height')) e.sinMedidas++;
    imgs.set(src, e);
  }
}

// Destinos internos que no son archivos de dist/: se resuelven en vivo.
const archivoPublico = (ruta) => {
  const p = path.join(publico, decodeURIComponent(ruta.split('?')[0]));
  return existsSync(p) && statSync(p).isFile();
};
const pendientes = [...enlaces.keys()].filter((r) => {
  const s = r.split('?')[0].replace(/\/$/, '') || '/';
  return !rutasEnDist.has(s) && !archivoPublico(r);
});

const estados = {};
if (live) {
  const ua = 'Mozilla/5.0 (compatible; edvanta-auditoria/1.0)';
  let i = 0;
  const trabajar = async () => {
    while (i < pendientes.length) {
      const r = pendientes[i++];
      try {
        const res = await fetch(SITIO + r, { redirect: 'manual', headers: { 'user-agent': ua } });
        estados[r] = { status: res.status, location: res.headers.get('location')?.replace(SITIO, '') || null };
      } catch (e) { estados[r] = { status: 0, error: e.message }; }
      await new Promise((ok) => setTimeout(ok, 120));
    }
  };
  await Promise.all([trabajar(), trabajar(), trabajar()]);
}

const rotos = [];
const conRedireccion = [];
for (const [r, e] of Object.entries(estados)) {
  const paginas = [...enlaces.get(r)];
  if (e.status >= 300 && e.status < 400) conRedireccion.push({ href: r, a: e.location, status: e.status, paginas: paginas.length, ejemplo: paginas[0] });
  else if (e.status !== 200) rotos.push({ href: r, status: e.status, paginas: paginas.length, ejemplo: paginas.slice(0, 3) });
}

const pesos = [];
for (const [src, e] of imgs) {
  let ruta = src.startsWith(SITIO) ? src.slice(SITIO.length) : src;
  if (!ruta.startsWith('/')) continue;
  const p = path.join(publico, decodeURIComponent(ruta.split('?')[0]));
  const kb = existsSync(p) ? Math.round(statSync(p).size / 1024) : null;
  pesos.push({ src: ruta, kb, paginas: e.paginas.size, sinAlt: e.sinAlt, sinMedidas: e.sinMedidas, falta: kb === null });
}
pesos.sort((a, b) => (b.kb || 0) - (a.kb || 0));

const informe = {
  fecha: hoy, paginas: htmls.length, destinosInternos: enlaces.size, resueltosEnVivo: Object.keys(estados).length,
  rotos: rotos.sort((a, b) => b.paginas - a.paginas),
  conRedireccion: conRedireccion.sort((a, b) => b.paginas - a.paginas),
  malEscritos, botonesSinNombre, enlacesSinNombre, enlacesVacios,
  imagenesPesadas: pesos.filter((p) => p.kb > 150),
  imagenesQueFaltan: pesos.filter((p) => p.falta),
  imagenesSinAlt: pesos.filter((p) => p.sinAlt),
};
const salida = path.join(raiz, 'seo', 'geo-seo', `auditoria-sitio-${hoy}.json`);
writeFileSync(salida, JSON.stringify(informe, null, 2));
console.log(`Páginas: ${htmls.length} · destinos internos: ${enlaces.size} · pedidos en vivo: ${Object.keys(estados).length}`);
console.log(`Rotos: ${rotos.length} · con redirección: ${conRedireccion.length} · mal escritos: ${malEscritos.length}`);
console.log(`Botones sin nombre: ${botonesSinNombre.length} · enlaces sin nombre: ${enlacesSinNombre.length} · enlaces vacíos: ${enlacesVacios.length}`);
console.log(`Imágenes > 150 KB: ${informe.imagenesPesadas.length} · que faltan: ${informe.imagenesQueFaltan.length} · sin alt: ${informe.imagenesSinAlt.length}`);
console.log(`Informe: ${path.relative(raiz, salida)}`);
