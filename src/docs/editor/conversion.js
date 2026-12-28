/**
 * Bloques de una clase ↔ documento de TipTap (CONTRATO.md, punto 3.1).
 *
 * La fuente de verdad son los bloques (aula_lesson_blocks). El editor los
 * convierte en un documento continuo al abrir y, al guardar, el documento
 * vuelve a ser una lista de bloques. La ida y vuelta no pierde nada:
 *
 * - Cada nodo que viene de un bloque lleva `blockId`; un tramo de texto lo
 *   lleva en su primer nodo. Dos bloques de texto seguidos siguen siendo
 *   dos (el tramo se corta donde empieza otro `blockId`).
 * - Los bloques de medios guardan su `data` completo en el nodo.
 * - Lo que Docs no edita (`experiencia`, tipos desconocidos, o un texto con
 *   HTML que el editor no sabría conservar) viaja intacto en `bloqueConservado`.
 * - Los títulos que estaban dentro del HTML de un texto se quedan en el texto.
 *
 * Funciona en el navegador (y en jsdom): usa el DOM para leer y escribir HTML.
 */
import { DOMParser as PMDOMParser, DOMSerializer, Fragment, Node as PMNode } from '@tiptap/pm/model';
import { cleanHtml } from '../../aula/ui/limpiarHtml';
import { esquemaDeClase } from './esquema';
import { TIPOS_DE_TEXTO } from './esquema/identidad';
import { NODO_POR_TIPO, TIPO_POR_NODO, TONOS } from './esquema/nodos';

// ── HTML que el editor sabe conservar ───────────────────────

const ETIQUETAS_EDITABLES = new Set([
  'p', 'br', 'strong', 'b', 'em', 'i', 'u', 's', 'del', 'strike', 'code', 'pre', 'blockquote',
  'ul', 'ol', 'li', 'hr', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'a',
  'table', 'tbody', 'tr', 'th', 'td', 'colgroup', 'col',
  'details', 'summary', 'div', 'sup', 'sub', 'mark', 'span', 'label', 'input',
]);

const ALINEABLE = ['style'];
const ATRIBUTOS_EDITABLES = {
  a: ['href', 'target', 'rel'],
  ol: ['start'],
  th: ['colspan', 'rowspan', 'colwidth', 'style'],
  td: ['colspan', 'rowspan', 'colwidth', 'style'],
  details: ['open'],
  p: ALINEABLE,
  h1: ALINEABLE,
  h2: ALINEABLE,
  h3: ALINEABLE,
  h4: ALINEABLE,
  h5: ALINEABLE,
  h6: ALINEABLE,
  li: ['style', 'data-type', 'data-checked'],
  span: ['style'],
  mark: ['style', 'data-color'],
  ul: ['data-type'],
  div: ['data-type'],
  input: ['type', 'checked', 'disabled'],
  table: ['style'],
  col: ['style'],
};

function cuerpoDe(html) {
  return new window.DOMParser().parseFromString(`<body>${String(html ?? '')}</body>`, 'text/html').body;
}

/**
 * ¿El editor puede abrir este HTML sin perder nada? Si trae etiquetas o
 * atributos que TipTap no representa (figure, dl, abbr, caption, thead…),
 * el bloque se conserva tal cual y se muestra como tarjeta.
 */
export function htmlEsEditable(html) {
  const body = cuerpoDe(html);
  for (const el of body.querySelectorAll('*')) {
    const tag = el.tagName.toLowerCase();
    if (!ETIQUETAS_EDITABLES.has(tag)) return false;
    const permitidos = ATRIBUTOS_EDITABLES[tag] || [];
    for (const { name } of el.attributes) {
      if (!permitidos.includes(name)) return false;
    }
  }
  return true;
}

// ── Leer y escribir HTML con el esquema ─────────────────────

const serializadores = new WeakMap();
function serializadorDe(schema) {
  if (!serializadores.has(schema)) serializadores.set(schema, DOMSerializer.fromSchema(schema));
  return serializadores.get(schema);
}

/** Nodos del primer nivel (JSON de TipTap) a partir de HTML. */
export function nodosDesdeHtml(html, schema = esquemaDeClase()) {
  const doc = PMDOMParser.fromSchema(schema).parse(cuerpoDe(html));
  const nodos = [];
  doc.forEach((n) => { nodos.push(n.toJSON()); });
  return nodos;
}

function quitarSpansVacios(html) {
  if (!/<span[\s>]/i.test(html)) return html;
  const body = cuerpoDe(html);
  for (const span of [...body.querySelectorAll('span')]) {
    if (span.attributes.length) continue;
    // Un span sin estilo no aporta nada (el de la casilla de una tarea es parte de TipTap).
    if (span.parentElement?.tagName === 'LABEL') continue;
    span.replaceWith(...span.childNodes);
  }
  return body.innerHTML;
}

/** HTML (punto 3.2) de una lista de nodos de ProseMirror. */
export function htmlDeNodos(nodos, schema) {
  if (!nodos.length) return '';
  const fragmento = serializadorDe(schema).serializeFragment(Fragment.fromArray(nodos), { document: window.document });
  const caja = window.document.createElement('div');
  caja.appendChild(fragmento);
  return quitarSpansVacios(cleanHtml(caja.innerHTML)).trim();
}

// ── Bloques → documento ─────────────────────────────────────

const ALINEACION_TITULO = ['center', 'right'];

function conservado(bloque) {
  const { id, ...resto } = bloque;
  return {
    type: 'bloqueConservado',
    attrs: { blockId: id ?? null, bloque: { type: resto.type, data: resto.data ?? {}, allowDownload: Boolean(resto.allowDownload) } },
  };
}

/**
 * Documento de TipTap (JSON) a partir de los bloques de una clase.
 * @param {Array<{ id, type, data, allowDownload }>} bloques
 */
export function bloquesADocumento(bloques = [], { schema = esquemaDeClase() } = {}) {
  const content = [];
  for (const bloque of bloques || []) {
    if (!bloque || typeof bloque !== 'object') continue;
    const id = bloque.id ?? null;
    const data = bloque.data && typeof bloque.data === 'object' ? bloque.data : {};
    switch (bloque.type) {
      case 'encabezado': {
        const texto = String(data.text ?? '');
        content.push({
          type: 'heading',
          attrs: {
            level: Number(data.level) === 3 ? 3 : 2,
            textAlign: ALINEACION_TITULO.includes(data.align) ? data.align : null,
            blockId: id,
          },
          ...(texto ? { content: [{ type: 'text', text: texto }] } : {}),
        });
        break;
      }
      case 'texto': {
        const html = String(data.html ?? '');
        if (!htmlEsEditable(html)) { content.push(conservado(bloque)); break; }
        const nodos = nodosDesdeHtml(html, schema);
        if (!nodos.length) { content.push(conservado(bloque)); break; }
        for (const n of nodos) {
          if (n.type === 'heading' && (n.attrs?.level === 2 || n.attrs?.level === 3)) n.attrs = { ...n.attrs, enTexto: true };
        }
        nodos[0].attrs = { ...(nodos[0].attrs || {}), blockId: id };
        content.push(...nodos);
        break;
      }
      case 'destacado': {
        const html = String(data.html ?? '');
        if (!htmlEsEditable(html)) { content.push(conservado(bloque)); break; }
        const interior = nodosDesdeHtml(html, schema);
        content.push({
          type: 'recuadro',
          attrs: { blockId: id, tono: TONOS.includes(data.tone) ? data.tone : 'info', titulo: String(data.title ?? '') },
          content: interior.length ? interior : [{ type: 'paragraph' }],
        });
        break;
      }
      default: {
        const nodo = NODO_POR_TIPO[bloque.type];
        if (!nodo) { content.push(conservado(bloque)); break; }
        content.push({ type: nodo, attrs: { blockId: id, datos: { ...data }, descarga: Boolean(bloque.allowDownload) } });
      }
    }
  }
  if (!content.length) content.push({ type: 'paragraph' });
  return { type: 'doc', content };
}

// ── Documento → bloques ─────────────────────────────────────

const esTituloDeBloque = (n) => n.type.name === 'heading' && (n.attrs.level === 2 || n.attrs.level === 3) && !n.attrs.enTexto;
const esTexto = (n) => TIPOS_DE_TEXTO.includes(n.type.name) && !esTituloDeBloque(n);
const vacio = (n) => n.type.name === 'paragraph' && n.childCount === 0;

/** ¿El nodo de medios ya tiene lo mínimo para viajar al Aula? (no sube nada a medias) */
function listoParaGuardar(node) {
  if (!node.attrs.subida) return true;
  const d = node.attrs.datos || {};
  const tipo = TIPO_POR_NODO[node.type.name];
  if (tipo === 'galeria' || tipo === 'archivos') return true;
  if ((tipo === 'video' || tipo === 'presentacion') && d.source === 'enlace') return true;
  return Boolean(d.fileId);
}

/**
 * Bloques de la clase a partir del documento.
 * @param {object|PMNode} documento JSON de TipTap o nodo de ProseMirror
 * @returns {{ bloques: Array, claves: Array<string|null>, pendientes: number }}
 *   `claves[i]` es la clave del nodo que debe recibir el id del bloque i
 *   (para anotar los ids que devuelve el servidor y ubicar problemas).
 */
export function documentoABloques(documento, { schema } = {}) {
  const doc = documento instanceof PMNode
    ? documento
    : PMNode.fromJSON(schema || esquemaDeClase(), documento || { type: 'doc', content: [{ type: 'paragraph' }] });
  const esquema = doc.type.schema;
  const bloques = [];
  const claves = [];
  const usados = new Set();
  let pendientes = 0;
  let tramo = null;

  const idLibre = (id) => (id !== null && id !== undefined && !usados.has(id) ? id : null);
  const empujar = (bloque, clave) => {
    if (bloque.id !== null && bloque.id !== undefined) usados.add(bloque.id);
    else delete bloque.id;
    bloques.push(bloque);
    claves.push(clave ?? null);
  };

  const cerrarTramo = () => {
    if (!tramo) return;
    const nodos = [...tramo.nodos];
    while (nodos.length && vacio(nodos[0])) nodos.shift();
    while (nodos.length && vacio(nodos[nodos.length - 1])) nodos.pop();
    const html = htmlDeNodos(nodos, esquema);
    if (html) empujar({ id: idLibre(tramo.blockId), type: 'texto', data: { html }, allowDownload: false }, tramo.clave);
    tramo = null;
  };

  doc.forEach((node) => {
    if (esTexto(node)) {
      const propio = idLibre(node.attrs.blockId);
      if (tramo && propio !== null && tramo.blockId !== null && propio !== tramo.blockId) cerrarTramo();
      if (!tramo) tramo = { nodos: [], blockId: null, clave: node.attrs.clave };
      if (tramo.blockId === null && propio !== null) tramo.blockId = propio;
      tramo.nodos.push(node);
      return;
    }
    cerrarTramo();
    const clave = node.attrs.clave;
    if (esTituloDeBloque(node)) {
      const text = node.textContent.replace(/\s+/g, ' ').trim();
      if (!text) return;
      const data = { text, level: node.attrs.level };
      if (ALINEACION_TITULO.includes(node.attrs.textAlign)) data.align = node.attrs.textAlign;
      empujar({ id: idLibre(node.attrs.blockId), type: 'encabezado', data, allowDownload: false }, clave);
      return;
    }
    if (node.type.name === 'recuadro') {
      const hijos = [];
      node.forEach((h) => hijos.push(h));
      empujar({
        id: idLibre(node.attrs.blockId),
        type: 'destacado',
        data: { tone: node.attrs.tono || 'info', title: node.attrs.titulo || '', html: htmlDeNodos(hijos.filter((h, i) => !(vacio(h) && hijos.length === 1 && i === 0)), esquema) },
        allowDownload: false,
      }, clave);
      return;
    }
    if (node.type.name === 'bloqueConservado') {
      const b = node.attrs.bloque;
      if (!b?.type) return;
      empujar({ id: idLibre(node.attrs.blockId), type: b.type, data: b.data ?? {}, allowDownload: Boolean(b.allowDownload) }, clave);
      return;
    }
    const tipo = TIPO_POR_NODO[node.type.name];
    if (!tipo) return;
    if (!listoParaGuardar(node)) { pendientes += 1; return; }
    empujar({ id: idLibre(node.attrs.blockId), type: tipo, data: { ...(node.attrs.datos || {}) }, allowDownload: Boolean(node.attrs.descarga) }, clave);
  });
  cerrarTramo();
  return { bloques, claves, pendientes };
}

/** Palabras de un texto (como las cuenta Word: secuencias separadas por espacios). */
export function contarPalabras(texto) {
  const t = String(texto || '').trim();
  return t ? t.split(/\s+/u).filter((p) => /[\p{L}\p{N}]/u.test(p)).length : 0;
}
