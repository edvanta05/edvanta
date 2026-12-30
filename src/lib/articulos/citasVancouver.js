/**
 * ============================================================
 *  citasVancouver.js — Citas numeradas en estilo Vancouver
 *
 *  En los .md se escribe la cita como texto: «…menos eventos [1,3].» y las
 *  referencias van en una lista numerada bajo «## Referencias» (o
 *  «## Fuentes»). Este complemento de react-markdown:
 *
 *   · le pone a cada referencia el id «ref-N»;
 *   · convierte cada [N] del cuerpo en un superíndice que lleva a ella.
 *
 *  Solo toca números que existen en la lista: un [12] en un artículo con
 *  8 referencias se queda como texto, y los artículos sin lista numerada no
 *  cambian. Lo usan la página del artículo y el HTML para buscadores, así
 *  que los dos muestran lo mismo. No importa nada (corre igual en Node).
 *
 *  Norma: ICMJE / NLM «Citing Medicine». Guía: docs/NORMAS-VANCOUVER.md.
 * ============================================================
 */

// «Fuentes alimentarias» y «Fuentes de datos…» hablan de otra cosa.
const SECCION_REFERENCIAS = /^(referencias|fuentes(?!\s+(alimentarias|de datos))|bibliograf[ií]a)/i;
const CITA = /\s*((?:\[\d{1,3}(?:\s*[,\-–]\s*\d{1,3})*\])+)/g;
// Dentro de estos elementos un [1] no es una cita.
const SIN_CITAS = new Set(['a', 'code', 'pre', 'h1', 'h2', 'h3', 'h4', 'sup']);

/** Cuántas referencias numeradas trae el artículo (0 si no tiene lista). */
export function contarReferencias(md) {
  let dentro = false;
  let n = 0;
  for (const linea of String(md ?? '').split('\n')) {
    const h2 = linea.match(/^##\s+(.*)$/);
    if (h2) { dentro = SECCION_REFERENCIAS.test(h2[1].trim()); continue; }
    if (dentro && /^\d{1,3}\.\s+\S/.test(linea)) n += 1;
  }
  return n;
}

const textoDe = (n) => (n.type === 'text' ? n.value : (n.children || []).map(textoDe).join(''));

/** «[1,3-5]» → las partes que se dibujan: números enlazados y separadores. */
function partesDeCita(cita) {
  return cita.replace(/\]\[/g, ',').replace(/[[\]\s]/g, '').split(/([,\-–])/)
    .map((p) => (/^\d+$/.test(p) ? { n: Number(p) } : { sep: p === ',' ? ',' : '–' }));
}

function supDeCita(cita, total) {
  const partes = partesDeCita(cita);
  if (partes.some((p) => p.n !== undefined && (p.n < 1 || p.n > total))) return null;
  return {
    type: 'element',
    tagName: 'sup',
    properties: { className: ['bp-cita'] },
    children: partes.map((p) => (p.sep
      ? { type: 'text', value: p.sep }
      : {
        type: 'element',
        tagName: 'a',
        properties: { href: `#ref-${p.n}`, ariaLabel: `Referencia ${p.n}` },
        children: [{ type: 'text', value: String(p.n) }],
      })),
  };
}

function citarTexto(valor, total) {
  const salida = [];
  let desde = 0;
  for (const m of valor.matchAll(CITA)) {
    const sup = supDeCita(m[1], total);
    if (!sup) continue;
    if (m.index > desde) salida.push({ type: 'text', value: valor.slice(desde, m.index) });
    salida.push(sup);
    desde = m.index + m[0].length;
  }
  if (!salida.length) return null;
  if (desde < valor.length) salida.push({ type: 'text', value: valor.slice(desde) });
  return salida;
}

function recorrer(nodo, total) {
  if (!nodo.children) return;
  nodo.children = nodo.children.flatMap((hijo) => {
    if (hijo.type === 'text') return citarTexto(hijo.value, total) || [hijo];
    if (hijo.type === 'element' && !SIN_CITAS.has(hijo.tagName)) recorrer(hijo, total);
    return [hijo];
  });
}

/**
 * Complemento rehype. `total` se cuenta sobre el artículo completo, porque
 * la página puede dibujar el cuerpo en dos partes y las referencias solo
 * están en la segunda.
 */
export function rehypeCitasVancouver({ total = 0 } = {}) {
  return (arbol) => {
    if (!total) return;
    let enReferencias = false;
    let n = 0;
    for (const nodo of arbol.children) {
      if (nodo.type !== 'element') continue;
      if (nodo.tagName === 'h2') { enReferencias = SECCION_REFERENCIAS.test(textoDe(nodo).trim()); continue; }
      if (!enReferencias) { recorrer({ children: [nodo] }, total); continue; }
      if (nodo.tagName !== 'ol') continue;
      nodo.properties = { ...nodo.properties, className: ['bp-refs'] };
      for (const li of nodo.children) {
        if (li.tagName !== 'li') continue;
        n += 1;
        li.properties = { ...li.properties, id: `ref-${n}` };
      }
    }
  };
}
