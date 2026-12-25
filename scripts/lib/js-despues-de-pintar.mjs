/**
 * ============================================================
 *  js-despues-de-pintar.mjs — El texto primero, la aplicación después
 *
 *  Core Web Vitals (3-dic-2026): las páginas ya salen con su texto en el
 *  HTML, pero la aplicación (React) competía con la hoja de estilos y la
 *  imagen por la red y, al arrancar, borraba el texto antes de que el
 *  celular alcanzara a pintarlo. Google medía un LCP de más de 2,5 s en
 *  113 artículos.
 *
 *  Este paso (vite.config.js lo aplica al compilar) quita las precargas
 *  de JavaScript y pide la aplicación cuando ya se pintó la página. Tres
 *  disparadores, el que llegue primero: el primer pintado con contenido,
 *  el evento «load» (solo si la pestaña no está a la vista, ver abajo) y,
 *  por si acaso, 4 segundos.
 *
 *  Hasta el 24-dic-2026 el primero era «dos cuadros después», contados
 *  desde el <head>. Medido con Lighthouse en el celular, en la mitad de
 *  las cargas esos dos cuadros pasaban antes de que hubiera texto en
 *  pantalla: la aplicación (más de 300 KB) salía a competir con la
 *  primera letra y la imagen principal, y el LCP de una misma página
 *  saltaba de 1,0 a 1,7 s según la carrera. Ahora se espera a que el
 *  navegador anuncie el primer pintado con contenido (Paint Timing). Donde
 *  no lo anuncia, quedan los dos cuadros de antes.
 *
 *  El evento «load» tampoco se adelanta al primer pintado (24-dic-2026):
 *  en una carga rápida llega antes de que haya nada en pantalla, y con él
 *  las hojas y la aplicación salían antes del texto (Lighthouse las veía
 *  empezar a los 75–115 ms, con el primer pintado a los 107–163 ms). Si la
 *  pestaña está visible y el navegador anuncia el pintado, «load» no hace
 *  nada; en segundo plano o en una precarga (document.visibilityState
 *  distinto de «visible», donde no se pinta) sigue pidiendo la
 *  aplicación, y los 4 segundos quedan de respaldo.
 *
 *  Las páginas que llegan sin contenido (el respaldo de la SPA,
 *  __aplicacion__.html, con <div id="root"></div>: /cuenta, /carrito,
 *  /aula…) no tienen nada que pintar antes de React y no anuncian ningún
 *  pintado: ahí la aplicación se pide en cuanto el HTML termina de leerse
 *  (DOMContentLoaded), sin esperar a nada.
 *
 *  Desde el 23-dic-2026 también pide la hoja de estilos completa, que
 *  scripts/css-critico.mjs deja anunciada en window.hojaEdvanta: la
 *  primera pantalla se pinta con el estilo que ya viene dentro del HTML,
 *  y la hoja entera llega cuando hace falta, sin quitarle ancho de banda
 *  a la imagen principal. window.hojaEdvanta puede ser una lista: las
 *  fichas de curso piden las cuatro hojas que usa la ficha, en el orden
 *  en que las pide la aplicación (scripts/lib/cabecera-de-curso.mjs).
 *
 *  Los avisos de los trozos de JavaScript (modulepreload) salían del
 *  encabezado, donde le quitaban la red a la imagen principal. Desde el
 *  23-dic-2026 vuelven, pero dentro del mismo momento en que se pide la
 *  aplicación: así los trozos compartidos (el arranque, los iconos, la
 *  API) bajan a la vez que el archivo principal y no en una segunda
 *  tanda. En /contigo la segunda tanda costaba unos 270 ms.
 *
 *  La CSP del sitio permite este guion en línea (script-src 'self'
 *  'unsafe-inline', nginx.conf).
 * ============================================================
 */

const MODULO = /<script type="module"[^>]*\ssrc="([^"]+)"[^>]*><\/script>/;

/** El HTML sin precargas y con la aplicación pedida después de pintar. */
export function cargarDespuesDePintar(html) {
  const modulo = MODULO.exec(html);
  if (!modulo) return html;
  const src = modulo[1];
  // Solo rutas propias («/assets/…»); «//otro.sitio» o comillas no se tocan.
  if (!/^\/(?!\/)[A-Za-z0-9._/-]+\.js$/.test(src)) return html;
  // Los trozos que el archivo principal importa, tal como Vite los
  // anunciaba: se piden a la vez que él, no después de leerlo.
  const trozos = [...html.matchAll(/<link rel="modulepreload"[^>]*\shref="([^"]+)"/g)]
    .map((m) => m[1])
    .filter((h) => /^\/(?!\/)[A-Za-z0-9._/-]+\.js$/.test(h) && h !== src);
  const guion = '<script>(function(){var h=0;function c(){if(h)return;h=1;'
    + '[].concat(window.hojaEdvanta||[]).forEach(function(u){var l=document.createElement("link");l.rel="stylesheet";l.href=u;document.head.appendChild(l)});'
    + (trozos.length
      ? `${JSON.stringify(trozos)}.forEach(function(u){var p=document.createElement("link");p.rel="modulepreload";p.href=u;p.crossOrigin="";document.head.appendChild(p)});`
      : '')
    + `var s=document.createElement("script");s.type="module";s.crossOrigin="";s.src="${src}";document.head.appendChild(s)}`
    + 'function d(){setTimeout(c,0)}var P=window.PerformanceObserver,'
    + 'q=P&&P.supportedEntryTypes&&P.supportedEntryTypes.indexOf("paint")>-1;'
    + 'if(q)new P(function(l,o){if(l.getEntriesByName("first-contentful-paint").length){o.disconnect();d()}}).observe({type:"paint",buffered:true});'
    + 'else requestAnimationFrame(function(){requestAnimationFrame(d)});'
    + 'function v(){var r=document.getElementById("root");return!r||!r.firstElementChild}'
    + 'document.addEventListener("DOMContentLoaded",function(){if(v())c()});'
    + 'addEventListener("load",function(){if(!q||document.visibilityState!=="visible"||v())c()});'
    + 'setTimeout(c,4000)})()</script>';
  return html
    .replace(modulo[0], () => guion)
    .replace(/[ \t]*<link rel="modulepreload"[^>]*>\r?\n?/g, '');
}

/** Plugin de Vite: aplica el cambio al index.html ya compilado. */
export function jsDespuesDePintar() {
  return {
    name: 'edvanta-js-despues-de-pintar',
    apply: 'build',
    transformIndexHtml: { order: 'post', handler: (html) => cargarDespuesDePintar(html) },
  };
}
