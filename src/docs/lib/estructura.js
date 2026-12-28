/**
 * Funciones puras del estudio: el esquema de un curso escrito a mano, el
 * reparto de cursos entre redactores (vista previa; el reparto real lo
 * hace el servidor) y el destino seguro tras entrar.
 */
import { DOCS_BASE, esRutaDeDocs } from '../base';

/**
 * Lee un esquema escrito así:
 *
 *   Unidad 1. Fundamentos
 *   - Qué es la farmacovigilancia
 *   - Cómo se reporta
 *   Unidad 2. Casos
 *     Un caso de hospital
 *
 * Una línea que empieza con «-», «*», «•», un número seguido de «)» o una
 * sangría es una clase de la unidad de arriba; cualquier otra, una unidad.
 * Devuelve `[{ title, clases: [{ title }] }]` (máx. 40 unidades y 60 clases
 * por unidad; los títulos se recortan a 200 caracteres).
 */
export function leerEsquema(texto = '') {
  const unidades = [];
  const lineas = String(texto).replace(/\r\n?/g, '\n').split('\n');
  for (const cruda of lineas) {
    if (!cruda.trim()) continue;
    const esClase = /^\s+\S/.test(cruda) || /^\s*([-*•–]|\d+\))\s*/.test(cruda);
    const titulo = cruda.trim().replace(/^([-*•–]|\d+\))\s*/, '').trim().slice(0, 200);
    if (!titulo) continue;
    if (esClase) {
      if (!unidades.length) unidades.push({ title: 'Unidad 1', clases: [] });
      const u = unidades[unidades.length - 1];
      if (u.clases.length < 60) u.clases.push({ title: titulo });
    } else if (unidades.length < 40) {
      unidades.push({ title: titulo, clases: [] });
    }
  }
  return unidades;
}

/** «Unidad 2. Reporte» para una lista; sin repetir «Unidad 2» si el título ya lo trae. */
export function nombreDeUnidad(unidad, indice) {
  const titulo = String(unidad?.title || '').trim();
  return /^(unidad|m[oó]dulo)\s*\d+/i.test(titulo) ? titulo : `Unidad ${indice + 1}. ${titulo}`;
}

/**
 * Cuántos cursos le tocarían a cada redactor. `equitativo` reparte en
 * turnos (el primero de la lista recibe el sobrante); `todos` le asigna
 * cada curso a todos.
 */
export function repartir(cantidad, personas = [], modo = 'equitativo') {
  const n = Math.max(0, Number(cantidad) || 0);
  if (!personas.length) return [];
  if (modo === 'todos') return personas.map((p) => ({ ...p, cursos: n }));
  const base = Math.floor(n / personas.length);
  const resto = n % personas.length;
  return personas.map((p, i) => ({ ...p, cursos: base + (i < resto ? 1 : 0) }));
}

/**
 * A dónde volver después de entrar: solo direcciones internas de Docs y
 * nunca a las pantallas de acceso. Cualquier otra cosa lleva al tablero.
 */
export function destinoSeguro(volver, base = DOCS_BASE) {
  const inicio = base || '/';
  if (typeof volver !== 'string' || !volver.startsWith('/') || volver.startsWith('//') || volver.includes('\\')) return inicio;
  const dentro = base ? esRutaDeDocs(volver) : true;
  if (!dentro) return inicio;
  const resto = base ? volver.slice(base.length) || '/' : volver;
  if (/^\/(entrar|acceso|recuperar)(?:[/?#]|$)/.test(resto)) return inicio;
  return volver;
}

/** Dirección del sitio principal (edvanta.co) desde Docs: absoluta en el subdominio, relativa en /docs. */
export const SITIO_URL = String(import.meta.env?.VITE_SITE_URL || 'https://edvanta.co').replace(/\/+$/, '');
export const urlDelSitio = (path = '/', base = DOCS_BASE) => (base ? path : `${SITIO_URL}${path}`);
