/**
 * scripts/prerenderizar-desde-api.mjs — fichas de curso y perfiles en HTML estático
 *
 * Con Coolify, nginx pedía a la API el HTML de /curso-de-…, /carreras/…,
 * /rutas/… y /competencias/… (api/routes/paginas-publicas.js). Amplify no
 * tiene ese proxy: esas direcciones caían en index.html, con el título y el
 * canonical del inicio (19-dic-2026, 863 cursos y 72 perfiles). Google las
 * leía como copias de la portada.
 *
 * Este paso corre después del build: lee las direcciones de
 * sitemap-cursos.xml y sitemap-profesional.xml, pide a la API la página ya
 * armada y la guarda como dist/<ruta>.html. amplify-urls-limpias la copia
 * luego a <ruta>/index.html.
 *
 * La API arma la página con el index.html publicado en ese momento, que
 * nombra los archivos compilados del despliegue anterior. Por eso se cambian
 * sus etiquetas de /assets/ por las del index.html de este build.
 *
 * Solo se guarda una página con respuesta 200 y canonical igual a su propia
 * dirección. Si la API no responde, la dirección queda como estaba (la
 * aplicación la arma en el navegador) y el paso no detiene el despliegue.
 *
 * Las fichas de curso (/curso-…, no sus clases) se guardan además con la
 * cabecera que dibuja la aplicación y con el estilo crítico de las fichas
 * (scripts/lib/cabecera-de-curso.mjs). Si eso falla, la ficha se guarda
 * como la dio la API.
 *
 * Uso: node scripts/prerenderizar-desde-api.mjs [dist]
 */

import fs from 'node:fs';
import path from 'node:path';
import { baseDeApi } from './lib/base-de-api.mjs';
import {
  CARGADOR, conCabeceraDeCurso, crearCabeceras, datosDeLaPagina, hojasDeLaFicha,
} from './lib/cabecera-de-curso.mjs';

const SITIO = 'https://edvanta.co';
const CONCURRENCIA = 8;
const INTENTOS = 3;

const dist = path.resolve(process.argv[2] || 'dist');
const api = baseDeApi();

/** Un archivo compilado: /assets/<nombre>-<hash>.<extensión>. */
const ARCHIVO_DE_ASSET = /\/assets\/([A-Za-z0-9_.-]+?)-([A-Za-z0-9_-]{6,})\.(js|css|mjs)\b/g;

/** Endpoint de la API que arma cada tipo de dirección, o null si no le toca. */
export function endpointDe(ruta) {
  if (/^\/curso-[a-z0-9-]+(\/clase\/[a-z0-9-]+)?$/i.test(ruta)) return `/api/paginas/slug${ruta}`;
  if (/^\/(carreras|rutas|competencias|publicaciones)\/[^/]+$/.test(ruta)) return `/api/paginas${ruta}`;
  if (ruta === '/publicaciones') return '/api/paginas/publicaciones';
  const catalogo = ruta.match(/^\/cursos\/(coursera|udemy|edutin)$/);
  if (catalogo) return `/api/paginas/catalogo/${catalogo[1]}`;
  return null;
}

/**
 * El HTML de la API con los archivos compilados de este build: cada
 * /assets/<nombre>-<hash>.<ext> pasa al de la plantilla con el mismo nombre
 * y extensión. Devuelve null si alguno no tiene equivalente (la página
 * quedaría cargando un archivo que ya no existe).
 */
export function conAssetsDelBuild(html, plantilla) {
  const actuales = new Map();
  for (const [ruta, nombre, , ext] of plantilla.matchAll(ARCHIVO_DE_ASSET)) actuales.set(`${nombre}.${ext}`, ruta);
  let faltante = false;
  const salida = html.replace(ARCHIVO_DE_ASSET, (ruta, nombre, _hash, ext) => {
    const nueva = actuales.get(`${nombre}.${ext}`);
    if (!nueva) faltante = true;
    return nueva || ruta;
  });
  return faltante ? null : salida;
}

/** Una página sirve si su canonical es su propia dirección. */
export function canonicalDe(html) {
  return (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || '';
}

async function leerSitemap(nombre) {
  const local = path.join(dist, nombre);
  if (fs.existsSync(local)) return fs.readFileSync(local, 'utf8');
  try {
    const r = await fetch(`${api}/api/${nombre}`, { signal: AbortSignal.timeout(20_000) });
    if (r.ok) return await r.text();
  } catch { /* sin sitemap no hay rutas */ }
  return '';
}

function rutasDe(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((m) => m[1].trim())
    .filter((u) => u.startsWith(SITIO))
    .map((u) => decodeURIComponent(u.slice(SITIO.length)).replace(/\/$/, ''))
    .filter((r) => r && endpointDe(r));
}

async function pedir(url) {
  for (let i = 1; i <= INTENTOS; i++) {
    try {
      const r = await fetch(url, {
        redirect: 'manual',
        headers: { 'User-Agent': 'edvanta-build/prerender' },
        signal: AbortSignal.timeout(20_000),
      });
      if (r.status === 200) return { estado: 200, html: await r.text() };
      if (r.status < 500) return { estado: r.status };
    } catch { /* se reintenta */ }
    await new Promise((listo) => setTimeout(listo, 500 * i));
  }
  return { estado: 'sin respuesta' };
}

/** Una ficha de curso, no una de sus clases. */
export function esFichaDeCurso(ruta) {
  return /^\/curso-[a-z0-9-]+$/i.test(ruta);
}

/**
 * Lo que hace falta para dibujar la cabecera de las fichas en este build,
 * o null (con el motivo en la consola) si falta algo: entonces las fichas
 * se guardan como las da la API.
 */
async function prepararFichas(plantilla) {
  const critico = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'src', 'styles', 'critico', 'curso.css');
  if (!fs.existsSync(critico)) { console.warn('  Fichas sin cabecera: falta src/styles/critico/curso.css'); return null; }
  const cargador = (CARGADOR.exec(plantilla) || [])[0];
  if (!cargador) { console.warn('  Fichas sin cabecera: index.html no tiene el guion de carga'); return null; }
  try {
    const assets = path.join(dist, 'assets');
    const archivos = fs.readdirSync(assets).filter((f) => f.endsWith('.js'))
      .map((nombre) => ({ nombre, codigo: fs.readFileSync(path.join(assets, nombre), 'utf8') }));
    const hojas = hojasDeLaFicha(archivos);
    if (!hojas || !hojas.every((h) => fs.existsSync(path.join(dist, h)))) {
      console.warn('  Fichas sin cabecera: no encuentro las hojas de FichaDeCurso en dist/assets');
      return null;
    }
    const cabeceras = await crearCabeceras();
    return { cabeceras, critico: fs.readFileSync(critico, 'utf8').trim(), hojas, cargador };
  } catch (e) {
    console.warn(`  Fichas sin cabecera: ${e.message}`);
    return null;
  }
}

async function main() {
  const plantillaRuta = path.join(dist, 'index.html');
  if (!fs.existsSync(plantillaRuta)) {
    console.error(`prerenderizar-desde-api: no existe ${plantillaRuta}; corre antes npm run build.`);
    process.exit(1);
  }
  const plantilla = fs.readFileSync(plantillaRuta, 'utf8');

  const rutas = [...new Set([
    ...rutasDe(await leerSitemap('sitemap-cursos.xml')),
    ...rutasDe(await leerSitemap('sitemap-profesional.xml')),
    ...rutasDe(await leerSitemap('sitemap-publicaciones.xml')),
    '/cursos/coursera', '/cursos/udemy', '/cursos/edutin',
  ])];

  const fichas = await prepararFichas(plantilla);
  let conCabecera = 0;
  const sinCabecera = [];

  const fallas = {};
  let guardadas = 0;
  let existentes = 0;
  let siguiente = 0;

  async function trabajador() {
    while (siguiente < rutas.length) {
      const ruta = rutas[siguiente++];
      const destino = path.join(dist, `${ruta}.html`);
      // Un HTML propio del build (el curso en vivo, por ejemplo) manda, como en nginx.
      if (fs.existsSync(destino)) { existentes++; continue; }
      const { estado, html } = await pedir(`${api}${endpointDe(ruta)}`);
      if (estado !== 200) { (fallas[estado] ||= []).push(ruta); continue; }
      if (canonicalDe(html) !== `${SITIO}${ruta}`) { (fallas['canonical distinto'] ||= []).push(ruta); continue; }
      let final = conAssetsDelBuild(html, plantilla);
      if (!final) { (fallas['archivo compilado sin equivalente'] ||= []).push(ruta); continue; }
      if (fichas && esFichaDeCurso(ruta)) {
        const datos = datosDeLaPagina(final);
        const cabecera = datos && fichas.cabeceras.cabecera(datos);
        const conLaCabecera = cabecera && conCabeceraDeCurso(final, { ...fichas, cabecera });
        if (conLaCabecera) { final = conLaCabecera; conCabecera++; } else sinCabecera.push(ruta);
      }
      fs.mkdirSync(path.dirname(destino), { recursive: true });
      fs.writeFileSync(destino, final);
      guardadas++;
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCIA }, trabajador));
  if (fichas) {
    await fichas.cabeceras.cerrar();
    console.log(`Fichas de curso con su cabecera desde el HTML: ${conCabecera}.`);
    if (sinCabecera.length) console.warn(`  ${sinCabecera.length} como las dio la API: ${sinCabecera.slice(0, 5).join(', ')}${sinCabecera.length > 5 ? '…' : ''}`);
  }

  console.log(`Páginas de la API: ${guardadas} guardadas, ${existentes} ya existían, de ${rutas.length} rutas (${api}).`);
  for (const [motivo, lista] of Object.entries(fallas)) {
    console.warn(`  ${lista.length} sin guardar (${motivo}): ${lista.slice(0, 5).join(', ')}${lista.length > 5 ? '…' : ''}`);
  }
}

const ejecutadoDirecto = process.argv[1] && path.basename(process.argv[1]) === 'prerenderizar-desde-api.mjs';
if (ejecutadoDirecto) await main();
