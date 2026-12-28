/**
 * Limpieza del HTML de las clases antes de mostrarlo (DOMPurify).
 *
 * Misma lista que el servidor (api/lib/aula/richtext.js) y que el punto
 * 3.2 de docs/docs-edvanta/CONTRATO.md. El servidor ya limpia al guardar;
 * esto es una segunda barrera al mostrar. Edvanta Docs también la usa
 * para que lo que escribe sea exactamente lo que el Aula conserva.
 */
import DOMPurify from 'dompurify';
import { DATA_TYPE_POR_ETIQUETA, colorPermitido, filtrarEstilo } from './formatoPermitido';

// Misma lista que el servidor (api/lib/aula/richtext.js) y que el punto 3.2
// de docs/docs-edvanta/CONTRATO.md. El servidor ya limpia al guardar; esto
// es una segunda barrera al mostrar.
const CONFIG = {
  ALLOWED_TAGS: [
    'p', 'br', 'strong', 'em', 'u', 's', 'code', 'pre', 'blockquote', 'ul', 'ol', 'li', 'hr', 'h2', 'h3', 'h4', 'a', 'article', 'section',
    'table', 'caption', 'colgroup', 'col', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td',
    'figure', 'figcaption', 'details', 'summary',
    'dl', 'dt', 'dd', 'abbr', 'sup', 'sub', 'mark', 'small',
    // Formato de Edvanta Docs: estilos de letra, listas de tareas y desplegables.
    'span', 'div', 'label', 'input',
  ],
  ALLOWED_ATTR: [
    'href', 'target', 'rel', 'start', 'scope', 'colspan', 'rowspan', 'open', 'title',
    'style', 'colwidth', 'data-color', 'data-type', 'data-checked', 'type', 'checked', 'disabled',
  ],
  ALLOWED_URI_REGEXP: /^(?:https?:|mailto:|tel:|\/(?!\/)|#)/i,
  // Sin esto, DOMPurify compara con ALLOWED_URI_REGEXP también los atributos
  // que no son direcciones y los descarta (colspan="2", data-type="taskList").
  // Sus valores se validan uno por uno en filtrarAtributo.
  ADD_URI_SAFE_ATTR: [
    'target', 'rel', 'start', 'scope', 'colspan', 'rowspan', 'open', 'colwidth',
    'data-color', 'data-type', 'data-checked', 'type', 'checked', 'disabled',
  ],
  ALLOW_DATA_ATTR: false,
  ALLOW_ARIA_ATTR: false,
};

// Atributos que solo valen en ciertas etiquetas.
const SOLO_EN = {
  colwidth: ['th', 'td'],
  colspan: ['th', 'td'],
  rowspan: ['th', 'td'],
  scope: ['th'],
  'data-color': ['mark'],
  'data-checked': ['li'],
  type: ['input'],
  checked: ['input'],
  disabled: ['input'],
  start: ['ol'],
  open: ['details'],
};

function filtrarAtributo(node, data) {
  const tag = node.nodeName.toLowerCase();
  const name = data.attrName;
  const value = String(data.attrValue ?? '');
  if (SOLO_EN[name] && !SOLO_EN[name].includes(tag)) { data.keepAttr = false; return; }
  switch (name) {
    case 'style': {
      const limpio = filtrarEstilo(tag, value);
      if (limpio) data.attrValue = limpio; else data.keepAttr = false;
      break;
    }
    case 'data-type':
      if (!(DATA_TYPE_POR_ETIQUETA[tag] || []).includes(value)) data.keepAttr = false;
      break;
    case 'data-checked':
      if (value !== 'true' && value !== 'false') data.keepAttr = false;
      break;
    case 'data-color': {
      const c = colorPermitido(value);
      if (c) data.attrValue = c; else data.keepAttr = false;
      break;
    }
    case 'colwidth':
      if (!/^\d{1,5}(?:,\d{1,5})*$/.test(value)) data.keepAttr = false;
      break;
    case 'colspan':
    case 'rowspan':
      if (!/^\d{1,3}$/.test(value)) data.keepAttr = false;
      break;
    case 'type':
      if (value.toLowerCase() !== 'checkbox') data.keepAttr = false;
      break;
    case 'target':
      if (value !== '_blank') data.keepAttr = false;
      break;
    case 'start':
      if (!/^-?\d{1,6}$/.test(value)) data.keepAttr = false;
      break;
    case 'scope':
      if (!['row', 'col', 'rowgroup', 'colgroup'].includes(value)) data.keepAttr = false;
      break;
    default:
  }
}

// Las casillas de una lista de tareas se ven, pero no se pueden marcar.
function cerrarCasillas(node) {
  if (node.nodeName !== 'INPUT') return;
  if ((node.getAttribute('type') || '').toLowerCase() !== 'checkbox') {
    node.remove();
    return;
  }
  node.setAttribute('disabled', '');
}

let purify = null;
function instancia() {
  if (purify) return purify;
  // Instancia propia: los ganchos no afectan a otros usos de DOMPurify.
  purify = typeof window !== 'undefined' ? DOMPurify(window) : DOMPurify;
  if (purify.addHook) {
    purify.addHook('uponSanitizeAttribute', filtrarAtributo);
    purify.addHook('afterSanitizeAttributes', cerrarCasillas);
  }
  return purify;
}

/** HTML seguro para mostrar: solo las etiquetas, atributos y estilos permitidos. */
export function cleanHtml(html) {
  return instancia().sanitize(String(html || ''), CONFIG);
}
