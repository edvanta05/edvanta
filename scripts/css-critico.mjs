/**
 * ============================================================
 *  css-critico.mjs — Que la hoja de estilos deje de frenar la página
 *
 *  Core Web Vitals (Search Console, 23-dic-2026): LCP de 2,88 s en el
 *  celular y 2,74 s en el escritorio. El JavaScript ya se pide después
 *  de pintar (scripts/lib/js-despues-de-pintar.mjs), así que lo único
 *  que seguía frenando el primer pintado era la hoja de estilos:
 *  292 KB de los que cada página usa entre el 2 % y el 10 %, medido
 *  con la cobertura de CSS de Chrome. En una red 4G eso costaba medio
 *  segundo antes de que apareciera la primera letra.
 *
 *  Este paso abre cada plantilla con el navegador y SIN JavaScript
 *  —lo que pinta el HTML es lo que Google cronometra—, se queda con
 *  las reglas cuyo selector encaja en esa página y las escribe dentro
 *  del propio HTML. La hoja completa pasa a pedirse sin bloquear,
 *  para cuando la aplicación la necesite.
 *
 *  Se miden varias páginas por plantilla y se unen sus reglas: si una
 *  variante quedara fuera, se vería sin estilo durante medio segundo.
 *  Por eso exige un mínimo de reglas y falla antes que publicar una
 *  página rota.
 *
 *  Dos modos:
 *    node scripts/css-critico.mjs --generar   mide con el navegador y
 *        guarda src/styles/critico/<plantilla>.css (va al repositorio).
 *    node scripts/css-critico.mjs             incrusta esos archivos en
 *        el HTML ya compilado. Sin navegador: es lo que corre el build.
 *
 *  Al cambiar los estilos de la primera pantalla hay que volver a
 *  generar; mientras tanto la página se ve igual, solo que la hoja
 *  completa llega un instante después. Lo vigila
 *  src/__tests__/css-critico.test.js.
 * ============================================================
 */

import { createServer } from 'node:http';
import { readFile, readdir, writeFile, mkdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { extname, join, relative } from 'node:path';
import { hojasDeLaFicha } from './lib/cabecera-de-curso.mjs';

const RAIZ = new URL('..', import.meta.url).pathname;
const DIST = join(RAIZ, 'dist');
const CRITICOS = join(RAIZ, 'src', 'styles', 'critico');
const PUERTO = 4199;

/** Plantillas del sitio: con qué páginas se mide cada una y a qué archivos se aplica. */
const PLANTILLAS = [
  // El inicio que sirve nginx en «/» es dist/inicio.html.
  { id: 'inicio', muestras: ['/inicio.html'], suyo: (r) => r === 'inicio.html' },
  // dist/index.html es la plantilla que la API rellena para las fichas de
  // curso, las clases abiertas y el aula, y el respaldo de las rutas
  // internas: no se sabe de antemano qué va a mostrar, así que lleva la
  // suma de todas las plantillas. Sigue pesando una quinta parte de la
  // hoja completa y llega dentro del propio HTML.
  {
    id: 'plantilla',
    muestras: ['/inicio.html', '/curso-de-operacion-segura-del-servicio-farmaceutico.html', '/cursos', '/vademecum/salbutamol', '/articulos/buscapina-para-que-sirve', '/carreras', '/examenes', '/contigo'],
    suyo: (r) => r === 'index.html' || r === '404.html',
  },
  // Las fichas de curso: la API las arma con la plantilla de index.html y
  // scripts/prerenderizar-desde-api.mjs les pone la cabecera que dibuja la
  // aplicación (scripts/lib/cabecera-de-curso.mjs). Ese paso es el que
  // incrusta este archivo, por eso aquí no se aplica a ninguna página. Se
  // mide con las cuatro hojas que usa la ficha, en su orden: el héroe vive
  // en edvanta-curso.css, que la aplicación pide aparte.
  // Muestras: cursos propios con certificado de pago (con foto de su
  // escuela o con la foto ancha), uno gratis y dos de otras plataformas,
  // con y sin foto de escuela.
  {
    id: 'curso',
    hojasDeLaFicha: true,
    muestras: [
      '/curso-de-buenas-practicas-de-manufactura-bpm.html',
      '/curso-de-farmacoterapia-de-la-diabetes.html',
      '/curso-de-farmacoterapia-de-la-hipertension-arterial.html',
      '/curso-de-oratoria.html',
      '/curso-de-autocuidado-de-la-tiroides.html',
      '/curso-de-advanced-certification-in-pharmacovigilance-and-drug-safety.html',
      '/curso-de-asistente-administrativo.html',
    ],
    suyo: () => false,
  },
  {
    id: 'vademecum',
    muestras: ['/vademecum', '/vademecum/salbutamol', '/vademecum/orlistat', '/vademecum/metformina', '/vademecum/losartan'],
    suyo: (r) => r.startsWith('vademecum/'),
  },
  {
    id: 'articulos',
    muestras: ['/articulos', '/articulos/buscapina-para-que-sirve', '/articulos/como-consultar-registro-sanitario-invima', '/salud'],
    suyo: (r) => r.startsWith('articulos/') || r.startsWith('salud/'),
  },
  {
    id: 'general',
    muestras: ['/cursos', '/carreras', '/examenes', '/casos-clinicos', '/guias', '/rutas', '/empleo', '/contigo', '/instituciones', '/br', '/sobre-edvanta', '/webinars', '/comunidad', '/academia', '/buscar', '/certificaciones'],
    suyo: () => true,
  },
];

/** Reglas mínimas por plantilla: por debajo, la medición falló y no se publica. */
const MINIMO = 120;

/**
 * Recorre las hojas siempre en el mismo orden y numera cada regla. El
 * número vale entre páginas, así se pueden unir las de varias muestras.
 * `decidir(id, regla)` dice si la regla se queda; `hojas`, qué hojas se
 * recorren y en qué orden (por omisión, solo la principal).
 */
const RECORRIDO = `function (decidir, hojas) {
  var n = 0;
  function paso(reglas) {
    var fuera = '';
    for (var i = 0; i < reglas.length; i++) {
      var r = reglas[i];
      var anidada = r.type === 4 || r.type === 12 || (r.cssRules && r.selectorText === undefined && r.type !== 5 && r.type !== 7);
      if (anidada && r.cssRules) {
        var dentro = paso(r.cssRules);
        if (dentro) fuera += r.cssText.slice(0, r.cssText.indexOf('{') + 1) + dentro + '}';
      } else {
        if (decidir(n++, r)) fuera += r.cssText;
      }
    }
    return fuera;
  }
  var texto = '';
  for (var nombre of (hojas || ['/assets/index-'])) {
    for (var h of document.styleSheets) {
      if (!h.href || h.href.indexOf(nombre) === -1) continue;
      try { texto += paso(h.cssRules); } catch (e) {}
    }
  }
  return texto;
}`;

/** Decide si la regla hace falta: encaja con algo del documento, o no es un selector. */
const ENCAJA = `function (id, r) {
  if (r.type !== 1) { usadas.push(id); return true; }
  for (var sel of r.selectorText.split(',')) {
    var limpio = sel.replace(/::?[a-zA-Z-]+(\\([^)]*\\))?/g, '').trim() || '*';
    try { if (document.querySelector(limpio)) { usadas.push(id); return true; } }
    catch (e) { usadas.push(id); return true; }
  }
  return false;
}`;

/** Servidor estático sobre dist, para medir sin salir a internet. */
function servir() {
  const tipos = {
    '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
    '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp',
    '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.xml': 'application/xml',
  };
  const servidor = createServer(async (pet, res) => {
    let archivo = join(DIST, decodeURIComponent(pet.url.split('?')[0]));
    try {
      // El sitio sirve «/cursos» desde cursos.html, y «/vademecum» desde
      // vademecum.html aunque exista la carpeta vademecum/: el archivo manda.
      if (existsSync(`${archivo}.html`)) archivo = `${archivo}.html`;
      else if (existsSync(archivo) && (await stat(archivo)).isDirectory()) archivo = join(archivo, 'index.html');
      const cuerpo = await readFile(archivo);
      res.writeHead(200, { 'content-type': tipos[extname(archivo)] || 'application/octet-stream' });
      res.end(cuerpo);
    } catch {
      res.writeHead(404, { 'content-type': 'text/html' });
      res.end('<!doctype html><html lang="es"><body>404</body></html>');
    }
  });
  return new Promise((ok) => servidor.listen(PUERTO, () => ok(servidor)));
}

/** Todos los .html de dist, con su ruta relativa. */
async function paginas(dir = DIST) {
  const salida = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const ruta = join(dir, e.name);
    if (e.isDirectory()) salida.push(...(await paginas(ruta)));
    else if (e.name.endsWith('.html')) salida.push(ruta);
  }
  return salida;
}

/**
 * Escribe el estilo crítico en el HTML y deja la hoja completa sin bloquear.
 * La hoja sigue ahí para la aplicación; simplemente ya no frena la primera letra.
 */
export function conCriticoEnLinea(html, critico) {
  const enlace = /<link rel="stylesheet"[^>]*href="(\/assets\/index-[^"]+\.css)"[^>]*>/.exec(html);
  if (!enlace || !critico) return html;
  const href = enlace[1];
  // La hoja completa no se enlaza: con media="print" no bloquea el pintado,
  // pero el navegador la descarga igual y le quita ancho de banda a la
  // imagen principal. La pide el mismo guion que carga la aplicación, ya
  // pintada la página (scripts/lib/js-despues-de-pintar.mjs).
  const diferida = `<style id="critico">${critico}</style>`
    + `<script>window.hojaEdvanta=${JSON.stringify(href)}</script>`
    + `<noscript><link rel="stylesheet" href="${href}"></noscript>`;
  return html.replace(enlace[0], () => diferida);
}

/**
 * Las hojas llegan después del HTML: sin esperarlas, no hay reglas que
 * leer. `hojas`: las que hacen falta (por omisión, la principal).
 */
async function conLaHoja(pagina, url, hojas = ['/assets/index-']) {
  const res = await pagina.goto(url, { waitUntil: 'load', timeout: 60000 });
  await pagina.waitForFunction(
    `${JSON.stringify(hojas)}.every((n) => [...document.styleSheets].some((h) => h.href && h.href.indexOf(n) !== -1 && h.cssRules && h.cssRules.length > (n === '/assets/index-' ? 100 : 0)))`,
    null, { timeout: 20000 },
  );
  return res;
}

/**
 * Las hojas que mide una plantilla. Las fichas usan las de FichaDeCurso,
 * leídas del build (scripts/lib/cabecera-de-curso.mjs); sin el hash, para
 * reconocerlas en cualquier build.
 */
async function hojasDe(plantilla) {
  if (!plantilla.hojasDeLaFicha) return ['/assets/index-'];
  const assets = join(DIST, 'assets');
  const archivos = [];
  for (const nombre of (await readdir(assets)).filter((f) => f.endsWith('.js'))) {
    archivos.push({ nombre, codigo: await readFile(join(assets, nombre), 'utf8') });
  }
  const hojas = hojasDeLaFicha(archivos);
  if (!hojas) throw new Error('no encuentro las hojas de FichaDeCurso en dist/assets');
  return hojas.map((h) => h.replace(/-[A-Za-z0-9_-]{6,}\.css$/, '-'));
}

/**
 * Playwright no es dependencia del proyecto: se usa el que tenga la
 * máquina. Se pide con require y no con import('playwright') por dos
 * razones. Vite resuelve los import al cargar este archivo en las
 * pruebas (velocidad.test.js usa conCriticoEnLinea), y donde playwright
 * no estaba instalado la prueba entera dejaba de cargar. Y require
 * también lo encuentra cuando está instalado para toda la máquina
 * (NODE_PATH), cosa que import no hace.
 */
function cargarPlaywright() {
  try {
    return createRequire(import.meta.url)('playwright');
  } catch {
    throw new Error('css-critico --generar necesita playwright: instálalo con «npm i -D playwright»');
  }
}

/** Mide con el navegador y guarda un archivo por plantilla. */
async function generar() {
  if (!existsSync(join(DIST, 'assets'))) throw new Error('falta dist: corre antes «npm run build»');
  const hoja = (await readdir(join(DIST, 'assets'))).find((f) => /^index-.*\.css$/.test(f));
  if (!hoja) throw new Error('no encuentro dist/assets/index-*.css');
  const { chromium } = cargarPlaywright();

  const servidor = await servir();
  const navegador = await chromium.launch({ args: ['--no-sandbox'] });
  const ctx = await navegador.newContext({ viewport: { width: 412, height: 915 }, isMobile: true });
  // La aplicación no se carga: así se mide lo que pinta el HTML, que es lo
  // que Google cronometra. (No se puede apagar JavaScript del todo porque
  // entonces tampoco se podría preguntar por las reglas que encajan.)
  await ctx.route('**/*.js', (ruta) => ruta.abort());

  await mkdir(CRITICOS, { recursive: true });
  // «--solo curso,inicio»: genera solo esas plantillas.
  const solo = process.argv.includes('--solo') ? process.argv[process.argv.indexOf('--solo') + 1].split(',') : null;
  for (const plantilla of PLANTILLAS) {
    if (solo && !solo.includes(plantilla.id)) continue;
    const hojas = await hojasDe(plantilla);
    const ids = new Set();
    let medida = null;
    for (const muestra of plantilla.muestras) {
      const pagina = await ctx.newPage();
      const res = await conLaHoja(pagina, `http://127.0.0.1:${PUERTO}${muestra}`, hojas).catch(() => null);
      if (!res || res.status() !== 200) { console.warn(`  (sin muestra ${muestra})`); await pagina.close(); continue; }
      // Una ficha sin su cabecera (la API la dio sin ella) no sirve de muestra.
      if (plantilla.hojasDeLaFicha && !(await pagina.$('main.pg.cu .u-h h1'))) {
        console.warn(`  (sin cabecera de ficha en ${muestra})`); await pagina.close(); continue;
      }
      const usadas = await pagina.evaluate(`(function(){ var usadas = []; (${RECORRIDO})(${ENCAJA}, ${JSON.stringify(hojas)}); return usadas; })()`);
      for (const id of usadas) ids.add(id);
      medida ||= muestra;
      await pagina.close();
    }
    if (ids.size < MINIMO) throw new Error(`la plantilla ${plantilla.id} solo reunió ${ids.size} reglas: la medición falló`);

    // El texto se copia de una página que tenga cargadas las mismas hojas.
    const pagina = await ctx.newPage();
    await conLaHoja(pagina, `http://127.0.0.1:${PUERTO}${plantilla.hojasDeLaFicha ? medida : '/'}`, hojas);
    const texto = await pagina.evaluate(
      `(function(){ var guardar = new Set(${JSON.stringify([...ids])}); return (${RECORRIDO})(function (id) { return guardar.has(id); }, ${JSON.stringify(hojas)}); })()`,
    );
    await pagina.close();
    await writeFile(join(CRITICOS, `${plantilla.id}.css`), `${CABECERA(plantilla, ids.size)}\n${texto}\n`);
    console.log(`  ${plantilla.id.padEnd(10)} ${String(ids.size).padStart(4)} reglas · ${(texto.length / 1024).toFixed(1)} KB`);
  }

  await ctx.close();
  await navegador.close();
  servidor.close();
}

/** El aviso que encabeza cada archivo generado. */
const CABECERA = (plantilla, reglas) =>
  `/* Generado por scripts/css-critico.mjs --generar. No se edita a mano.\n`
  + `   Plantilla «${plantilla.id}»: ${reglas} reglas, medidas en ${plantilla.muestras.join(', ')}.\n`
  + `   Es el estilo que necesita la primera pantalla; el resto llega después. */`;

/** Incrusta los archivos guardados en el HTML ya compilado. Sin navegador. */
async function aplicar() {
  if (!existsSync(CRITICOS)) {
    console.warn('css-critico: no hay estilos guardados; se deja la hoja como está');
    return;
  }
  const criticos = new Map();
  for (const plantilla of PLANTILLAS) {
    const archivo = join(CRITICOS, `${plantilla.id}.css`);
    if (existsSync(archivo)) criticos.set(plantilla.id, (await readFile(archivo, 'utf8')).trim());
  }
  if (!criticos.size) { console.warn('css-critico: no hay estilos guardados'); return; }

  let tocadas = 0;
  for (const archivo of await paginas()) {
    const rel = relative(DIST, archivo).split('\\').join('/');
    const plantilla = PLANTILLAS.find((p) => p.suyo(rel));
    const html = await readFile(archivo, 'utf8');
    const nuevo = conCriticoEnLinea(html, criticos.get(plantilla.id));
    if (nuevo !== html) { await writeFile(archivo, nuevo); tocadas++; }
  }
  console.log(`CSS crítico en línea en ${tocadas} páginas: la hoja completa ya no frena el primer pintado`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  await (process.argv.includes('--generar') ? generar() : aplicar());
}
