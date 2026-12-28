/**
 * Texto enriquecido del aula (descripciones, bloques de texto, avisos).
 *
 * El editor produce HTML, pero el servidor nunca confía en él: antes de
 * guardarlo se limpia con una lista cerrada de etiquetas y atributos. Lo
 * que no está en la lista se descarta (scripts, estilos, iframes, eventos,
 * enlaces javascript:…). Así lo que ve un participante es seguro aunque
 * el HTML llegue manipulado.
 *
 * Edvanta Docs (docs/docs-edvanta/CONTRATO.md, punto 3.2) amplía la lista
 * con el formato de TipTap: alineación, color, resaltado, tamaño y fuente
 * del texto, tablas con anchos y lista de tareas. Los estilos se admiten
 * propiedad por propiedad y valor por valor (expresiones estrictas): nada
 * de `class`, `id`, eventos, `url(...)`, `expression(...)` ni otras
 * propiedades CSS. `src/aula/ui/RichText.jsx` conserva exactamente lo mismo.
 */
import sanitizeHtml from 'sanitize-html';
import { badRequest } from './http.js';

const ALLOWED_TAGS = [
  'p', 'br', 'strong', 'em', 'u', 's', 'code', 'pre', 'blockquote',
  'ul', 'ol', 'li', 'hr', 'h2', 'h3', 'h4', 'a', 'article', 'section',
  // Tablas, figuras y desplegables: son el soporte de los mapas de
  // relaciones, las comparaciones y las soluciones de autoevaluación.
  'table', 'caption', 'colgroup', 'col', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td',
  'figure', 'figcaption', 'details', 'summary',
  'dl', 'dt', 'dd', 'abbr', 'sup', 'sub', 'mark', 'small',
  // Formato de Docs: tramos con color o fuente, y la lista de tareas.
  'span', 'div', 'label', 'input',
];

// ── Valores de estilo permitidos ────────────────────────────
const ALIGN = [/^(left|center|right|justify)$/];
const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
const BYTE = '(?:25[0-5]|2[0-4]\\d|1\\d\\d|\\d{1,2})';
const ALPHA = '(?:0|1|0?\\.\\d{1,4}|1\\.0+|(?:100|\\d{1,2})%)';
const RGB = new RegExp(`^rgba?\\(\\s*${BYTE}\\s*,\\s*${BYTE}\\s*,\\s*${BYTE}\\s*(?:,\\s*${ALPHA}\\s*)?\\)$`, 'i');
const RGB_SPACES = new RegExp(`^rgba?\\(\\s*${BYTE}\\s+${BYTE}\\s+${BYTE}\\s*(?:\\/\\s*${ALPHA}\\s*)?\\)$`, 'i');
const COLOR = [HEX, RGB, RGB_SPACES];
// 10 px a 72 px, enteros.
const FONT_SIZE = [/^(?:[1-6]\d|7[0-2])px$/];
const FAMILIES = ['Manrope', 'Source Serif 4', 'Georgia', 'Arial', 'Verdana', 'Times New Roman', 'Courier New', 'monospace', 'serif', 'sans-serif'];
const FAMILY_ITEM = `(?:${FAMILIES.map((f) => f.replace(/ /g, '\\s')).map((f) => `"${f}"|'${f}'|${f}`).join('|')})`;
const FONT_FAMILY = [new RegExp(`^${FAMILY_ITEM}(?:\\s*,\\s*${FAMILY_ITEM})*$`, 'i')];
const PIXELS = [/^\d{1,5}px$/];

const ALLOWED_STYLES = {
  p: { 'text-align': ALIGN },
  h2: { 'text-align': ALIGN },
  h3: { 'text-align': ALIGN },
  h4: { 'text-align': ALIGN },
  li: { 'text-align': ALIGN },
  th: { 'text-align': ALIGN, 'background-color': COLOR },
  td: { 'text-align': ALIGN, 'background-color': COLOR },
  table: { width: PIXELS, 'min-width': PIXELS },
  col: { width: PIXELS, 'min-width': PIXELS },
  span: {
    color: COLOR, 'background-color': COLOR, 'font-size': FONT_SIZE, 'font-family': FONT_FAMILY,
  },
  mark: { 'background-color': COLOR, color: [...COLOR, /^inherit$/] },
};

const CELL_ATTRS = ['colspan', 'rowspan', 'colwidth', 'style'];
const NUMBER_ATTR = /^\d{1,3}$/;
const COLWIDTH = /^\d{1,5}(?:,\d{1,5})*$/;

/** Celdas: colspan y rowspan numéricos; colwidth como lo escribe TipTap («120» o «120,80»). */
function cell(tagName, attribs) {
  const out = {};
  for (const [name, value] of Object.entries(attribs)) {
    if ((name === 'colspan' || name === 'rowspan') && NUMBER_ATTR.test(value) && Number(value) > 0) out[name] = value;
    else if (name === 'colwidth' && COLWIDTH.test(value)) out[name] = value;
    else if (name === 'scope' && tagName === 'th' && ['col', 'row', 'colgroup', 'rowgroup'].includes(value)) out[name] = value;
    else if (name === 'style') out[name] = value;
  }
  return { tagName, attribs: out };
}

const DISCARD = 'data-descartar';

/** Conserva solo los valores conocidos de los atributos data-* (y los `keep` tal cual). */
function dataType(allowed, keep = []) {
  return (tagName, attribs) => {
    const out = {};
    for (const [name, value] of Object.entries(attribs)) {
      if (keep.includes(name)) out[name] = value;
      else if (allowed[name]?.includes(value)) out[name] = value;
    }
    return { tagName, attribs: out };
  };
}

const OPTIONS = {
  allowedTags: ALLOWED_TAGS,
  allowedAttributes: {
    a: ['href', 'target', 'rel'],
    ol: ['start'],
    ul: ['data-type'],
    li: ['style', 'data-type', 'data-checked'],
    p: ['style'],
    h2: ['style'],
    h3: ['style'],
    h4: ['style'],
    table: ['style'],
    col: ['style'],
    th: ['scope', ...CELL_ATTRS],
    td: CELL_ATTRS,
    span: ['style'],
    mark: ['style', 'data-color'],
    div: ['data-type'],
    input: ['type', 'checked', 'disabled', DISCARD],
    details: ['open'],
    abbr: ['title'],
  },
  allowedStyles: ALLOWED_STYLES,
  allowedSchemes: ['http', 'https', 'mailto', 'tel'],
  allowProtocolRelative: false,
  transformTags: {
    b: 'strong',
    i: 'em',
    h1: 'h2',
    h5: 'h4',
    h6: 'h4',
    del: 's',
    strike: 's',
    // Los enlaces web abren en otra pestaña y no filtran la página de origen.
    a: (tagName, attribs) => {
      const href = attribs.href || '';
      const external = /^https?:\/\//i.test(href);
      return {
        tagName,
        attribs: external
          ? { href, target: '_blank', rel: 'noopener noreferrer nofollow' }
          : { href },
      };
    },
    th: cell,
    td: cell,
    // Lista de tareas y desplegables de TipTap: solo estos valores de data-*.
    ul: dataType({ 'data-type': ['taskList'] }),
    li: dataType({ 'data-type': ['taskItem'], 'data-checked': ['true', 'false'] }, ['style']),
    div: dataType({ 'data-type': ['details-content'] }),
    // Solo casillas de la lista de tareas; en el Aula se ven sin poder marcarse.
    input: (tagName, attribs) => {
      if (String(attribs.type || '').toLowerCase() !== 'checkbox') return { tagName, attribs: { [DISCARD]: '1' } };
      const checked = attribs.checked !== undefined && attribs.checked !== 'false';
      return { tagName, attribs: { type: 'checkbox', ...(checked ? { checked: 'checked' } : {}), disabled: 'disabled' } };
    },
    // El color de un resaltado es un color, nunca otra cosa.
    mark: (tagName, attribs) => {
      const out = {};
      if (attribs.style) out.style = attribs.style;
      if (attribs['data-color'] && COLOR.some((re) => re.test(attribs['data-color'].trim()))) out['data-color'] = attribs['data-color'].trim();
      return { tagName, attribs: out };
    },
  },
  exclusiveFilter: (frame) => {
    // Un enlace sin destino válido queda como texto.
    if (frame.tag === 'a' && !frame.attribs.href) return 'excludeTag';
    // Un campo que no es una casilla desaparece.
    return frame.tag === 'input' && Boolean(frame.attribs[DISCARD]);
  },
};

const MAX_HTML = 200_000;

/** HTML limpio listo para guardar (o '' si no hay contenido). */
export function sanitizeRichText(html) {
  if (html === undefined || html === null) return '';
  if (typeof html !== 'string') throw badRequest('El texto no tiene un formato válido.');
  if (html.length > MAX_HTML) throw badRequest('El texto es demasiado largo. Divídelo en varios bloques.');
  const clean = sanitizeHtml(html, OPTIONS).trim();
  return htmlToText(clean) || /<(hr|table)\b/i.test(clean) ? clean : '';
}

/** Texto plano (para resúmenes, búsquedas y saber si un bloque está vacío). */
export function htmlToText(html) {
  if (!html) return '';
  return sanitizeHtml(String(html).replace(/<\/(p|h[2-4]|li|blockquote|pre)>/gi, '$& '), {
    allowedTags: [],
    allowedAttributes: {},
  })
    .replace(/&nbsp;| /g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Valida un campo de texto enriquecido: lo limpia y verifica si es
 * obligatorio. Devuelve el HTML limpio o null.
 */
export function richText(value, field, label, { optional = false } = {}) {
  const clean = sanitizeRichText(value);
  if (!clean) {
    if (optional) return null;
    throw badRequest(`${label} es obligatorio.`, { field });
  }
  return clean;
}
