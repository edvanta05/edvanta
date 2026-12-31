/**
 * ============================================================
 *  citasEnOrden.js — Numera las referencias por orden de aparición
 *
 *  El estilo Vancouver numera cada fuente la primera vez que se cita.
 *  Las monografías se escriben con la lista de referencias que resulte
 *  cómoda; aquí se renumeran las citas ([1], [2,3], [4-6]) según se leen
 *  en la página y se reordena la lista. No cambia qué fuente respalda
 *  cada frase, solo su número.
 * ============================================================
 */
import { partesDe } from './orden.js';

const RE = /\[(\d+(?:\s*[,–-]\s*\d+)*)\](?!\()/g;

const expandir = (grupo) => grupo.split(',').flatMap((parte) => {
  const [a, b] = parte.split(/[–-]/).map((n) => Number(n.trim()));
  return b ? Array.from({ length: b - a + 1 }, (_, i) => a + i) : [a];
});

/** Recorre textos anidados en el orden en que se escribieron. */
function recorrer(valor, f) {
  if (typeof valor === 'string') return f(valor);
  if (Array.isArray(valor)) return valor.map((x) => recorrer(x, f));
  if (valor && typeof valor === 'object') return Object.fromEntries(Object.entries(valor).map(([k, v]) => [k, recorrer(v, f)]));
  return valor;
}

/** Correspondencia «número de antes → número nuevo» de un texto con citas. */
export function ordenDeCitas(partes, total) {
  const nuevo = new Map();
  recorrer(partes, (t) => {
    for (const [, g] of t.matchAll(RE)) for (const n of expandir(g)) if (n <= total && !nuevo.has(n)) nuevo.set(n, nuevo.size + 1);
    return t;
  });
  return nuevo;
}

/** El texto con sus citas ya renumeradas: «[3,1]» → «[1,2]», en orden. */
export const renumerar = (texto, nuevo) => texto.replace(RE, (m, g) => {
  const ns = expandir(g);
  if (ns.some((n) => !nuevo.has(n))) return m;
  return `[${[...new Set(ns.map((n) => nuevo.get(n)))].sort((a, b) => a - b).join(',')}]`;
});

export function conCitasEnOrden(p) {
  const refs = p.referencias || [];
  // El mismo orden en que se lee la página: resumen, datos clave y secciones.
  const leido = [p.resumen, p.datosClave, partesDe(p).flatMap((x) => x.secciones)];
  const nuevo = ordenDeCitas(leido, refs.length);
  refs.forEach((_, i) => { if (!nuevo.has(i + 1)) nuevo.set(i + 1, nuevo.size + 1); });
  if (refs.every((_, i) => nuevo.get(i + 1) === i + 1)) return p;
  const cambiar = (v) => recorrer(v, (t) => renumerar(t, nuevo));
  const referencias = [];
  refs.forEach((r, i) => { referencias[nuevo.get(i + 1) - 1] = r; });
  return { ...p, resumen: cambiar(p.resumen), datosClave: cambiar(p.datosClave), secciones: cambiar(p.secciones), referencias };
}
