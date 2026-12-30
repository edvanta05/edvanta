/**
 * ============================================================
 *  cabecera-de-curso.mjs — La ficha de curso llega dibujada desde el HTML
 *
 *  PageSpeed, 24-dic-2026 (celular): LCP de 2,3 s en las fichas de BPM y
 *  de diabetes, contra 1,2–1,5 s en el inicio y los artículos. La API
 *  arma la ficha como texto simple (main > .ed-prose con un h1 sin
 *  estilo) y la aplicación, al montar, cambiaba la primera pantalla
 *  entera por el encabezado del sitio y el héroe del curso. Hasta ese
 *  momento (2,5 a 5 s en una red 4G) la página no era la del curso, y en
 *  el escritorio la foto del héroe, que es lo más grande de la pantalla,
 *  solo existía después de ese cambio.
 *
 *  Este paso corre al guardar las fichas que vienen de la API
 *  (scripts/prerenderizar-desde-api.mjs). Para cada una:
 *
 *  1. Dibuja la parte de arriba con la ficha de verdad
 *     (src/ssr/cabeceraDeCurso.jsx): el encabezado del sitio, el héroe y
 *     la tira de datos, con la misma ficha que la API dejó en
 *     <script id="datos-iniciales">. Es el primer renderizado de React,
 *     no una copia: al montar, la aplicación pinta lo mismo en el mismo
 *     sitio. Debajo sigue el texto de la API, sin su miga y sin su h1
 *     (queda uno solo, el del héroe).
 *  2. Cambia el estilo crítico en línea por el de las fichas
 *     (src/styles/critico/curso.css), que sí trae el héroe. El que traía
 *     la API es el de la plantilla general, sin las reglas de
 *     edvanta-curso.css, que la aplicación pide aparte.
 *  3. Deja que el guion de carga pida, ya pintada la página, las cuatro
 *     hojas que usa la ficha, en el orden en que las pide la aplicación.
 *  4. Aplica Inter y Manrope cuando la aplicación ya pintó la ficha, no
 *     antes. En el celular lo más grande de la primera pantalla es texto
 *     (el resumen del héroe), y el navegador anota un LCP nuevo si un
 *     elemento nuevo es más grande que el anterior, aunque sea por un
 *     píxel. El texto del HTML sale con la letra de respaldo (en Android,
 *     Roboto: no tiene Arial, que es en la que se apoyan 'Inter Fallback'
 *     y 'Manrope Fallback' de src/index.css); si al montar React la fuente
 *     ya había llegado, su copia del mismo párrafo medía un poco más y el
 *     LCP pasaba del primer pintado (0,8 s) al montaje (2,8 s), medido el
 *     24-dic-2026 en un celular simulado. Con la fuente después del
 *     montaje, las dos copias salen con la misma letra y el cambio a
 *     Inter ocurre sobre el nodo de React, que ya no cuenta como nuevo.
 *     Siguen siendo las mismas fuentes locales con font-display:swap.
 *     Los archivos se bajan temprano, cuando ya llegó el código de la
 *     aplicación, con prioridad baja; al pintar React la ficha se
 *     aplican las dos de una vez (FontFace), con un solo recálculo de la
 *     página. Antes se pedían al montar y cada paso (las reglas, Inter,
 *     Manrope) volvía a medir la ficha entera: en un celular lento eran
 *     hasta tres tareas de 50–220 ms y la letra llegaba a los ~6 s
 *     (25-dic-2026). Si la aplicación no llega a pintar la ficha, se
 *     aplican igual a los 8 s; sin JavaScript, desde el principio
 *     (<noscript>); si algo falla al bajarlas, como antes (<style>).
 *
 *  La foto del héroe va sin prioridad alta: en el celular queda debajo
 *  del texto (column-reverse), fuera de la primera pantalla (a 938–964 px
 *  de alto entre 360 y 412 px de ancho). Si la API ya escribió su
 *  precarga para pantallas anchas (precargaDeFotoDeCurso), la etiqueta
 *  lleva fetchpriority="low": Chrome le daba prioridad media por ser de
 *  las primeras imágenes de la página, y en el escritorio la sigue
 *  subiendo esa precarga, que es la que pide el archivo (24-dic-2026).
 *
 *  No hay hidratación: main.jsx sigue montando con createRoot. Si algo
 *  no sale como se espera, la página se guarda como la dio la API.
 *  Lo vigila src/__tests__/cabecera-de-curso.test.jsx.
 * ============================================================
 */

import path from 'node:path';

const RAIZ = path.resolve(new URL('../..', import.meta.url).pathname);

/** El cuerpo que arma la API (api/lib/html-de-ficha.js, cuerpoDeCurso). */
const RAIZ_DE_LA_API = '<div id="root"><main class="mx-auto max-w-3xl px-4 py-10"><div class="ed-prose">';
const CIERRE_DE_LA_API = '</div></main></div>';
const MIGA_DE_LA_API = /^<nav aria-label="Ruta de navegación">[\s\S]*?<\/nav>/;
const H1_DE_LA_API = /^<h1>[\s\S]*?<\/h1>/;
const PARRAFO = /^<p>([\s\S]*?)<\/p>/;

/** El estilo crítico en línea y la hoja que pide después (scripts/css-critico.mjs). */
const CRITICO = /<style id="critico">[\s\S]*?<\/style><script>window\.hojaEdvanta=[^<]*<\/script><noscript>[\s\S]*?<\/noscript>/;
/** El guion que pide la aplicación ya pintada la página (scripts/lib/js-despues-de-pintar.mjs). */
export const CARGADOR = /<script>\(function\(\)\{var h=0;[\s\S]*?\}\)\(\)<\/script>/;

const DATOS = /<script type="application\/json" id="datos-iniciales">([\s\S]*?)<\/script>/;

/** Las fuentes del sitio en línea (index.html): Inter y Manrope, font-display:swap. */
export const FUENTES = /<style>\s*(@font-face\{font-family:'Inter';[^}]*\}\s*@font-face\{font-family:'Manrope';[^}]*\})\s*<\/style>/;

/**
 * Las reglas @font-face de `css` como datos para FontFace:
 * [{ f: familia, u: archivo, w: peso, s: estilo, d: display, r?: unicode-range }].
 * null si alguna no se entiende (entonces se aplican como hoja, sin más).
 */
export function carasDeFuentes(css) {
  const caras = [];
  for (const [, cuerpo] of String(css).matchAll(/@font-face\s*\{([^}]*)\}/g)) {
    const valor = (nombre) => (new RegExp(`(?:^|;)\\s*${nombre}\\s*:\\s*([^;]+)`).exec(cuerpo) || [])[1]?.trim();
    const f = valor('font-family')?.replace(/^['"]|['"]$/g, '');
    const fuentes = valor('src') || '';
    const u = /url\(\s*['"]?([^'")\s]+)['"]?\s*\)/.exec(fuentes)?.[1];
    // Una sola fuente local en woff2: es lo que escribe index.html.
    if (!f || !u || (fuentes.match(/url\(/g) || []).length !== 1 || /local\(/.test(fuentes)) return null;
    const cara = { f, u, w: valor('font-weight') || 'normal', s: valor('font-style') || 'normal', d: valor('font-display') || 'swap' };
    const r = valor('unicode-range');
    if (r) cara.r = r;
    caras.push(cara);
  }
  return caras.length ? caras : null;
}

/**
 * Las mismas fuentes, aplicadas cuando la ficha de React está en pantalla
 * (su barra de secciones, .u-b, no está en el HTML), tras su primer
 * pintado. Los archivos se bajan antes, con prioridad baja, en cuanto
 * llega el código de la aplicación (index-*.js), que el guion de carga
 * pide ya pintada la página: desde ahí la red queda casi quieta mientras
 * se piden, uno tras otro, los trozos de la ficha. Bajarlas justo después
 * del primer pintado retrasaba ~260 ms la aplicación y ~170 ms la ficha en
 * un celular lento (25-dic-2026). El evento load solo vale sin Resource
 * Timing: en una carga rápida llega antes del primer pintado, y Lighthouse
 * contaba las fuentes en el camino del LCP (1,0 → 1,4 s simulado). Ver el
 * punto 4 arriba.
 */
export function fuentesDespuesDeLaFicha(css) {
  const caras = carasDeFuentes(css);
  return `<script>(function(){var c=${JSON.stringify(css)},k=${JSON.stringify(caras)},h=0,o,b=null,F=window.FontFace,D=document.fonts;`
    + 'function e(){var s=document.createElement("style");s.id="fuentes";s.textContent=c;document.head.appendChild(s)}'
    + 'function g(){if(b||!k)return;try{b=Promise.all(k.map(function(x){return fetch(x.u,{priority:"low"}).then(function(r){if(!r.ok)throw r.status;return r.arrayBuffer()})}))}catch(z){b=Promise.reject(z)}b.catch(function(){})}'
    + 'function f(){if(h)return;h=1;if(o)o.disconnect();if(!k||!F||!D||!window.fetch){e();return}g();'
    + 'b.then(function(d){var a=k.map(function(x,i){var p={weight:x.w,style:x.s,display:x.d};if(x.r)p.unicodeRange=x.r;return new F(x.f,d[i],p)});'
    + 'return Promise.all(a.map(function(x){return x.load()})).then(function(){a.forEach(function(x){D.add(x)})})}).catch(e)}'
    + 'if(k&&F&&D&&window.fetch){var P=window.PerformanceObserver,R=/\\/assets\\/index-[^\\/]*\\.js(\\?|$)/,t=function(){setTimeout(g,0)};'
    + 'if(P&&P.supportedEntryTypes&&P.supportedEntryTypes.indexOf("resource")>-1)new P(function(l,q){if(l.getEntries().some(function(x){return R.test(x.name)})){q.disconnect();t()}}).observe({type:"resource",buffered:true});'
    + 'else addEventListener("load",t)}'
    + 'if(window.MutationObserver){o=new MutationObserver(function(){if(document.querySelector("main.pg.cu .u-b")){o.disconnect();requestAnimationFrame(function(){setTimeout(f,0)})}});'
    + 'o.observe(document.documentElement,{childList:true,subtree:true})}'
    + 'setTimeout(f,8000)})()</script>'
    + `<noscript><style>${css}</style></noscript>`;
}

/** El texto de un fragmento HTML, para comparar lo que escriben la API y React. */
export function textoDe(html) {
  return String(html)
    .replace(/<[^>]+>/g, '')
    .replace(/&(#x27|#39|apos);/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

/** La ficha que la API dejó en la página, o null. */
export function datosDeLaPagina(html) {
  const m = DATOS.exec(html);
  if (!m) return null;
  try {
    const datos = JSON.parse(m[1]);
    return datos?.tipo === 'ficha' && datos.data ? datos : null;
  } catch {
    return null;
  }
}

/**
 * La foto del héroe sin prioridad alta, y con prioridad baja si `html`
 * trae su precarga para pantallas anchas (ver arriba). React la vuelve a
 * poner al montar, cuando ya está en caché o pedida.
 */
export function prioridadDeLaFoto(cabecera, html = '') {
  const sin = cabecera.replace(/(<img class="ph"[^>]*?) fetchpriority="high"/, '$1');
  const foto = /<img class="ph"[^>]*?\ssrc="([^"]+)"/.exec(sin);
  if (!foto) return sin;
  const precargada = [...String(html).matchAll(/<link rel="preload" as="image"[^>]*>/g)]
    .some(([l]) => l.includes(` href="${foto[1]}"`) && / media="not all and \(max-width: ?\d+px\)"/.test(l) && l.includes('fetchpriority="high"'));
  return precargada ? sin.replace('<img class="ph"', '<img class="ph" fetchpriority="low"') : sin;
}

/**
 * La página de la API con la cabecera de la ficha. `cabecera` es lo que
 * devuelve cabeceraDeFicha (abierto hasta antes de la barra de
 * secciones); `critico`, el estilo de las fichas; `hojas`, las hojas de
 * la ficha en su orden; `cargador`, el guion de carga de este build.
 * Devuelve null si la página no tiene la forma esperada.
 */
export function conCabeceraDeCurso(html, { cabecera, critico, hojas, cargador }) {
  if (!cabecera || !critico || !hojas?.length || !cargador) return null;
  const inicio = html.indexOf(RAIZ_DE_LA_API);
  if (inicio < 0 || html.indexOf(RAIZ_DE_LA_API, inicio + 1) >= 0) return null;
  const desde = inicio + RAIZ_DE_LA_API.length;
  const fin = html.indexOf(CIERRE_DE_LA_API, desde);
  if (fin < 0) return null;

  // El texto de la API, sin lo que ya dice el héroe: la miga, el h1 y,
  // si es el mismo, el resumen.
  let prosa = html.slice(desde, fin);
  if (!MIGA_DE_LA_API.test(prosa)) return null;
  prosa = prosa.replace(MIGA_DE_LA_API, '');
  if (!H1_DE_LA_API.test(prosa)) return null;
  prosa = prosa.replace(H1_DE_LA_API, '');
  const lead = (/<p class="ld">([\s\S]*?)<\/p>/.exec(cabecera) || [])[1];
  const primero = PARRAFO.exec(prosa);
  if (primero && lead && textoDe(primero[1]) === textoDe(lead)) prosa = prosa.slice(primero[0].length);
  if (/<h1\b/.test(prosa)) return null;

  const raiz = `<div id="root">${prioridadDeLaFoto(cabecera, html.slice(0, html.indexOf('</head>')))}`
    + `<div class="mx-auto max-w-3xl px-4 py-10"><div class="ed-prose">${prosa}</div></div>`
    + '</main></div></div></div>';

  const fuentes = FUENTES.exec(html);
  if (!CRITICO.test(html) || !CARGADOR.test(html) || !fuentes) return null;
  const estilo = `<style id="critico">${critico}</style>`
    + `<script>window.hojaEdvanta=${JSON.stringify(hojas)}</script>`
    + `<noscript>${hojas.map((h) => `<link rel="stylesheet" href="${h}">`).join('')}</noscript>`;

  return html.slice(0, inicio)
    .replace(CRITICO, () => estilo)
    .replace(CARGADOR, () => cargador)
    .replace(FUENTES, () => fuentesDespuesDeLaFicha(fuentes[1].replace(/\s*\n\s*/g, '')))
    + raiz
    + html.slice(fin + CIERRE_DE_LA_API.length);
}

/**
 * Las hojas que pide la aplicación para la ficha, en su orden: las que
 * Vite enlaza al importar FichaDeCurso desde PaginaPublica, que es la
 * ruta de /curso-… (index, instituciones, edvanta-curso,
 * BotonesDeCompra). Se leen del build, del mismo lugar donde las lee el
 * navegador. `archivos`: [{ nombre, codigo }] de dist/assets. null si no
 * se encuentran.
 */
export function hojasDeLaFicha(archivos) {
  const desde = (a) => (a.nombre.startsWith('PaginaPublica-') ? 0 : 1);
  for (const { codigo } of [...archivos].sort((a, b) => desde(a) - desde(b))) {
    const llamada = codigo.indexOf('import(`./FichaDeCurso-');
    if (llamada < 0) continue;
    const lista = /m\.f\|\|\(m\.f=(\[[^\]]*\])/.exec(codigo);
    const indices = /__vite__mapDeps\(\[([\d,]+)\]\)/.exec(codigo.slice(llamada));
    if (!lista || !indices) continue;
    let todos;
    try { todos = JSON.parse(lista[1]); } catch { continue; }
    const hojas = indices[1].split(',').map((i) => todos[Number(i)]).filter((a) => typeof a === 'string' && a.endsWith('.css'));
    // El archivo principal no se nombra a sí mismo: su hoja ya está pedida.
    if (hojas.length && /^assets\/index-[^/]+\.css$/.test(hojas[0])) return hojas.map((a) => `/${a}`);
  }
  return null;
}

/**
 * Un documento de navegador (jsdom) como global, para que los módulos
 * de la aplicación se carguen y la ficha lea #datos-iniciales como en el
 * navegador. Devuelve cómo dejar todo como estaba.
 */
async function conDocumento() {
  const { JSDOM } = await import('jsdom');
  const dom = new JSDOM('<!DOCTYPE html><html lang="es-CO"><head></head><body><div id="root"></div></body></html>', {
    url: 'https://edvanta.co/',
    pretendToBeVisual: true,
  });
  const w = dom.window;
  const globales = {
    window: w, self: w, document: w.document, navigator: w.navigator, location: w.location,
    localStorage: w.localStorage, sessionStorage: w.sessionStorage, history: w.history,
    HTMLElement: w.HTMLElement, Element: w.Element, Node: w.Node, Event: w.Event, CustomEvent: w.CustomEvent,
    getComputedStyle: w.getComputedStyle.bind(w),
    requestAnimationFrame: w.requestAnimationFrame.bind(w), cancelAnimationFrame: w.cancelAnimationFrame.bind(w),
  };
  w.matchMedia ||= () => ({ matches: false, media: '', addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
  const antes = {};
  for (const [k, v] of Object.entries(globales)) {
    antes[k] = Object.getOwnPropertyDescriptor(globalThis, k);
    Object.defineProperty(globalThis, k, { value: v, configurable: true, writable: true });
  }
  return {
    documento: w.document,
    restaurar() {
      for (const [k, d] of Object.entries(antes)) {
        if (d) Object.defineProperty(globalThis, k, d); else delete globalThis[k];
      }
      w.close();
    },
  };
}

/**
 * Prepara el dibujo de cabeceras: carga src/ssr/cabeceraDeCurso.jsx con
 * Vite (el mismo código que compila el build, sin escribir archivos).
 * `cabecera(datos)` devuelve la cabecera de esa ficha o null.
 */
export async function crearCabeceras({ raiz = RAIZ } = {}) {
  const { documento, restaurar } = await conDocumento();
  const nodeEnv = process.env.NODE_ENV;
  process.env.NODE_ENV = 'production';
  let vite;
  try {
    const { createServer } = await import('vite');
    const { default: react } = await import('@vitejs/plugin-react');
    vite = await createServer({
      root: raiz,
      configFile: false,
      mode: 'production',
      logLevel: 'error',
      appType: 'custom',
      plugins: [react()],
      server: { middlewareMode: true, hmr: false, ws: false, watch: null },
      optimizeDeps: { noDiscovery: true, include: [] },
    });
    const modulo = await vite.ssrLoadModule('/src/ssr/cabeceraDeCurso.jsx');
    return {
      cabecera(datos) {
        const slug = String(datos?.ref || '');
        if (!/^curso-[a-z0-9-]+$/.test(slug)) return null;
        documento.getElementById('datos-iniciales')?.remove();
        const s = documento.createElement('script');
        s.type = 'application/json';
        s.id = 'datos-iniciales';
        s.textContent = JSON.stringify(datos);
        documento.body.appendChild(s);
        try {
          return modulo.cabeceraDeCurso(slug);
        } catch {
          return null;
        }
      },
      async cerrar() {
        await vite.close();
        restaurar();
        if (nodeEnv === undefined) delete process.env.NODE_ENV; else process.env.NODE_ENV = nodeEnv;
      },
    };
  } catch (e) {
    if (vite) await vite.close();
    restaurar();
    if (nodeEnv === undefined) delete process.env.NODE_ENV; else process.env.NODE_ENV = nodeEnv;
    throw e;
  }
}
