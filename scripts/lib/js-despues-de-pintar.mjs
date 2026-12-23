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
 *  disparadores, el que llegue primero: dos cuadros después de pintar,
 *  el evento «load» y, por si acaso, 4 segundos.
 *
 *  Desde el 23-dic-2026 también pide la hoja de estilos completa, que
 *  scripts/css-critico.mjs deja anunciada en window.hojaEdvanta: la
 *  primera pantalla se pinta con el estilo que ya viene dentro del HTML,
 *  y la hoja entera llega cuando hace falta, sin quitarle ancho de banda
 *  a la imagen principal.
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
    + 'if(window.hojaEdvanta){var l=document.createElement("link");l.rel="stylesheet";l.href=window.hojaEdvanta;document.head.appendChild(l)}'
    + (trozos.length
      ? `${JSON.stringify(trozos)}.forEach(function(u){var p=document.createElement("link");p.rel="modulepreload";p.href=u;p.crossOrigin="";document.head.appendChild(p)});`
      : '')
    + `var s=document.createElement("script");s.type="module";s.crossOrigin="";s.src="${src}";document.head.appendChild(s)}`
    + 'requestAnimationFrame(function(){requestAnimationFrame(function(){setTimeout(c,0)})});'
    + 'addEventListener("load",c);setTimeout(c,4000)})()</script>';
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
