/**
 * Bloque «HTML propio» (CONTRATO.md, punto 3.3).
 *
 * El HTML no se sanitiza: por eso NUNCA entra al DOM del sitio. Se muestra
 * en un <iframe sandbox> sin `allow-same-origin` con `srcdoc`: no ve la
 * cookie, el almacenamiento ni la página que lo contiene. Si el alto es
 * automático, el documento avisa su alto con postMessage.
 */

export const HTML_SANDBOX = 'allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms';
export const HTML_MAX = 200_000;
export const ALTO_MIN = 80;
export const ALTO_MAX = 4000;
export const ALTO_INICIAL = 240;
export const MENSAJE_ALTO = 'edvanta-html-alto';

/** Alto válido para el iframe (entero entre 80 y 4000) o null. */
export function altoValido(valor) {
  const n = Math.round(Number(valor));
  if (!Number.isFinite(n) || valor === null || valor === '' || valor === undefined) return null;
  return Math.min(ALTO_MAX, Math.max(ALTO_MIN, n));
}

// Script que se añade al documento: mide el alto y lo avisa al padre.
// El padre solo acepta mensajes de la ventana de SU iframe.
const SCRIPT_ALTO = `<script>(function(){var u=0;function m(){var d=document.documentElement,b=document.body;var a=Math.ceil(Math.max(d?d.scrollHeight:0,b?b.scrollHeight:0,b?b.offsetHeight:0));if(a&&a!==u){u=a;parent.postMessage({tipo:'${MENSAJE_ALTO}',alto:a},'*');}}window.addEventListener('load',m);window.addEventListener('resize',m);if(window.ResizeObserver){new ResizeObserver(m).observe(document.documentElement);}setTimeout(m,50);setTimeout(m,600);m();})();</script>`;

const BASE = '<style>html,body{margin:0;padding:0}body{font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:#14233f;line-height:1.6;overflow-wrap:anywhere}img,video,iframe{max-width:100%}</style>';

/**
 * Documento completo para `srcdoc`. Si el HTML ya trae <html>/<body>, el
 * script va antes de </body>; si es un fragmento, se envuelve.
 */
export function srcdocDeHtml(html, { medirAlto = true } = {}) {
  const contenido = String(html ?? '');
  const script = medirAlto ? SCRIPT_ALTO : '';
  if (/<\/body\s*>/i.test(contenido)) {
    return contenido.replace(/<\/body\s*>(?![\s\S]*<\/body\s*>)/i, `${script}</body>`);
  }
  if (/<html[\s>]/i.test(contenido)) return `${contenido}${script}`;
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${BASE}</head><body>${contenido}${script}</body></html>`;
}

/** Lee el mensaje de alto de un iframe (o null si no es de este tipo). */
export function altoDelMensaje(data) {
  let msg = data;
  if (typeof msg === 'string') {
    try { msg = JSON.parse(msg); } catch { return null; }
  }
  if (!msg || typeof msg !== 'object' || msg.tipo !== MENSAJE_ALTO) return null;
  const n = Number(msg.alto);
  return Number.isFinite(n) && n > 0 ? Math.min(ALTO_MAX, Math.max(ALTO_MIN, Math.ceil(n))) : null;
}
