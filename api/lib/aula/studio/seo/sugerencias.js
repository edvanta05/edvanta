/**
 * Enlaces internos que un texto podría llevar: páginas del sitio cuyo tema
 * se nombra en el texto y que todavía no se enlazan. Solo coincidencias
 * literales; no inventa relaciones. JavaScript puro (lo usa el navegador).
 */
import { normalizar } from './metadatos.js';

const VACIAS = new Set(['de', 'la', 'el', 'en', 'y', 'del', 'los', 'las', 'para', 'con', 'por', 'que', 'una', 'un']);
const rutaDe = (u) => String(u || '').replace(/^https?:\/\/(www\.)?edvanta\.co/i, '').replace(/[?#].*$/, '').replace(/\/$/, '') || '/';

/** Las formas de nombrar una página: su nombre corto, no su titular completo. */
export function nombresDe(p) {
  const bruto = [p.nombre, ...(p.nombres || []), String(p.titulo || '').split(/[:?¿|–—(]/)[0]];
  return [...new Set(bruto.map(normalizar))].filter((n) => n.length >= 5 && n.length <= 60 && n.split(' ').some((w) => w.length > 4 && !VACIAS.has(w)));
}

/** → [{ ruta, titulo, termino, veces }] ordenadas por veces que se nombra. */
export function sugerirEnlaces({ texto, enlaces = [], ruta = '', paginas, max = 12 }) {
  const cuerpo = ` ${normalizar(String(texto || '').replace(/<[^>]+>/g, ' ').replace(/\[@\d+\]/g, ' '))} `;
  const ya = new Set([ruta, ...enlaces.map(rutaDe)]);
  const salida = [];
  for (const p of paginas) {
    if (!p.ruta || ya.has(p.ruta)) continue;
    let mejor = null;
    for (const n of nombresDe(p)) {
      const veces = cuerpo.split(` ${n} `).length - 1;
      if (veces && (!mejor || n.length > mejor.termino.length)) mejor = { termino: n, veces };
    }
    if (mejor) salida.push({ ruta: p.ruta, titulo: p.titulo, tipo: p.tipo, ...mejor });
  }
  return salida.sort((a, b) => b.veces * b.termino.length - a.veces * a.termino.length).slice(0, max);
}
