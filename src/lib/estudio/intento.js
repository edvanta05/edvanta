/**
 * El intento de un examen: orden de las opciones, avance guardado en el
 * dispositivo y resultado. Sin React, para poder probarlo aparte.
 *
 * Las respuestas se guardan con el índice ORIGINAL de la opción, así el
 * orden en pantalla nunca afecta la corrección.
 */
const CLAVE = 'edvanta_examen_';
const VERSION = 1;

/** Números seudoaleatorios repetibles a partir de una semilla. */
function generador(semilla) {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const nuevaSemilla = () => Math.floor(Math.random() * 4294967296);

/** Orden de las opciones de una pregunta: estable durante todo el intento. */
export function ordenDeOpciones(cantidad, semilla, posicion) {
  const azar = generador(semilla + (posicion + 1) * 7919);
  const orden = Array.from({ length: cantidad }, (_, i) => i);
  for (let i = orden.length - 1; i > 0; i -= 1) {
    const j = Math.floor(azar() * (i + 1));
    [orden[i], orden[j]] = [orden[j], orden[i]];
  }
  return orden;
}

export const minutosDe = (duracion) => Number.parseInt(duracion, 10) || 15;

export function guardarAvance(slug, avance) {
  try { window.localStorage.setItem(CLAVE + slug, JSON.stringify({ v: VERSION, ...avance })); } catch { /* sin almacenamiento */ }
}

export function borrarAvance(slug) {
  try { window.localStorage.removeItem(CLAVE + slug); } catch { /* sin almacenamiento */ }
}

/** El avance guardado, o null si no hay o si el examen cambió desde entonces. */
export function leerAvance(examen) {
  try {
    const a = JSON.parse(window.localStorage.getItem(CLAVE + examen.slug));
    if (a?.v !== VERSION || !['estudio', 'simulacro'].includes(a.modo) || !Number.isInteger(a.semilla)) return null;
    const porId = new Map(examen.preguntas.map((p) => [p.id, p]));
    if (!Array.isArray(a.ids) || !a.ids.length || !a.ids.every((id) => porId.has(id))) return null;
    const respuestas = Object.fromEntries(Object.entries(a.respuestas || {})
      .filter(([id, n]) => a.ids.includes(id) && Number.isInteger(n) && n >= 0 && n < porId.get(id).opciones.length));
    const lista = (x) => (Array.isArray(x) ? x.filter((id) => a.ids.includes(id)) : []);
    return {
      modo: a.modo,
      semilla: a.semilla,
      ids: a.ids,
      i: Math.min(Math.max(0, Number(a.i) || 0), a.ids.length - 1),
      respuestas,
      comprobadas: lista(a.comprobadas).filter((id) => respuestas[id] !== undefined),
      marcadas: lista(a.marcadas),
      segundos: Math.max(1, Number(a.segundos) || minutosDe(examen.duracion) * 60),
      repaso: Boolean(a.repaso),
    };
  } catch {
    return null;
  }
}

export function calificar(preguntas, respuestas) {
  const falladas = preguntas.filter((p) => respuestas[p.id] !== p.correcta);
  const aciertos = preguntas.length - falladas.length;
  return { aciertos, total: preguntas.length, pct: preguntas.length ? Math.round((aciertos / preguntas.length) * 100) : 0, falladas };
}
