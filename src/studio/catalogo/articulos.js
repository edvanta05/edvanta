/**
 * Los artículos del sitio (public/articulos/**.md) para Edvanta Studio.
 *
 * El .md se convierte en el navegador y se compara con el original: si se
 * perdiera una palabra, un enlace o una imagen, no se trae y se dice qué
 * pasó. Un artículo clínico no se degrada en silencio.
 */
import { limpiarMarkdown, slugify } from '../../lib/articulos/markdown.js';
import { importarMarkdown, markdownABloques } from '../../../api/lib/estudio/importar.js';
import { nuevoId, textosDeDocumento } from '../../../api/lib/estudio/documento.js';

const AUDIENCIA = { pacientes: 'paciente', profesionales: 'profesional' };

const entidades = (t) => t.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n)).replace(/&amp;/g, '&');
const palabras = (t) => {
  const m = new Map();
  for (const p of entidades(t).normalize('NFC').match(/[\p{L}\p{N}]+/gu) || []) m.set(p, (m.get(p) || 0) + 1);
  return m;
};
const direccion = (u) => { try { return decodeURI(entidades(u)).replace(/\/$/, ''); } catch { return entidades(u).replace(/\/$/, ''); } };

/** Texto, enlaces e imágenes de un markdown, sin su sintaxis. */
function leerOriginal(md) {
  const enlaces = new Set();
  const imagenes = new Set();
  const definiciones = new Map();
  let t = md.replace(/<!--[\s\S]*?-->/g, ' ').replace(/^\s*\[([^\]]+)\]:\s*(\S+).*$/gm, (_, k, u) => { definiciones.set(k.toLowerCase(), u); return ''; });
  t = t.replace(/!\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g, (_, alt, u) => { imagenes.add(direccion(u)); return ` ${alt} `; });
  t = t.replace(/\[((?:[^[\]]|\[[^\]]*\])*)\]\(\s*<?((?:[^()\s>]|\([^()\s]*\))+)>?(?:\s+"[^"]*")?\s*\)/g, (_, x, u) => { enlaces.add(direccion(u)); return x; });
  t = t.replace(/\[([^\]]+)\]\[([^\]]*)\]/g, (todo, x, k) => { const u = definiciones.get((k || x).toLowerCase()); if (!u) return todo; enlaces.add(direccion(u)); return x; });
  t = t.replace(/<(https?:\/\/[^>\s]+)>/g, (_, u) => { enlaces.add(direccion(u)); return u; });
  return { texto: t.replace(/<\/?[a-z][^>\n]*>/gi, ' ').replace(/^(\s*(?:[-*+]|\d+[.)])\s+)\[[ xX]\]\s/gm, '$1').replace(/^```\w*$/gm, '').replace(/^\s*\d+[.)]\s+/gm, ' ').replace(/https?:\/\/\S+|[*`~]+|(?<![\p{L}\p{N}])_+|_+(?![\p{L}\p{N}])/gu, (m, i, t0) => (m.startsWith('http') ? m : m === '*' && /[\p{L}\p{N}]/u.test(t0[i - 1] || '') && /[\p{L}\p{N}]/u.test(t0[i + 1] || '') ? ' ' : '')).replace(/\\([^\w\s])/g, '$1'), enlaces, imagenes };
}

/** Lo que faltaría al convertir: { palabras, enlaces, imagenes } (vacíos si está completo). */
export function perdidasDe(md, { bloques, fuentes = [], titulo = '' }) {
  const o = leerOriginal(md);
  const enlaces = new Set();
  const imagenes = new Set();
  // El título de la lista de fuentes lo pone ahora la página («Referencias»).
  const textos = [titulo, fuentes.length ? (/^#{2,6}\s+(.*(?:fuentes|referencias|bibliograf).*)$/gim.exec(md) || [''])[0] : ''];
  for (const { texto, html } of textosDeDocumento({ bloques })) {
    for (const m of texto.matchAll(/href="([^"]*)"/g)) enlaces.add(direccion(m[1]));
    textos.push(!html ? texto : texto.replace(/<\/?(?:strong|em|code|a|sup|sub|s|u|mark|small|abbr)\b[^>]*>/g, '').replace(/<[^>]+>/g, ' '));
  }
  for (const b of bloques) {
    for (const k of ['src', 'url']) if (b.datos?.[k]) { imagenes.add(direccion(b.datos[k])); enlaces.add(direccion(b.datos[k])); }
    if (b.tipo === 'codigo') textos.push(b.datos.codigo || '');
  }
  for (const f of fuentes) { textos.push(f.cita); if (f.url) enlaces.add(direccion(f.url)); }
  const hay = palabras(textos.join(' '));
  const faltan = [];
  for (const [p, n] of palabras(o.texto)) if ((hay.get(p) || 0) < n) faltan.push(p);
  const todo = entidades(textos.join(' '));
  return {
    palabras: faltan,
    enlaces: [...o.enlaces].filter((u) => !enlaces.has(u) && !/^#/.test(u) && !todo.includes(u)),
    imagenes: [...o.imagenes].filter((u) => !imagenes.has(u)),
  };
}

const cuantas = (p) => p.palabras.length + p.enlaces.length + p.imagenes.length;
/** De la entrada del catálogo y su .md a lo que pide POST /contenidos/importar. */
export function convertirArticulo(art, crudo, { indexar = true } = {}) {
  // Un segundo H1 en el cuerpo es una sección: la página ya tiene su título.
  const md = limpiarMarkdown(crudo).replace(/^#\s/gm, '## ');
  let r = importarMarkdown(md);
  let perdidas = perdidasDe(md, r);
  if (cuantas(perdidas) && r.fuentes.length) {
    // Una lista de fuentes con notas o varios enlaces por línea no cabe en la
    // biblioteca sin perder algo: se queda como texto del artículo, igual que hoy.
    r = { titulo: '', bloques: markdownABloques(md), fuentes: [] };
    perdidas = perdidasDe(md, r);
  }
  if (cuantas(perdidas)) {
    const que = [perdidas.palabras.length && `${perdidas.palabras.length} palabras (${perdidas.palabras.slice(0, 5).join(', ')})`, perdidas.enlaces.length && `${perdidas.enlaces.length} enlaces`, perdidas.imagenes.length && `${perdidas.imagenes.length} imágenes`].filter(Boolean).join(', ');
    throw Object.assign(new Error(`«${art.title}» tiene un formato que Studio no puede traer completo: se perderían ${que}. No se trajo nada; el artículo sigue igual en el sitio.`), { code: 'con_perdida', perdidas });
  }
  // Las fotos que la página pone debajo de una sección pasan a ser bloques.
  const bloques = [...r.bloques];
  for (const i of (art.imagenes || []).filter((x) => x.src && x.despuesDe)) {
    const n = bloques.findIndex((b) => b.tipo === 'encabezado' && slugify(b.datos.texto.replace(/<[^>]+>/g, '')) === slugify(i.despuesDe));
    if (n >= 0) bloques.splice(n + 1, 0, { id: nuevoId(), tipo: 'imagen', datos: { src: i.src, alt: i.alt || '', pie: '' } });
  }
  return {
    tipo: 'articulo', slug: art.slug, titulo: art.title, categoria: art.category || null, etiquetas: art.keywords || art.tags || [],
    audiencia: AUDIENCIA[art.publico] || 'general',
    seo: { titulo: art.seoTitle || '', descripcion: art.seoDescription || art.description || '', indexar },
    datos: { bloques, resumen: art.description || '', ...(art.image ? { portada: { src: art.image, alt: art.imageAlt || art.title } } : {}), autor: art.autor || '', revisor: art.revisor || '', revisorUrl: art.revisorUrl || '' },
    fuentes: r.fuentes,
  };
}

/** El índice de artículos. `leerMd(ruta)` devuelve el texto del .md. */
export async function indiceDeArticulos(leerMd) {
  const [{ articulos }, { puedeIndexarse }, { tituloDeArticulo, descripcionDeArticulo }] = await Promise.all([import('../../data/articulos.js'), import('../../lib/seo/indexabilidad.js'), import('../../lib/seo/titulos.js')]);
  return articulos.map((a) => ({
    slug: a.slug, ruta: `/articulos/${a.slug}`, titulo: a.title, nombre: a.title, categoria: a.category, seoTitulo: tituloDeArticulo(a), descripcion: descripcionDeArticulo(a), indexar: puedeIndexarse(a), actualizado: a.updated || a.date,
    tipo: 'articulo', formato: 'documento',
    cargar: async () => convertirArticulo(a, await leerMd(a.mdPath), { indexar: puedeIndexarse(a) }),
  }));
}
