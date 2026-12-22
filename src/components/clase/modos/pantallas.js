/**
 * Las pantallas de «Ver»: la misma clase, una idea a la vez. Salen de los
 * datos de la clase, así que toda clase con lectura las tiene. Las pausas de
 * la clase quedan entre las pantallas: se responde sin salir.
 */
import { partesDeClase, textoLimpio } from '../../../../api/lib/partes-de-clase.js';

const limpiar = (v) => {
  if (typeof v === 'string') return textoLimpio(v);
  if (Array.isArray(v)) return v.map(limpiar);
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === 'src' ? x : limpiar(x)]));
  return v;
};

export function pantallasDeClase(d) {
  const partes = partesDeClase(d);
  const portada = d.ilustraciones?.find((m) => m.despuesDe === 0) || null;
  const pantallas = partes.flatMap((p, i) => {
    const base = { clave: p.id, voz: p.id, capitulo: p.capitulo };
    const propia = p.id === 'situacion' ? { ...base, tipo: 'portada', titulo: p.titulo, texto: p.texto, imagen: portada }
      : p.items ? { ...base, tipo: 'lista', titulo: p.titulo, items: p.items }
        : p.imagen !== undefined ? { ...base, tipo: 'imagen', titulo: p.titulo, imagen: limpiar(d.ilustraciones[p.imagen]) }
          : p.figura !== undefined ? { ...base, tipo: 'figura', titulo: p.titulo, figura: limpiar(d.figuras[p.figura]) }
            : { ...base, tipo: 'texto', titulo: p.titulo, texto: p.texto, primera: p.primera };
    const cierra = p.seccion && partes[i + 1]?.seccion !== p.seccion;
    const pausas = cierra ? (d.pausas || []).filter((x) => x.despuesDe === p.seccion) : [];
    return [propia, ...pausas.map((x, n) => ({ clave: `p${p.seccion}.${n}`, voz: null, capitulo: p.capitulo, tipo: 'pausa', titulo: 'Pausa para comprobar', pausa: limpiar(x) }))];
  });
  return [...pantallas, { clave: 'fin', voz: null, capitulo: 'Fin', tipo: 'fin', titulo: 'Terminaste la clase' }];
}
