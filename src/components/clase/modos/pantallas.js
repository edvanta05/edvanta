/**
 * Las pantallas de «Ver»: la misma clase, una idea a la vez. Salen de los
 * datos de la clase, así que toda clase con lectura las tiene. Las pausas de
 * la clase quedan entre las pantallas: se responde sin salir.
 *
 * Si la clase tiene láminas que siguen la voz, las pantallas son esas láminas.
 */
import { partesDeClase, textoLimpio } from '../../../../api/lib/partes-de-clase.js';

const limpiar = (v) => {
  if (typeof v === 'string') return textoLimpio(v);
  if (Array.isArray(v)) return v.map(limpiar);
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === 'src' ? x : limpiar(x)]));
  return v;
};

const FIN = { clave: 'fin', voces: [], capitulo: 'Fin', tipo: 'fin', titulo: 'Terminaste la clase' };
const pausaEn = (d, seccion, capitulo) => (d.pausas || []).filter((x) => x.despuesDe === seccion)
  .map((x, n) => ({ clave: `p${seccion}.${n}`, voz: null, voces: [], capitulo, tipo: 'pausa', titulo: 'Pausa para comprobar', pausa: limpiar(x) }));

/** Una lámina por pantalla, con las partes que se oyen mientras está. */
function pantallasDeLaminas(d, partes, laminas) {
  const lugar = laminas.map((s) => partes.findIndex((p) => p.id === s.voz));
  return laminas.flatMap((s, j) => {
    const desde = j ? lugar[j] : 0;
    const suyas = partes.slice(desde, lugar[j + 1]);
    // La pausa de una sección va cuando se acaba de contar esa sección.
    const cerradas = [...new Set(suyas.filter((p, k) => p.seccion && partes[desde + k + 1]?.seccion !== p.seccion).map((p) => p.seccion))];
    const { capitulo } = partes[Math.max(0, lugar[j])];
    return [
      { clave: `d${j}`, voz: s.voz, voces: suyas.map((p) => p.id), capitulo, tipo: 'lamina', titulo: s.titulo.replaceAll('**', ''), lamina: s, n: j + 1, total: laminas.length },
      ...cerradas.flatMap((x) => pausaEn(d, x, capitulo)),
    ];
  });
}

export function pantallasDeClase(d) {
  const partes = partesDeClase(d);
  const laminas = d.presentaciones?.find((p) => p.estilo === 'lamina' && p.diapositivas.every((s) => s.voz))?.diapositivas;
  if (laminas) return [...pantallasDeLaminas(d, partes, laminas), { ...FIN, voz: null }];
  const portada = d.ilustraciones?.find((m) => m.despuesDe === 0) || null;
  const pantallas = partes.flatMap((p, i) => {
    const base = { clave: p.id, voz: p.id, voces: [p.id], capitulo: p.capitulo };
    const propia = i === 0 ? { ...base, tipo: 'portada', titulo: p.titulo, texto: p.texto, imagen: portada }
      : p.items ? { ...base, tipo: 'lista', titulo: p.titulo, items: p.items }
        : p.imagen !== undefined ? { ...base, tipo: 'imagen', titulo: p.titulo, imagen: limpiar(d.ilustraciones[p.imagen]) }
          : p.figura !== undefined ? { ...base, tipo: 'figura', titulo: p.titulo, figura: limpiar(d.figuras[p.figura]) }
            : { ...base, tipo: 'texto', titulo: p.titulo, texto: p.texto, primera: p.primera };
    const cierra = p.seccion && partes[i + 1]?.seccion !== p.seccion;
    return [propia, ...(cierra ? pausaEn(d, p.seccion, p.capitulo) : [])];
  });
  return [...pantallas, { ...FIN, voz: null }];
}
