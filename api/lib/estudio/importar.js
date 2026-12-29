/**
 * ============================================================
 *  importar.js — De HTML, Word o Markdown a bloques de Studio
 *
 *    htmlABloques(html)      → [bloques]
 *    markdownABloques(md)    → [bloques]
 *    importarHtml(html) / importarMarkdown(md)
 *                            → { titulo, bloques, fuentes }
 *
 *  Las dos primeras no pierden nada salvo el primer H1, que es el título
 *  de la página. Las otras dos además separan la lista final de fuentes
 *  ([{ cita, url }]) para llevarla a la biblioteca de referencias.
 *
 *  Todo pasa por un árbol mínimo ({ tag, at, hijos } o texto) que solo
 *  escribe las etiquetas permitidas (studio/limpieza.js): el resultado ya
 *  sale limpio, y el servidor vuelve a limpiarlo al guardar.
 *
 *  Markdown funciona en Node y en el navegador; HTML necesita DOMParser
 *  (el navegador o jsdom). No lo importa la API: usa react-markdown, que
 *  es dependencia del sitio.
 * ============================================================
 */
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { anclaDe } from './html.js';
import { enlaceSeguro, medioSeguro, nuevoId, videoDe } from './documento.js';

const CAMBIO = { b: 'strong', i: 'em', del: 's', strike: 's', h1: 'h2', cite: 'em', samp: 'code', kbd: 'code', tfoot: 'tbody' };
const EN_LINEA = new Set(['strong', 'em', 'u', 's', 'code', 'a', 'sup', 'sub', 'mark', 'small', 'abbr', 'br']);
const DE_BLOQUE = new Set(['p', 'pre', 'blockquote', 'ul', 'ol', 'li', 'h2', 'h3', 'h4', 'h5', 'h6', 'dl', 'dt', 'dd', 'table', 'caption', 'thead', 'tbody', 'tr', 'th', 'td']);
const FUERA = new Set(['script', 'style', 'head', 'meta', 'link', 'title', 'template', 'noscript', 'svg', 'math', 'object', 'embed', 'form', 'input', 'button', 'select', 'textarea', 'nav', 'o:p', 'canvas']);
const ATRIBUTOS = { ol: ['start'], th: ['scope', 'colspan', 'rowspan'], td: ['colspan', 'rowspan'], abbr: ['title'] };

const escTexto = (t) => String(t).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const escAtributo = (t) => escTexto(t).replaceAll('"', '&quot;');
const esTexto = (n) => typeof n === 'string';

// ── Al árbol mínimo ─────────────────────────────────────────
function deDom(nodo) {
  if (nodo.nodeType === 3) return nodo.nodeValue.replace(/\u00a0/g, ' ').replace(/[ \t\r\n]+/g, ' ');
  if (nodo.nodeType !== 1) return null;
  let tag = nodo.nodeName.toLowerCase();
  if (FUERA.has(tag)) return null;
  const at = Object.fromEntries([...nodo.attributes].map((a) => [a.name.toLowerCase(), a.value]));
  const estilo = at.style || '';
  const hijos = tag === 'pre' ? [{ tag: 'code', at: {}, hijos: [nodo.textContent] }] : [...nodo.childNodes].map(deDom).filter((x) => x !== null);
  // Google Docs envuelve todo en <b style="font-weight:normal"> y marca con estilos.
  if ((tag === 'b' || tag === 'strong') && /font-weight:\s*(normal|400)/i.test(estilo)) tag = 'span';
  if (tag === 'span') {
    let dentro = { tag: 'span', at: {}, hijos };
    if (/font-weight:\s*(bold|[6-9]00)/i.test(estilo)) dentro = { tag: 'strong', at: {}, hijos: [dentro] };
    if (/font-style:\s*italic/i.test(estilo)) dentro = { tag: 'em', at: {}, hijos: [dentro] };
    if (/vertical-align:\s*super/i.test(estilo)) dentro = { tag: 'sup', at: {}, hijos: [dentro] };
    if (/vertical-align:\s*sub\b/i.test(estilo)) dentro = { tag: 'sub', at: {}, hijos: [dentro] };
    return dentro;
  }
  // Word pega sus listas como párrafos con la viñeta escrita.
  if (tag === 'p' && /MsoList/i.test(at.class || '')) {
    const n = { tag: 'li', at: {}, hijos };
    const vieta = /^\s*(?:([·•o§▪–-])|(\d+|[a-z])[.)])\s+/i.exec(textoDe(n));
    if (vieta) { quitarPrefijo(n, vieta[0]); return { tag: vieta[2] ? 'ol' : 'ul', at: {}, hijos: [n], suelta: true }; }
  }
  return { tag, at, hijos };
}
/** Quita `prefijo` del principio del texto de un nodo (la viñeta de Word). */
function quitarPrefijo(nodo, prefijo) {
  let falta = prefijo;
  const ver = (n) => {
    for (let i = 0; i < n.hijos.length && falta; i += 1) {
      const h = n.hijos[i];
      if (!esTexto(h)) { ver(h); continue; }
      let k = 0;
      while (k < h.length && k < falta.length && h[k] === falta[k]) k += 1;
      n.hijos[i] = h.slice(k); falta = falta.slice(k);
      if (n.hijos[i]) return;
    }
  };
  ver(nodo);
}

/** Los elementos de react-markdown son un árbol: se recorre sin dibujarlo. */
function deReact(el) {
  if (el === null || el === undefined || typeof el === 'boolean') return [];
  if (typeof el === 'string' || typeof el === 'number') return [String(el)];
  if (Array.isArray(el)) return el.flatMap(deReact);
  const { children, className, style, node, ...at } = el.props || {};
  const hijos = deReact(children);
  if (typeof el.type !== 'string') return hijos;
  return [{ tag: el.type, at, hijos }];
}

// ── Escribir HTML permitido ─────────────────────────────────
export const textoDe = (n) => (esTexto(n) ? n : n.tag === 'br' ? ' ' : n.hijos.map((h) => textoDe(h) + (!esTexto(h) && (DE_BLOQUE.has(h.tag) || h.tag === 'div') ? ' ' : '')).join(''));
const plano = (n) => textoDe(n).replace(/\s+/g, ' ').trim();

/** Un ancla del texto usa la misma forma que los encabezados publicados. */
const enlaceDe = (h) => {
  if (!String(h || '').startsWith('#')) return enlaceSeguro(h);
  let t = h.slice(1);
  try { t = decodeURIComponent(t); } catch { /* ya venía sin codificar */ }
  return anclaDe(t) ? `#${anclaDe(t)}` : '';
};

function aHtml(n) {
  if (esTexto(n)) return escTexto(n);
  const tag = CAMBIO[n.tag] || n.tag;
  if (tag === 'br' || tag === 'hr') return `<${tag}>`;
  if (tag === 'img') return n.at.alt ? escTexto(n.at.alt) : '';
  const dentro = n.hijos.map(aHtml).join('');
  if (tag === 'a') {
    const href = enlaceDe(n.at.href);
    if (!href || !dentro.trim()) return dentro;
    return `<a href="${escAtributo(href)}"${/^https?:/i.test(href) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${dentro}</a>`;
  }
  if (!EN_LINEA.has(tag) && !DE_BLOQUE.has(tag)) return dentro;
  if (EN_LINEA.has(tag) && !dentro.trim()) return dentro;
  const at = (ATRIBUTOS[tag] || []).filter((k) => n.at[k] ?? n.at[k === 'colspan' ? 'colSpan' : k === 'rowspan' ? 'rowSpan' : k]).map((k) => ` ${k}="${escAtributo(n.at[k] ?? n.at[k === 'colspan' ? 'colSpan' : 'rowSpan'])}"`).join('');
  return `<${tag}${at}>${dentro}</${tag}>`;
}

const buscar = (n, tag, salida = []) => {
  if (esTexto(n)) return salida;
  if (n.tag === tag) salida.push(n);
  n.hijos.forEach((h) => buscar(h, tag, salida));
  return salida;
};

// ── A bloques ───────────────────────────────────────────────
const bloque = (tipo, datos) => ({ id: nuevoId(), tipo, datos });
const imagenDe = (n) => bloque('imagen', { src: medioSeguro(n.at.src), alt: String(n.at.alt || '').slice(0, 300), pie: String(n.at.title || '').slice(0, 400) });

/** La tabla editable guarda texto; una con enlaces o celdas unidas se queda como HTML para no perderlos. */
function tablaDe(n, titulo = '') {
  const filas = buscar(n, 'tr').map((f) => f.hijos.filter((c) => c.tag === 'td' || c.tag === 'th'));
  const ancho = Math.max(0, ...filas.map((f) => f.length));
  const leyenda = buscar(n, 'caption')[0];
  const compleja = ancho < 2 || ancho > 10 || filas.length < 2 || filas.length > 81 || buscar(n, 'a').length > 0 || buscar(n, 'img').length > 0
    || filas.flat().some((c) => (c.at.colspan || c.at.colSpan || 1) > 1 || (c.at.rowspan || c.at.rowSpan || 1) > 1 || plano(c).length > 1500);
  if (compleja) return null;
  const [cab, ...resto] = filas;
  const celdas = (f) => Array.from({ length: ancho }, (_, i) => (f[i] ? plano(f[i]) : ''));
  return bloque('tabla', { titulo: (titulo || (leyenda ? plano(leyenda) : '')).slice(0, 200), columnas: celdas(cab).map((t) => t.slice(0, 160)), filas: resto.map(celdas), fuente: '' });
}

function arbolABloques(raiz) {
  const bloques = [];
  let html = '';
  let linea = [];
  const cerrarLinea = () => {
    const t = linea.map(aHtml).join('').trim();
    if (t.replace(/<br>/g, '').trim()) html += `<p>${t}</p>`;
    linea = [];
  };
  const cerrar = () => { cerrarLinea(); if (html) bloques.push(bloque('texto', { html })); html = ''; };
  const agregar = (b) => { cerrar(); bloques.push(b); };
  const suelta = { tag: null };

  const ver = (n) => {
    if (esTexto(n)) { if (n.trim() || linea.length) linea.push(n); return; }
    const tag = CAMBIO[n.tag] || n.tag;
    if (n.suelta) {
      cerrarLinea();
      const cierre = `</${n.tag}>`;
      if (suelta.tag === n.tag && html.endsWith(cierre)) html = html.slice(0, -cierre.length) + aHtml(n.hijos[0]) + cierre;
      else html += `<${n.tag}>${aHtml(n.hijos[0])}${cierre}`;
      suelta.tag = n.tag;
      return;
    }
    if (n.tag !== 'br') suelta.tag = null;
    if (/^h[1-6]$/.test(n.tag)) {
      const t = plano(n);
      buscar(n, 'img').forEach((i) => agregar(imagenDe(i)));
      if (!t) return;
      if (t.length <= 200) agregar(bloque('encabezado', { texto: t, nivel: tag[1] })); else { cerrarLinea(); html += aHtml(n); }
      return;
    }
    if (tag === 'hr') { agregar(bloque('separador', {})); return; }
    if (tag === 'img') { agregar(imagenDe(n)); return; }
    if (tag === 'iframe' || tag === 'video') {
      const v = videoDe(n.at.src);
      if (v) agregar(bloque('video', { titulo: String(n.at.title || 'Video').slice(0, 200), url: v.proveedor === 'youtube' ? `https://www.youtube.com/watch?v=${v.id}` : `https://vimeo.com/${v.id}`, transcripcion: '' }));
      return;
    }
    if (tag === 'table') {
      const t = tablaDe(n);
      if (t) agregar(t); else { cerrarLinea(); html += aHtml(n); }
      return;
    }
    if (tag === 'details') {
      const s = n.hijos.find((h) => h.tag === 'summary');
      const item = { titulo: s ? plano(s).slice(0, 200) : 'Más información', html: arbolAHtml(n.hijos.filter((h) => h !== s)) };
      cerrar();
      const previo = bloques[bloques.length - 1];
      if (previo?.tipo === 'acordeon' && previo.datos.items.length < 30) previo.datos.items.push(item);
      else bloques.push(bloque('acordeon', { titulo: '', items: [item] }));
      return;
    }
    if (tag === 'figure') {
      const pie = n.hijos.find((h) => h.tag === 'figcaption');
      const antes = bloques.length;
      cerrar();
      n.hijos.filter((h) => h !== pie).forEach(ver);
      cerrar();
      const hecho = bloques.slice(antes).find((b) => b.tipo === 'imagen' || b.tipo === 'tabla');
      if (pie && hecho) hecho.datos[hecho.tipo === 'imagen' ? 'pie' : 'titulo'] = plano(pie).slice(0, hecho.tipo === 'imagen' ? 400 : 200);
      else if (pie) html += `<p>${aHtml(pie)}</p>`;
      return;
    }
    if (tag === 'p') {
      cerrarLinea();
      n.hijos.forEach((h) => { if (!esTexto(h) && h.tag === 'img') agregar(imagenDe(h)); else if (!esTexto(h) && buscar(h, 'img').length) { linea.push(h); const im = buscar(h, 'img'); cerrarLinea(); im.forEach((i) => agregar(imagenDe(i))); } else linea.push(h); });
      cerrarLinea();
      return;
    }
    if (tag === 'li') { ver({ tag: 'ul', at: {}, hijos: [n] }); return; }
    if (DE_BLOQUE.has(tag)) {
      cerrarLinea();
      const t = aHtml({ ...n, hijos: ['ul', 'ol', 'dl'].includes(tag) ? n.hijos.filter((h) => !esTexto(h)) : n.hijos });
      if (plano(n)) html += t;
      buscar(n, 'img').forEach((i) => agregar(imagenDe(i)));
      return;
    }
    if (EN_LINEA.has(tag)) { linea.push(n); return; }
    // div, section, article, span…: su contenido, sin la caja.
    const caja = tag !== 'span' && tag !== 'label' && tag !== 'font';
    if (caja) cerrarLinea();
    n.hijos.forEach(ver);
    if (caja) cerrarLinea();
  };
  raiz.forEach(ver);
  cerrar();
  return bloques;
}
/** Un trozo como HTML de un campo con formato. */
function arbolAHtml(nodos) {
  return arbolABloques(nodos).map((b) => (b.tipo === 'texto' ? b.datos.html : b.tipo === 'encabezado' ? `<h${b.datos.nivel}>${escTexto(b.datos.texto)}</h${b.datos.nivel}>`
    : b.tipo === 'tabla' ? `<table><thead><tr>${b.datos.columnas.map((c) => `<th>${escTexto(c)}</th>`).join('')}</tr></thead><tbody>${b.datos.filas.map((f) => `<tr>${f.map((c) => `<td>${escTexto(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`
      : b.tipo === 'separador' ? '<hr>' : '')).join('');
}

const arbolDeHtml = (html) => {
  if (typeof DOMParser === 'undefined') throw new Error('Convertir HTML necesita un navegador.');
  return [...new DOMParser().parseFromString(String(html || ''), 'text/html').body.childNodes].map(deDom).filter((x) => x !== null);
};
const arbolDeMarkdown = (md) => deReact(Markdown({ children: String(md || '').replace(/^---\n[\s\S]*?\n---\n/, ''), remarkPlugins: [remarkGfm], skipHtml: true }));

// ── Título y fuentes ────────────────────────────────────────
const CAJA = new Set(['div', 'section', 'article', 'main', 'body', 'span']);
/** Saca el primer H1 si va antes de cualquier otro encabezado. */
function sinTitulo(raiz) {
  let titulo = '';
  let listo = false;
  const ver = (nodos) => nodos.flatMap((n) => {
    if (listo || esTexto(n)) return [n];
    if (n.tag === 'h1') { titulo = plano(n); listo = true; return []; }
    if (/^h[2-6]$/.test(n.tag)) { listo = true; return [n]; }
    return CAJA.has(n.tag) ? [{ ...n, hijos: ver(n.hijos) }] : [n];
  });
  const arbol = ver(raiz);
  return { titulo, arbol };
}

const ES_FUENTES = /^(\d+\.?\s*)?(fuentes|referencias|bibliograf[ií]a)( (primarias|principales|consultadas|bibliogr[aá]ficas|y lecturas|y recursos))?:?$/i;
function separarFuentes(nodos) {
  // Un solo contenedor (Word, una página completa) se abre para ver sus secciones.
  let lista = nodos;
  while (lista.filter((n) => !esTexto(n) || n.trim()).length === 1) {
    const unico = lista.find((n) => !esTexto(n));
    if (!unico || !CAJA.has(unico.tag)) break;
    lista = unico.hijos;
  }
  const i = lista.findLastIndex((n) => !esTexto(n) && /^h[1-6]$/.test(n.tag) && ES_FUENTES.test(plano(n)));
  if (i < 0) return { cuerpo: lista, fuentes: [] };
  let fin = i + 1;
  const fuentes = [];
  const fuente = (n) => {
    const a = buscar(n, 'a')[0];
    const cita = plano(n).replace(/^\[?\d{1,3}[\].)]\s*/, '');
    const url = [a?.at.href, /https?:\/\/[^\s<>"]+/.exec(cita)?.[0].replace(/[.,;)]+$/, '')].map(enlaceSeguro).find((u) => /^https?:/i.test(u)) || '';
    if (cita) fuentes.push({ cita: cita.slice(0, 2000), url });
  };
  for (; fin < lista.length; fin += 1) {
    const n = lista[fin];
    if (esTexto(n) && !n.trim()) continue;
    if (n.tag === 'ol' || n.tag === 'ul') n.hijos.filter((h) => h.tag === 'li').forEach(fuente);
    else if (n.tag === 'p' && /^\[?\d{1,3}[\].)]\s/.test(plano(n))) fuente(n);
    else break;
  }
  if (!fuentes.length) return { cuerpo: lista, fuentes: [] };
  return { cuerpo: [...lista.slice(0, i), ...lista.slice(fin)], fuentes };
}

export const htmlABloques = (html) => arbolABloques(sinTitulo(arbolDeHtml(html)).arbol);
export const markdownABloques = (md) => arbolABloques(sinTitulo(arbolDeMarkdown(md)).arbol);

const importar = (raiz) => {
  const { titulo, arbol } = sinTitulo(raiz);
  const { cuerpo, fuentes } = separarFuentes(arbol);
  return { titulo, bloques: arbolABloques(cuerpo), fuentes };
};
export const importarHtml = (html) => importar(arbolDeHtml(html));
export const importarMarkdown = (md) => importar(arbolDeMarkdown(md));
