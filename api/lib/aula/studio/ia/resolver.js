/**
 * Una persona decide sobre una propuesta: aprueba, edita o rechaza cada
 * cambio. Lo aprobado entra al BORRADOR como versión de clase «ia»; nunca
 * publica ni aprueba el contenido.
 */
import { audit } from '../../audit.js';
import { many, one } from '../../db.js';
import { badRequest, conflict, notFound } from '../../http.js';
import { idsCitados } from '../../../estudio/citas.js';
import { leerRuta } from '../../../estudio/rutas.js';
import { cargarReferencias } from '../citar.js';
import { cargar, guardar } from '../contenidos.js';
import { conTextos, FORMATOS } from '../formatos.js';
import { exigir, puede } from '../permisos.js';
import { AGENTES } from './agentes.js';
import { obtenerTrabajo } from './trabajos.js';
import { clavesDeBloque, conBloque } from './validar.js';
import { aplicarOrden } from './vancouver.js';

const ESTADOS = { pendiente: 'En cola', en_proceso: 'Trabajando', propuesto: 'Por revisar', sin_cambios: 'Sin cambios', aplicado: 'Aplicado', rechazado: 'Rechazado', error: 'Error', cancelado: 'Cancelado' };

/** ¿El cambio todavía cabe en el borrador de hoy? */
export function sigueVigente(x, c) {
  if (x.tipo === 'texto') return leerRuta(c.datos, x.ruta) === x.antes;
  if (x.tipo === 'seo') return (c.seo?.[x.ruta] || '') === x.antes;
  if (x.tipo === 'bloque') return clavesDeBloque(c.formato, c.datos).includes(String(x.despuesDe)) || !x.despuesDe;
  if (x.tipo === 'orden') { const lista = x.ruta ? leerRuta(c.datos, x.ruta)?.referencias : c.datos.referencias; return Boolean(lista) && lista.map((r, i) => `${i + 1}. ${r.cita ?? r.texto}`).join('\n') === x.antes; }
  return false;
}

async function cargarItem(db, id, { studio }, { bloquear = false } = {}) {
  exigir(studio, 'ia.usar');
  if (bloquear) await db.query('SELECT id FROM aula_studio_trabajo_items WHERE id = $1 FOR UPDATE', [id]);
  const i = await one(db, `SELECT i.*, t.agente, t.instruccion, t.modelo, NULLIF(btrim(concat_ws(' ', u.first_name, u.last_name)), '') AS resuelto_por_nombre
    FROM aula_studio_trabajo_items i JOIN aula_studio_trabajos t ON t.id = i.trabajo_id LEFT JOIN aula_users u ON u.id = i.resuelto_por WHERE i.id = $1`, [id]);
  if (!i || !i.contenido_id) throw notFound('Esa propuesta todavía no existe.');
  const c = await cargar(db, i.contenido_id, studio);
  return { i, c };
}

/** En qué parte del contenido está un cambio, para nombrarla en pantalla. */
function lugarDe(ruta, c) {
  const m = /^(bloques|secciones)\.(\d+)/.exec(ruta || '');
  if (!m) return null;
  const x = c.datos[m[1]]?.[Number(m[2])];
  return { parte: m[1], n: Number(m[2]) + 1, tipo: x?.tipo || x?.type || null, titulo: String(x?.titulo || '').slice(0, 120) || null, detalle: x?.type === 'experiencia' ? /\.data\.([a-zA-Z]+(?:\.\d+)?)/.exec(ruta)?.[1].replace(/\.(\d+)$/, (_t, k) => ` ${Number(k) + 1}`) || null : null };
}

function presentar(i, c) {
  const abierta = i.estado === 'propuesto';
  return {
    id: i.id, trabajoId: i.trabajo_id, estado: i.estado, estadoNombre: ESTADOS[i.estado], agente: i.agente, agenteNombre: AGENTES[i.agente]?.nombre || i.agente, instruccion: i.instruccion, modelo: i.modelo, error: i.error,
    contenido: { id: c.id, titulo: c.titulo, tipo: c.tipo, formato: c.formato, estado: c.estado, revision: c.revision },
    propuesta: i.propuesta ? { ...i.propuesta, cambios: (i.propuesta.cambios || []).map((x) => ({ ...x, vigente: abierta ? sigueVigente(x, c) : undefined, lugar: x.tipo === 'texto' ? lugarDe(x.ruta, c) : null })) } : null,
    // El número de cada cita es el del borrador de hoy.
    citas: FORMATOS[c.formato].referenciasCitadas(c.datos),
    costoUsd: Number(i.costo_usd), creadaEn: i.created_at, resueltaEn: i.resuelto_en, resueltaPor: i.resuelto_por_nombre,
  };
}
export async function obtenerItem(db, id, ctx) { const { i, c } = await cargarItem(db, id, ctx); return presentar(i, c); }

/** Las propuestas recientes de un contenido, para el editor. */
export async function itemsDeContenido(db, contenidoId, ctx) {
  exigir(ctx.studio, 'ia.usar');
  await cargar(db, contenidoId, ctx.studio);
  return (await many(db, `SELECT i.id, i.trabajo_id AS "trabajoId", i.estado, i.error, t.agente, i.created_at AS "creadaEn", i.resuelto_en AS "resueltaEn", jsonb_array_length(COALESCE(i.propuesta->'cambios', '[]'::jsonb)) AS cambios
    FROM aula_studio_trabajo_items i JOIN aula_studio_trabajos t ON t.id = i.trabajo_id WHERE i.contenido_id = $1 ORDER BY i.id DESC LIMIT 15`, [contenidoId])).map((x) => ({ ...x, estadoNombre: ESTADOS[x.estado], agenteNombre: AGENTES[x.agente]?.nombre || x.agente }));
}

/** El borrador con los cambios elegidos. Primero textos, luego el orden de citas y al final los bloques: así ninguna ruta se corre. */
function aplicar(c, elegidos) {
  const ctx = { base: c.datos, comercial: false };
  let datos = conTextos(c.formato, c.datos, elegidos.filter((x) => x.tipo === 'texto').map((x) => ({ ruta: x.ruta, texto: x.despues })), ctx);
  for (const x of elegidos.filter((y) => y.tipo === 'orden')) datos = aplicarOrden(c.formato, datos, x.ruta);
  for (const x of elegidos.filter((y) => y.tipo === 'bloque').reverse()) datos = conBloque(c.formato, datos, x, ctx);
  const deSeo = elegidos.filter((x) => x.tipo === 'seo');
  return { datos: deSeo.length === elegidos.length ? undefined : datos, seo: deSeo.length ? { ...c.seo, ...Object.fromEntries(deSeo.map((x) => [x.ruta, x.despues])) } : undefined };
}

/**
 * aprobar: ids de los cambios que entran (los demás quedan rechazados).
 * editados: { id: texto } corregido por la persona.
 */
export async function resolverItem(db, id, { aprobar, editados = {} }, ctx) {
  const { actor, ip, now = new Date() } = ctx;
  if (!Array.isArray(aprobar)) throw badRequest('Indica qué cambios apruebas.', { field: 'aprobar' });
  const r = await db.tx(async (tx) => {
    const { i, c } = await cargarItem(tx, id, ctx, { bloquear: true });
    if (!puede(ctx.studio, 'contenido.editar')) exigir(ctx.studio, 'seo.editar');
    if (i.estado !== 'propuesto') throw conflict('Esta propuesta ya se resolvió.', { code: 'ya_resuelta' });
    const cambios = i.propuesta.cambios;
    const elegidos = cambios.filter((x) => aprobar.includes(x.id)).map((x) => (typeof editados[x.id] === 'string' && ['texto', 'seo'].includes(x.tipo) && editados[x.id].trim() && editados[x.id] !== x.despues ? { ...x, despues: editados[x.id], editado: true } : x));
    if (aprobar.some((x) => !cambios.some((y) => y.id === x))) throw badRequest('Uno de los cambios ya no está en la propuesta. Recarga.', { field: 'aprobar' });
    if (!elegidos.length) {
      await tx.query("UPDATE aula_studio_trabajo_items SET estado = 'rechazado', resuelto_por = $2, resuelto_en = $3, updated_at = $3 WHERE id = $1", [id, actor.id, now]);
      await audit(tx, { actor, ip, action: 'studio.ia', entityType: 'studio', entityId: c.id, courseId: c.course_id, summary: `Propuesta de IA «${AGENTES[i.agente].nombre}» rechazada en «${c.titulo}».` });
      return { estado: 'rechazado' };
    }
    // El borrador cambió: se compara de nuevo y la persona confirma sobre lo de hoy.
    if (c.revision !== i.base_revision) {
      await tx.query('UPDATE aula_studio_trabajo_items SET base_revision = $2, updated_at = $3 WHERE id = $1', [id, c.revision, now]);
      return { cambio: true };
    }
    if (elegidos.some((x) => !sigueVigente(x, c))) throw conflict('Uno de los textos elegidos ya no es el mismo en el borrador. Quítalo de la selección.', { code: 'no_vigente' });
    const citas = idsCitados(elegidos.filter((x) => x.editado).map((x) => x.despues));
    const hay = await cargarReferencias(tx, citas);
    if (citas.some((x) => !hay.has(x))) throw badRequest('Tu corrección cita una referencia que no existe en la biblioteca.', { field: 'editados' });
    const { datos, seo } = aplicar(c, elegidos);
    if (datos) { const antes = new Set(FORMATOS[c.formato].problemas(c.datos).map((p) => p.mensaje)); const peor = FORMATOS[c.formato].problemas(datos).find((p) => !antes.has(p.mensaje)); if (peor) throw badRequest(`Así el contenido queda con un problema: ${peor.mensaje}`, { field: 'editados' }); }
    const g = await guardar(tx, c.id, { revision: c.revision, ...(datos ? { datos } : {}), ...(seo ? { seo } : {}) }, { ...ctx, clase: 'ia', motivo: `Propuesta de IA «${AGENTES[i.agente].nombre}», ${elegidos.length} de ${cambios.length} cambios aprobados` });
    const decididos = cambios.map((x) => { const e = elegidos.find((y) => y.id === x.id); return e ? { ...e, decision: 'aprobado' } : { ...x, decision: 'rechazado' }; });
    await tx.query("UPDATE aula_studio_trabajo_items SET estado = 'aplicado', propuesta = $4, resuelto_por = $2, resuelto_en = $3, updated_at = $3 WHERE id = $1", [id, actor.id, now, JSON.stringify({ ...i.propuesta, cambios: decididos })]);
    await audit(tx, { actor, ip, action: 'studio.ia', entityType: 'studio', entityId: c.id, courseId: c.course_id, summary: `Propuesta de IA «${AGENTES[i.agente].nombre}» aplicada al borrador de «${c.titulo}»: ${elegidos.length} de ${cambios.length} cambios.`, after: { item: id, version: g.version, editados: elegidos.filter((x) => x.editado).length } });
    return { estado: 'aplicado', version: g.version, revision: g.revision, aplicados: elegidos.length };
  });
  if (r.cambio) throw conflict('El borrador cambió después de esta propuesta. La comparamos otra vez con lo de hoy: revisa y vuelve a aprobar.', { code: 'borrador_cambio' });
  return r;
}

/** Aprueba o rechaza un lote, de a pocos: la pantalla repite hasta que no queden. */
export async function resolverLote(db, trabajoId, { accion, incluirSenalados = false, despuesDe = 0 }, ctx) {
  if (!['aprobar', 'rechazar'].includes(accion)) throw badRequest('Elige aprobar o rechazar.', { field: 'accion' });
  await obtenerTrabajo(db, trabajoId, ctx);
  const LOTE = 25;
  const filas = await many(db, "SELECT i.id, i.propuesta, i.base_revision, i.contenido_id FROM aula_studio_trabajo_items i JOIN aula_studio_contenidos c ON c.id = i.contenido_id WHERE i.trabajo_id = $1 AND i.estado = 'propuesto' AND i.id > $2 AND ($3::bigint[] IS NULL OR c.course_id = ANY($3::bigint[])) ORDER BY i.id LIMIT $4", [trabajoId, Number(despuesDe) || 0, ctx.studio.cursos, LOTE]);
  const r = { aplicados: 0, rechazados: 0, senalados: 0, cambiados: 0, fallidos: 0, despuesDe: filas.at(-1)?.id || 0, hayMas: filas.length === LOTE };
  for (const f of filas) {
    const cambios = f.propuesta.cambios;
    if (accion === 'aprobar' && !incluirSenalados && cambios.some((x) => x.alertas?.length)) { r.senalados += 1; continue; }
    try {
      const x = await resolverItem(db, f.id, { aprobar: accion === 'aprobar' ? cambios.map((y) => y.id) : [] }, ctx);
      r[x.estado === 'aplicado' ? 'aplicados' : 'rechazados'] += 1;
    } catch (e) {
      if (!e.status || e.status >= 500 || e.status === 403) throw e;
      r[['borrador_cambio', 'no_vigente'].includes(e.extra?.code) ? 'cambiados' : 'fallidos'] += 1;
    }
  }
  return r;
}
