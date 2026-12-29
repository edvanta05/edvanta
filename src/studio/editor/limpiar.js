/**
 * La misma lista de etiquetas que el servidor (api/lib/aula/studio/limpieza.js),
 * con DOMPurify. Una prueba comprueba que no se separen.
 */
import DOMPurify from 'dompurify';

export const ETIQUETAS = ['p', 'br', 'strong', 'em', 'u', 's', 'code', 'pre', 'blockquote', 'ul', 'ol', 'li', 'hr', 'h2', 'h3', 'h4', 'h5', 'h6', 'a',
  'table', 'caption', 'thead', 'tbody', 'tr', 'th', 'td', 'sup', 'sub', 'mark', 'small', 'abbr', 'dl', 'dt', 'dd'];
const CONFIG = {
  ALLOWED_TAGS: ETIQUETAS, ALLOWED_ATTR: ['href', 'target', 'rel', 'start', 'scope', 'colspan', 'rowspan', 'title'], ALLOW_DATA_ATTR: false, ALLOW_ARIA_ATTR: false,
  ALLOWED_URI_REGEXP: /^(?:https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i,
  // Sin esto DOMPurify exige que también estos valores parezcan direcciones, y los quita.
  ADD_URI_SAFE_ATTR: ['target', 'rel', 'start', 'scope', 'colspan', 'rowspan'],
};
export const limpiar = (html) => DOMPurify.sanitize(String(html || ''), CONFIG);
export const sinEtiquetas = (html) => String(html || '').replace(/<\/(p|h[2-6]|li|td|th|dt|dd|blockquote)>|<br\s*\/?>/gi, ' ').replace(/<[^>]*>/g, '')
  .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
