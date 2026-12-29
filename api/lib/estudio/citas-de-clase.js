/**
 * Citas de una clase con estilo Vancouver: [1], [2,3] y su propia lista.
 *
 * Al mover una sección o citar una fuente nueva los números quedan
 * desordenados. `renumerar` los pone en el orden en que se leen (el mismo
 * que exige citas-vancouver.js) y reordena la lista. Cambia todo lo que
 * cita: párrafos, su documento, figuras, retroalimentación y diapositivas.
 */
import { visibles } from '../citas-vancouver.js';
import { parrafosDeDocumento } from '../experiencia.js';
import { comprimir, expandir, numerosEn, ordenDeAparicion, traducirNumeros } from './citas.js';

export const MAX_FUENTES = 25;
// Lo que no es texto que se lee: ni direcciones ni la propia lista.
const AJENOS = new Set(['referencias', 'audio', 'url', 'src', 'ruta', 'href', 'imagen', 'keywords', 'estiloCitas', 'icono', 'tipo']);

function recorrer(valor, texto, fuentes, clave = '') {
  if (typeof valor === 'string') return texto(valor);
  if (Array.isArray(valor)) {
    if (clave === 'fuentes' && valor.every((n) => typeof n === 'number')) return fuentes(valor);
    let igual = true;
    const copia = valor.map((v) => { const n = recorrer(v, texto, fuentes); if (n !== v) igual = false; return n; });
    return igual ? valor : copia;
  }
  if (!valor || typeof valor !== 'object') return valor;
  let copia = valor;
  for (const [k, v] of Object.entries(valor)) {
    if (AJENOS.has(k)) continue;
    const n = recorrer(v, texto, fuentes, k);
    if (n === v) continue;
    if (copia === valor) copia = { ...valor };
    if (n === undefined) delete copia[k]; else copia[k] = n;
  }
  return copia;
}

/** Los párrafos salen del documento de la sección: se recalculan de él. */
const sincronizar = (d) => ({
  ...d, secciones: (d.secciones || []).map((s) => (s.documento ? { ...s, parrafos: parrafosDeDocumento(s.documento) } : s)),
});

/** Cambia los números de toda la clase según el mapa viejo → nuevo. No toca la lista. */
export function traducirClase(d, mapa) {
  return sincronizar(recorrer(d, (t) => traducirNumeros(t, mapa), (n) => n.map((x) => mapa.get(x) ?? x).sort((a, b) => a - b)));
}

/** Los textos a la vista, en orden de lectura, aunque la clase esté a medio escribir. */
export function textosEnOrden(d) {
  return visibles({ ...d, gancho: d.gancho || {}, conceptos: d.conceptos || [], secciones: (d.secciones || []).map((s) => ({ ...s, parrafos: s.parrafos || [] })), errores: d.errores || [], resumen: d.resumen || [] });
}

/** La clase con las citas en orden de aparición; la misma si ya lo estaban. */
export function renumerar(d) {
  const total = d.referencias?.length || 0;
  if (!total) return d;
  const { orden, mapa } = ordenDeAparicion(textosEnOrden(d), total);
  if (orden.every((n, i) => n === i + 1)) return d;
  return { ...traducirClase(d, mapa), referencias: orden.map((n) => d.referencias[n - 1]) };
}

/** Números (de la lista) que nadie cita en el texto a la vista. */
export function fuentesSinCitar(d) {
  const citadas = new Set(textosEnOrden(d).flatMap(numerosEn));
  return (d.referencias || []).map((_, i) => i + 1).filter((n) => !citadas.has(n));
}

const misma = (a, b) => (a.url && a.url === b.url) || a.cita.trim() === b.cita.trim();
/** Pone la fuente en la lista, o encuentra la que ya está. */
export function agregarFuente(d, { cita, url = '' }) {
  const lista = d.referencias || [];
  const ya = lista.findIndex((r) => misma(r, { cita, url }));
  if (ya >= 0) return { datos: d, numero: ya + 1 };
  if (lista.length >= MAX_FUENTES) return { datos: d, numero: null };
  // Una lista recién creada trae una fila en blanco: se usa esa.
  const blanco = lista.findIndex((r) => !r.cita.trim() && !r.url);
  if (blanco >= 0) return { datos: { ...d, referencias: lista.map((r, i) => (i === blanco ? { cita, url } : r)) }, numero: blanco + 1 };
  return { datos: { ...d, referencias: [...lista, { cita, url }] }, numero: lista.length + 1 };
}

/** Pone la cita n al final del texto; si ya termina en una cita, la junta: «dato [2]» + 5 → «dato [2,5]». */
export function sumarCita(texto, n) {
  const final = /\[(\d{1,3}(?:\s*[-–,]\s*\d{1,3})*)\]$/.exec(texto);
  if (final) return `${texto.slice(0, final.index)}[${comprimir([...new Set([...expandir(final[1]), n])])}]`;
  return `${texto}${texto && !/\s$/.test(texto) ? ' ' : ''}[${n}]`;
}

/** Quita una fuente de la lista y sus citas del texto. */
export function quitarFuente(d, n) {
  const sin = recorrer(
    d,
    (t) => t.replace(/\s*\[(\d{1,3}(?:\s*[-–,]\s*\d{1,3})*)\]/g, (todo, dentro) => {
      const nums = expandir(dentro);
      if (!nums.includes(n)) return todo;
      const quedan = nums.filter((x) => x !== n);
      return quedan.length ? `${/^\s*/.exec(todo)[0]}[${comprimir(quedan)}]` : '';
    }),
    (fuentes) => { const quedan = fuentes.filter((x) => x !== n); return quedan.length ? quedan : undefined; },
  );
  const total = d.referencias.length;
  const mapa = new Map(Array.from({ length: total }, (_, i) => i + 1).filter((x) => x !== n).map((x) => [x, x > n ? x - 1 : x]));
  return renumerar({ ...traducirClase(sin, mapa), referencias: d.referencias.filter((_, i) => i !== n - 1) });
}
