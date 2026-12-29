/**
 * Las citas de una monografía son [n] y su lista de referencias es suya.
 * Aquí se convierte lo que inserta «Citar» y se renumera al quitar o mover.
 */
import { comprimir, expandir, idsCitados, MARCA, numerar, numerosEn, ordenDeAparicion, traducirNumeros } from '../../../../api/lib/estudio/citas.js';
import { textosCitables } from '../../../../api/lib/estudio/monografia.js';

const TECNICAS = new Set(['icono', 'url', 'tono', 'id']);
const enTextos = (v, fn, k = '') => (typeof v === 'string' ? (TECNICAS.has(k) ? v : fn(v)) : Array.isArray(v) ? v.map((x) => enTextos(x, fn)) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([c, x]) => [c, enTextos(x, fn, c)])) : v);
/** Cambia cada texto que puede llevar citas. */
export const conTextos = (m, fn) => ({ ...m, resumen: fn(m.resumen || ''), datosClave: enTextos(m.datosClave || [], fn), ...(m.jurisdicciones ? { jurisdicciones: enTextos(m.jurisdicciones, fn) } : {}), secciones: (m.secciones || []).map((s) => ({ ...s, bloques: enTextos(s.bloques, fn) })) });

/** [@id] → [n]: usa la referencia que ya está en la lista o la agrega al final. */
export function numerarNuevas(m, biblioteca = new Map()) {
  // Sin MARCA.test(): es global y dejaría corrida la búsqueda siguiente, que perdería las citas.
  if (JSON.stringify([m.resumen, m.datosClave, m.jurisdicciones, m.secciones]).search(MARCA) < 0) return m;
  const referencias = [...(m.referencias || [])];
  const numeros = new Map();
  for (const id of idsCitados(textosCitables({ ...m, datosClave: m.datosClave || [] }))) {
    let i = referencias.findIndex((r) => r.refId === id);
    if (i < 0) i = referencias.push(deBiblioteca(id, biblioteca.get(id))) - 1;
    numeros.set(id, i + 1);
  }
  return { ...conTextos(m, (t) => numerar(t, numeros)), referencias };
}
export const deBiblioteca = (id, ref) => ({ texto: ref?.cita || '', ...(ref?.url ? { url: ref.url } : {}), refId: id });

export const vecesCitada = (m) => { const v = new Map(); for (const n of textosCitables(m).flatMap(numerosEn)) v.set(n, (v.get(n) || 0) + 1); return v; };

/** Quita la referencia n: desaparecen sus citas y las demás bajan un número. */
export function quitarReferencia(m, n) {
  const sin = (t) => String(t).replace(/\s?\[(\d{1,3}(?:\s*[-–,]\s*\d{1,3})*)\]/g, (todo, dentro) => {
    const quedan = expandir(dentro).filter((x) => x !== n).map((x) => (x > n ? x - 1 : x));
    return quedan.length ? `${/^\s/.test(todo) ? todo[0] : ''}[${comprimir(quedan)}]` : '';
  });
  return { ...conTextos(m, sin), referencias: m.referencias.filter((_, i) => i !== n - 1) };
}
/** Deja la lista en el orden en que el texto cita las fuentes. */
export function ordenarPorLectura(m) {
  const { orden, mapa } = ordenDeAparicion(textosCitables(m), m.referencias.length);
  return { ...conTextos(m, (t) => traducirNumeros(t, mapa)), referencias: orden.map((n) => m.referencias[n - 1]) };
}
