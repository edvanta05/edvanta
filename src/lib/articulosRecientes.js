/**
 * Artículos recientes de las filas del inicio (21-dic-2026).
 *
 * La fila «Artículos» del inicio de profesionales y del de pacientes
 * importaba el índice completo de artículos (1,6 MB de JavaScript) para
 * mostrar 12 tarjetas. Ahora el build guarda esas 12 tarjetas en
 * /datos/articulos-recientes.json (scripts/articulos-recientes.mjs) y la
 * página solo descarga ese archivo. Si el archivo no está (servidor de
 * desarrollo, pruebas o un fallo), se usa el índice completo como antes.
 *
 * `elegirRecientes` es la única regla de selección: la usan el build y el
 * respaldo, así que ambos muestran las mismas tarjetas.
 */
import { portadaDeArticulo } from '../data/edvanta/catalogoInicio.js';

export const RUTA_RECIENTES = '/datos/articulos-recientes.json';
export const CANTIDAD_GUARDADA = 12;
export const PUBLICOS = ['profesionales', 'pacientes'];

const deSalud = (a) => a.publico === 'pacientes' || a.marca === 'contigo' || a.marca === 'fst';

/** Lo que necesita TarjetaArticulo, nada más. */
const comoTarjeta = (a) => ({
  id: a.id, slug: a.slug, title: a.title, category: a.category, image: a.image, readingTime: a.readingTime,
});

/**
 * Los más recientes del público, por fecha de publicación (la de
 * actualización la tienen casi todos el mismo día), con a lo sumo dos por
 * portada para que la fila no repita la misma imagen.
 */
export function elegirRecientes(articulos, publico = 'profesionales', cantidad = CANTIDAD_GUARDADA) {
  const delPublico = articulos.filter((a) => (publico === 'pacientes' ? deSalud(a) : !deSalud(a)));
  const recientes = [...delPublico].sort((x, y) => String(y.date || '').localeCompare(String(x.date || '')));
  const usos = {};
  const elegidos = [];
  for (const a of recientes) {
    const portada = portadaDeArticulo(a);
    if ((usos[portada] || 0) >= 2) continue;
    usos[portada] = (usos[portada] || 0) + 1;
    elegidos.push(comoTarjeta(a));
    if (elegidos.length >= cantidad) break;
  }
  return elegidos;
}

/** El contenido de /datos/articulos-recientes.json. */
export function recientesPorPublico(articulos) {
  return Object.fromEntries(PUBLICOS.map((p) => [p, elegirRecientes(articulos, p, CANTIDAD_GUARDADA)]));
}

/** Carga las tarjetas: primero el archivo del build; si falla, el índice completo. */
export async function cargarRecientes(publico, cantidad, pedir = globalThis.fetch) {
  if (cantidad <= CANTIDAD_GUARDADA && typeof pedir === 'function') {
    try {
      const r = await pedir(RUTA_RECIENTES, { headers: { accept: 'application/json' } });
      const tipo = r.ok ? r.headers.get('content-type') || '' : '';
      if (tipo.includes('json')) {
        const datos = await r.json();
        const lista = Array.isArray(datos?.[publico]) ? datos[publico] : null;
        if (lista?.length) return lista.slice(0, cantidad);
      }
    } catch { /* sin archivo: se usa el índice */ }
  }
  const { articulos } = await import('../data/articulos');
  return elegirRecientes(articulos, publico, cantidad);
}
