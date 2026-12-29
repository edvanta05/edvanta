/**
 * Parte un HTML en tramos: los que el editor de texto conserva y los que no
 * (tablas, desplegables, imágenes), que se muestran fijos para no perderlos.
 */
const CONSERVA = new Set(['P', 'H2', 'H3', 'UL', 'OL', 'LI', 'BLOCKQUOTE', 'HR', 'BR', 'STRONG', 'B', 'EM', 'I', 'U', 'S', 'A']);
const seConserva = (nodo, titulos) => (nodo.nodeType === 3
  || (CONSERVA.has(nodo.tagName) && (titulos || !/^H[23]$/.test(nodo.tagName)) && !nodo.hasAttribute('class') && !nodo.hasAttribute('style') && !nodo.hasAttribute('id')))
  && [...nodo.childNodes].every((n) => seConserva(n, titulos));

export function partir(html, { titulos = true } = {}) {
  const tramos = [];
  for (const nodo of new DOMParser().parseFromString(html || '', 'text/html').body.childNodes) {
    if (nodo.nodeType !== 1 && !(nodo.nodeType === 3 && nodo.textContent.trim())) continue;
    const fijo = !seConserva(nodo, titulos);
    const texto = nodo.nodeType === 3 ? new XMLSerializer().serializeToString(nodo) : nodo.outerHTML;
    const ultimo = tramos.at(-1);
    if (ultimo && ultimo.fijo === fijo) ultimo.html += texto; else tramos.push({ fijo, html: texto });
  }
  // Antes y después de lo fijo siempre se puede escribir.
  const lista = [];
  tramos.forEach((t, i) => { if (t.fijo && !i) lista.push({ fijo: false, html: '' }); lista.push(t); });
  if (!lista.length || lista.at(-1).fijo) lista.push({ fijo: false, html: '' });
  return lista;
}

export const unir = (tramos) => tramos.map((t) => t.html).join('');
