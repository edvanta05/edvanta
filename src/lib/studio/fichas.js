/**
 * Los textos publicados de una página con diseño propio, sobre su objeto
 * original, y las relaciones entre páginas. JavaScript puro: lo usan la
 * aplicación (src/lib/contenidoStudio.js) y el prerender.
 */
import { leerRuta, ponerRuta } from '../../../api/lib/estudio/rutas.js';

const clase = (v) => (Array.isArray(v) ? 'lista' : typeof v);

/** Aplica los textos cambiados sobre el original del código. Lo que ya no existe se ignora. */
export function aplicarCambios(original, cambios = []) {
  let d = original;
  for (const { ruta, valor } of cambios) {
    const antes = leerRuta(d, ruta);
    if (antes === undefined || clase(antes) !== clase(valor)) continue;
    d = ponerRuta(d, ruta, valor);
  }
  return d === original ? { ...original } : d;
}

const TITULOS = {
  medicamento: 'Medicamentos', grupo_terapeutico: 'Grupos farmacológicos', patologia: 'Patologías', articulo: 'Artículos', guia: 'Guías',
  caso_clinico: 'Casos clínicos', curso: 'Cursos', clase: 'Clases', comunidad: 'Comunidades', herramienta: 'Herramientas',
};
/** Relaciones por tema, en los dos sentidos y sin repetir: [{ titulo, items: [{ etiqueta, destino }] }]. */
export function relacionesDe(c) {
  const vistos = new Set([c.ruta]);
  const grupos = new Map();
  for (const r of [...(c.relaciones || []), ...(c.enlazadoDesde || [])]) {
    if (vistos.has(r.destino) || !TITULOS[r.relacion]) continue;
    vistos.add(r.destino);
    if (!grupos.has(r.relacion)) grupos.set(r.relacion, []);
    grupos.get(r.relacion).push({ etiqueta: r.etiqueta, destino: r.destino });
  }
  return Object.keys(TITULOS).filter((k) => grupos.has(k)).map((k) => ({ titulo: TITULOS[k], items: grupos.get(k) }));
}
