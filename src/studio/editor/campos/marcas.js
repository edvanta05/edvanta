/** Del HTML guardado al que edita TipTap y de vuelta. Las marcas [@id] pasan a ser un nodo y regresan idénticas. */
import { limpiar } from '../limpiar';

const MARCA = /\[@(\d{1,9})\]/g;
const enTextos = (html, fn) => html.split(/(<[^>]*>)/).map((p) => (p.startsWith('<') ? p : fn(p))).join('');
export const conNodos = (html) => enTextos(html, (t) => t.replace(MARCA, '<span data-cita="$1"></span>'));
export const conMarcas = (html) => html.replace(/<span data-cita="(\d+)"[^>]*><\/span>/g, '[@$1]');

export const paraEditar = (html) => conNodos(limpiar(html));
export const paraGuardar = (html) => conMarcas(html)
  .replace(/<li><p>((?:(?!<\/p>)[\s\S])*)<\/p>(?=<\/li>|<ul|<ol)/g, '<li>$1')
  .replace(/<a([^>]*)>/g, (todo, at) => {
    const href = /href="([^"]*)"/.exec(at)?.[1] || '';
    return /^https?:/i.test(href) ? `<a href="${href}" target="_blank" rel="noopener noreferrer">` : `<a href="${href}">`;
  });

const esc = (t) => t.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
/** Texto sin formato ⇄ párrafos de TipTap. */
export const planoAHtml = (t) => conNodos(String(t || '').split('\n').map((l) => `<p>${esc(l)}</p>`).join(''));
export function docAPlano(doc) {
  const lineas = [];
  doc.forEach((p) => { let l = ''; p.forEach((n) => { l += n.type.name === 'cita' ? `[@${n.attrs.id}]` : n.type.name === 'hardBreak' ? '\n' : n.text || ''; }); lineas.push(l); });
  return lineas.join('\n');
}

/** Para mostrar (sin editar): las marcas como superíndice. `numeros`: Map id → n. */
export const conSuperindices = (html, numeros) => enTextos(html, (t) => t.replace(MARCA, (_, id) => `<sup class="ed-cita">${numeros.get(Number(id)) ?? '?'}</sup>`));
export const planoAVista = (t, numeros) => conSuperindices(esc(String(t || '')).replaceAll('\n', '<br>'), numeros);
