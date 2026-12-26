/**
 * Bibliotecas de artículos: volúmenes con los artículos revisados por Karla
 * (REVISION_CLINICA), leídos de su Markdown en public/articulos/. Hoy, la
 * Biblioteca Feliz Sin Tiroides (pacientes) y la Biblioteca AtenFarmaClinic
 * (químicos farmacéuticos). El texto es el del artículo; solo se deja fuera
 * lo que no tiene sentido en papel o es publicidad:
 *  · la cabecera de la página (migas, ficha, foto de portada del sitio);
 *  · la tabla de contenido, «Artículos relacionados», «Video recomendado» y
 *    el aviso médico final (el aviso va en la página legal del libro);
 *  · los avisos de guías de pago y cualquier enlace de compra;
 *  · «Próximamente en esta serie» y la firma final (va en la página legal);
 *  · las imágenes del sitio (el libro usa imágenes de revistas científicas);
 *  · en las ediciones para pacientes, las cifras de dosis entre paréntesis
 *    (el control de la fábrica frena cualquier otra).
 * Los enlaces quedan como texto; las referencias, con su dirección.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { gfmFromMarkdown } from 'mdast-util-gfm';
import { gfm } from 'micromark-extension-gfm';
import { conCitas, esc } from './texto.mjs';
import { imagenHtml } from './figuras.mjs';
import { creditosHtml } from './ediciones.mjs';

const SITIO = 'https://edvanta.co';
const UNIDAD = /(?:mg|mcg|µg|ug|UI|mL|ml)(?:\/kg)?(?:\/d[ií]a)?/;
const DOSIS_ENTRE_PARENTESIS = new RegExp(String.raw`\s*\([^()]*\d\s?${UNIDAD.source}\b[^()]*\)`, 'g');
/** En las ediciones para pacientes, además: los enlaces para profesionales (vademécum, casos) y las listas de lecturas. */
const SECCIONES_FUERA_PACIENTES = /^(para profesionales\b.*|m[aá]s lecturas|para leer m[aá]s\b.*)$/i;
const SECCIONES_FUERA = /^(tabla de contenido|contenido|art[ií]culos relacionados|lecturas relacionadas|sigue leyendo|videos? recomendados?|aviso m[eé]dico|aviso legal|[uú]nete a la comunidad|para estudiantes y profesionales de la salud)$/i;
const COMERCIAL = /hotmart|pay\.|gu[ií]a digital de pago|gu[ií]a relacionada|comprar|checkout/i;

export const slugDe = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const textoDe = (n) => (n.value ?? '') + (n.children || []).map(textoDe).join('');

/** Markdown del artículo → árbol, sin la cabecera YAML. */
export function leerArticulo(raiz, articulo) {
  const archivo = path.join(raiz, 'public', articulo.mdPath);
  const md = fs.readFileSync(archivo, 'utf8').replace(/^---\n[\s\S]*?\n---\n/, '');
  return fromMarkdown(md, { extensions: [gfm()], mdastExtensions: [gfmFromMarkdown()] });
}

/**
 * Árbol → { titulo, cuerpo: [{ nodo, seccion }], referencias: [nodo], fuera: [motivo] }.
 * `seccion` es el slug del título de nivel 2 en que está el nodo ('inicio' antes del primero).
 */
export function partesDelArticulo(arbol) {
  const hijos = arbol.children;
  const h1 = hijos.findIndex((n) => n.type === 'heading' && n.depth === 1);
  const titulo = h1 >= 0 ? textoDe(hijos[h1]).trim() : null;
  const cuerpo = [];
  const referencias = [];
  const fuera = [];
  let seccion = 'inicio';
  let modo = 'cuerpo';
  for (const n of hijos.slice(h1 + 1)) {
    if (n.type === 'heading' && n.depth === 2) {
      const t = textoDe(n).trim();
      seccion = slugDe(t);
      if (/^referencias|^fuentes|^bibliograf/i.test(t)) { modo = 'referencias'; continue; }
      if (SECCIONES_FUERA.test(t) || (quitarDosis && SECCIONES_FUERA_PACIENTES.test(t))) { modo = 'fuera'; fuera.push(`sección «${t}»`); continue; }
      modo = 'cuerpo';
    }
    if (modo === 'fuera') continue;
    if (modo === 'referencias') { if (n.type === 'list') referencias.push(...n.children); continue; }
    if (n.type === 'thematicBreak' || n.type === 'html' || n.type === 'definition') continue;
    const t = textoDe(n);
    if (n.type === 'blockquote' && COMERCIAL.test(t)) { fuera.push('aviso de guía de pago'); continue; }
    if (n.type === 'paragraph' && /^\s*(pr[oó]ximamente en esta serie|autora?:|revisi[oó]n( editorial| cl[ií]nica)?:|aviso:|breadcrumb)/i.test(t)) continue;
    if (n.type === 'paragraph' && n.children.every((c) => c.type === 'image' || (c.type === 'text' && !c.value.trim()))) continue;
    if (COMERCIAL.test(JSON.stringify(n)) && /hotmart|pay\./i.test(JSON.stringify(n))) { fuera.push('enlace de compra'); continue; }
    cuerpo.push({ nodo: n, seccion });
  }
  return { titulo, cuerpo, referencias, fuera };
}

/** Ediciones para pacientes: sin cifras de dosis entre paréntesis. Las profesionales las conservan. */
let quitarDosis = true;

/** Texto en línea → HTML (escapado y con citas). */
function enLineaMd(nodos, k) {
  const html = nodos.map((n) => {
    switch (n.type) {
      case 'text': return esc(quitarDosis ? n.value.replace(DOSIS_ENTRE_PARENTESIS, '') : n.value);
      case 'strong': return `<strong>${enLineaMd(n.children, null)}</strong>`;
      case 'emphasis': return `<em>${enLineaMd(n.children, null)}</em>`;
      case 'inlineCode': return esc(n.value);
      case 'break': return '<br>';
      case 'link': case 'linkReference': return enLineaMd(n.children, null);
      case 'delete': return '';
      case 'image': case 'imageReference': return '';
      case 'html': return /^<br\s*\/?>$/i.test(n.value.trim()) ? '<br>' : ''; // <a href>…</a>: queda el texto
      default: return n.children ? enLineaMd(n.children, null) : esc(n.value || '');
    }
  }).join('');
  return k ? conCitas(html, k) : html;
}

function bloque(n, k, ctx) {
  const t = (nodos) => enLineaMd(nodos, k);
  switch (n.type) {
    case 'paragraph': return `<p>${t(n.children)}</p>`;
    case 'heading':
      if (n.depth === 2) return `<h2 class="sec"><span class="sec-n">${ctx.numero}.${++ctx.sec}</span>${t(n.children)}</h2>`;
      if (n.depth === 3) return ctx.faq ? `<p class="art-pregunta">${t(n.children)}</p>` : `<h3 class="vad-sub">${t(n.children)}</h3>`;
      return `<h4 class="art-h4">${t(n.children)}</h4>`;
    case 'list': {
      const tag = n.ordered ? 'ol' : 'ul';
      const items = n.children.map((li) => {
        const marca = li.checked === true ? '☑ ' : li.checked === false ? '☐ ' : '';
        const dentro = li.children.map((c) => (c.type === 'paragraph' ? t(c.children) : bloque(c, k, ctx))).join(li.spread ? '</p><p>' : ' ');
        return `<li>${marca}${dentro}</li>`;
      }).join('');
      return `<${tag} class="lista${n.ordered ? ' lista-num' : ''}"${n.ordered && n.start > 1 ? ` start="${n.start}"` : ''}>${items}</${tag}>`;
    }
    case 'table': {
      const [cabeza, ...filas] = n.children;
      const celdas = (fila, tag) => fila.children.map((c) => `<${tag}>${t(c.children)}</${tag}>`).join('');
      // Composición de un alimento (recetas): no es una dosis; el control de dosis la salta.
      const encabezados = cabeza.children.map((c) => textoDe(c).trim());
      const nutrientes = encabezados.filter((h) => /prote[ií]na|selenio|magnesio|hierro|calcio|fibra|calor[ií]as|omega|yodo|zinc|potasio|cafe[ií]na/i.test(h)).length;
      const nutricional = /^nutriente/i.test(encabezados[0] || '') || nutrientes >= 2
        || (/^(alimento|ingrediente)/i.test(encabezados[0] || '') && encabezados.some((h) => /cantidad|porci[oó]n/i.test(h)));
      return `<div class="tabla-envoltura"><table class="tabla vad-tabla${nutricional ? ' tabla-nutricional' : ''}"><thead><tr>${celdas(cabeza, 'th')}</tr></thead><tbody>${filas.map((f) => `<tr>${celdas(f, 'td')}</tr>`).join('')}</tbody></table></div>`;
    }
    case 'blockquote': {
      const texto = textoDe(n);
      const aviso = /aviso (editorial|importante|m[eé]dico)|no reemplaza|no sustituye/i.test(texto);
      return `<div class="clave ${aviso ? 'art-aviso' : 'clave-alerta'}">${n.children.map((c) => bloque(c, k, ctx)).join('')}</div>`;
    }
    case 'code': return `<pre>${esc(n.value)}</pre>`;
    default: return '';
  }
}

function referenciaHtml(li, k, i) {
  const urls = [];
  let dentroDeEnlace = false; // <a href="…">rótulo</a> en HTML: se guarda la dirección, no el rótulo
  const recorrer = (nodos) => nodos.map((n) => {
    if (n.type === 'link') { urls.push(n.url); const txt = textoDe(n); return txt === n.url || /^https?:/.test(txt) ? '' : esc(txt); }
    if (n.type === 'html') {
      const href = n.value.match(/href="([^"]+)"/i);
      if (href) { urls.push(href[1]); dentroDeEnlace = true; } else if (/^<\/a/i.test(n.value)) dentroDeEnlace = false;
      return '';
    }
    if (n.type === 'text') return dentroDeEnlace ? '' : esc(n.value);
    if (n.type === 'emphasis') return `<em>${recorrer(n.children)}</em>`;
    if (n.type === 'strong') return recorrer(n.children);
    return n.children ? recorrer(n.children) : esc(n.value || '');
  }).join('');
  const texto = li.children.map((c) => recorrer(c.children || [c])).join(' ').replace(/\s+([.,;])/g, '$1').trim();
  return `<li id="${k}-ref-${i + 1}">${texto}${urls.length ? ` <span class="ref-url">${esc(urls[0])}</span>` : ''}</li>`;
}

/**
 * `volumen`: { partes: [{ titulo, articulos: [articulo] }] } con cada
 * artículo ya leído ({ slug, title, description, readingTime, arbol }).
 * `imagenes`: { slug → [imagen] } con `seccion` = slug del título de nivel 2
 * tras el que va la imagen ('inicio': tras la entrada).
 */
export function libroDeArticulos({ volumen, imagenes, ctx, sinDosis = true }) {
  quitarDosis = sinDosis;
  ctx.creditos = [];
  ctx.fuera = [];
  let nImg = 0;
  let numero = 0;
  const partes = volumen.partes.map((parte, ip) => {
    const capitulos = parte.articulos.map((a) => {
      numero++;
      const k = `k${numero}`;
      const p = partesDelArticulo(a.arbol);
      if (p.fuera.length) ctx.fuera.push(`${a.slug}: ${[...new Set(p.fuera)].join(', ')}`);
      const estado = { numero, sec: 0, faq: false };
      const fotos = (seccion) => (imagenes[a.slug] || []).filter((m) => m.seccion === seccion).map((m) => {
        ctx.creditos.push({ capitulo: numero, ...m });
        return imagenHtml(m, `${numero}.${++nImg}`, (x) => esc(x), ctx.img(m.src));
      }).join('');
      const html = [];
      let entrada = true;
      let seccionActual = 'inicio';
      const usadas = new Set();
      for (const { nodo, seccion } of p.cuerpo) {
        if (seccion !== seccionActual) { html.push(fotos(seccionActual)); usadas.add(seccionActual); seccionActual = seccion; }
        if (nodo.type === 'heading' && nodo.depth === 2) estado.faq = /preguntas frecuentes/i.test(textoDe(nodo));
        if (entrada && nodo.type === 'paragraph') { html.push(`<p class="entrada">${enLineaMd(nodo.children, k)}</p>`); entrada = false; continue; }
        html.push(bloque(nodo, k, estado));
      }
      html.push(fotos(seccionActual)); usadas.add(seccionActual);
      for (const m of imagenes[a.slug] || []) if (!usadas.has(m.seccion)) throw new Error(`${a.slug}: la imagen ${m.src} pide la sección «${m.seccion}», que no existe.`);
      const refs = p.referencias.map((li, i) => referenciaHtml(li, k, i));
      const cuerpo = `<header class="pac-cabeza"><p class="cap-kicker">${String(numero).padStart(2, '0')}</p><div class="pac-tit"><h1 class="cap-titulo">${esc(p.titulo || a.title)}</h1>${a.description ? `<p class="pac-bajada">${esc(a.description)}</p>` : ''}</div></header>
        <div class="art">${html.join('')}</div>
        <aside class="accion"><span class="rotulo">En edvanta.co</span><strong>El artículo en línea</strong>, con sus actualizaciones. <span class="enlace">${esc(`${SITIO}/articulos/${a.slug}`)}</span></aside>
        ${refs.length ? `<section class="referencias"><h3>Referencias</h3><ol>${refs.join('')}</ol></section>` : ''}`;
      return { numero, titulo: p.titulo || a.title, html: cuerpo, continuo: true, nuevaPagina: true, refs: refs.length };
    });
    return { unidad: volumen.partes.length > 1 ? { numero: ip + 1, etiqueta: 'Parte', titulo: parte.titulo, clases: capitulos.map((c) => ({ n: c.numero, titulo: c.titulo })) } : null, capitulos };
  });
  const capitulos = partes.flatMap((p) => p.capitulos);
  const anexos = ctx.creditos.length ? [{ id: 'creditos', titulo: 'Créditos de las imágenes', html: creditosHtml(ctx.creditos) }] : [];
  return { partes, capitulos, anexos, creditos: ctx.creditos, referencias: capitulos.reduce((s, c) => s + c.refs, 0), fuera: ctx.fuera };
}
