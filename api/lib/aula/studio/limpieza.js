/**
 * HTML del editor universal: lista cerrada de etiquetas, sin estilos,
 * clases, eventos, iframes ni scripts. Los videos y archivos van en sus
 * propios bloques, nunca como HTML.
 */
import sanitizeHtml from 'sanitize-html';
import { enlaceSeguro } from '../../estudio/documento.js';

export const ETIQUETAS = ['p', 'br', 'strong', 'em', 'u', 's', 'code', 'pre', 'blockquote', 'ul', 'ol', 'li', 'hr', 'h2', 'h3', 'h4', 'h5', 'h6', 'a',
  'table', 'caption', 'thead', 'tbody', 'tr', 'th', 'td', 'sup', 'sub', 'mark', 'small', 'abbr', 'dl', 'dt', 'dd'];

const OPCIONES = {
  allowedTags: ETIQUETAS,
  allowedAttributes: { a: ['href', 'target', 'rel'], ol: ['start'], th: ['scope', 'colspan', 'rowspan'], td: ['colspan', 'rowspan'], abbr: ['title'] },
  allowedSchemes: ['http', 'https', 'mailto', 'tel'],
  allowProtocolRelative: false,
  transformTags: {
    b: 'strong', i: 'em', h1: 'h2', del: 's', strike: 's',
    a: (tagName, at) => {
      const href = enlaceSeguro(at.href || '');
      return { tagName, attribs: /^https?:/i.test(href) ? { href, target: '_blank', rel: 'noopener noreferrer' } : href ? { href } : {} };
    },
  },
  exclusiveFilter: (f) => (f.tag === 'a' && !f.attribs.href ? 'excludeTag' : false),
};

export const limpiarHtml = (html) => (typeof html === 'string' ? sanitizeHtml(html.slice(0, 200000), OPCIONES).trim() : '');
export const textoPlano = (html) => sanitizeHtml(String(html || '').replace(/<\/(p|h[2-6]|li|td|blockquote)>/gi, '$& '), { allowedTags: [], allowedAttributes: {} })
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
