/** De la biblioteca de referencias a la cita escrita. */
import { many } from '../db.js';
import { enlaceDeReferencia, vancouver } from '../../estudio/vancouver.js';

export const citaDe = (r) => (r.cita_libre && r.estado !== 'verificada' ? r.cita_libre : vancouver(r));

export async function cargarReferencias(db, ids) {
  if (!ids.length) return new Map();
  // Una referencia unida a otra se lee como la que quedó, con el id que está escrito en el texto.
  const filas = await many(db, `SELECT q.*, r.id AS pedida FROM aula_studio_referencias r JOIN aula_studio_referencias q ON q.id = COALESCE(r.fusionada_en, r.id) WHERE r.id = ANY($1::bigint[])`, [ids]);
  return new Map(filas.map(({ pedida, ...r }) => [pedida, { ...r, id: pedida, vigente_id: r.id }]));
}

/** [{ id, cita, url }] en el orden pedido. */
export async function referenciasPublicas(db, ids) {
  const m = await cargarReferencias(db, ids);
  return ids.filter((id) => m.has(id)).map((id) => ({ id, cita: citaDe(m.get(id)), url: enlaceDeReferencia(m.get(id)) }));
}

/** Problemas y avisos de las fuentes de un contenido antes de publicar. */
export async function revisarReferencias(db, ids) {
  const m = await cargarReferencias(db, ids);
  const problemas = [];
  const faltan = ids.filter((id) => !m.has(id) || m.get(id).archivada_en);
  if (faltan.length) problemas.push({ ruta: 'referencias', mensaje: `El texto cita referencias que ya no están en la biblioteca: ${faltan.join(', ')}.` });
  for (const id of ids) {
    const r = m.get(id);
    if (r?.estado === 'retractada') problemas.push({ ruta: 'referencias', mensaje: `«${r.titulo.slice(0, 90)}» fue retractada. Cámbiala antes de publicar.` });
    if (r?.estado === 'no_encontrada') problemas.push({ ruta: 'referencias', mensaje: `«${r.titulo.slice(0, 90)}» no se pudo encontrar en su base de datos. Corrígela o quítala.` });
  }
  const pendientes = ids.filter((id) => m.get(id)?.estado === 'pendiente').length;
  return { problemas, avisos: pendientes ? [{ ruta: 'referencias', mensaje: `${pendientes === 1 ? 'Hay 1 referencia pendiente' : `Hay ${pendientes} referencias pendientes`} de verificar.` }] : [] };
}
