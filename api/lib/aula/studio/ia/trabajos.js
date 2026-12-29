/**
 * ============================================================
 *  trabajos.js — La cola de los agentes de IA
 *
 *  Un trabajo reparte un agente sobre muchos contenidos. La cola vive en la
 *  base: si el servidor se reinicia, sigue donde iba. Cada petición al
 *  modelo queda en aula_studio_ia_consumo, aunque falle, porque se cobra.
 *
 *  Lo que sale es una propuesta. Aplicarla es siempre decisión de una
 *  persona (resolver.js); aquí nada toca un borrador.
 * ============================================================
 */
import { audit } from '../../audit.js';
import { many, one, whereBuilder } from '../../db.js';
import { badRequest, conflict, forbidden, notFound, num, pageResult, paging, str } from '../../http.js';
import { abrirClase, cargar } from '../contenidos.js';
import { exigir, permisosDe, puede } from '../permisos.js';
import { AGENTES } from './agentes.js';
import { gastoDelMes, leerAjustes } from './ajustes.js';
import { ALCANCES, leerAlcance, resolverAlcance } from './alcance.js';
import { costoDe, ErrorDeIA, exigirProveedor, proveedorDe, totalDe } from './proveedor.js';
import { estimar, proponer } from './proponer.js';
import { tieneDatosPersonales } from './validar.js';

const MAX_INTENTOS = 3;
const COLGADO_MS = 25 * 60 * 1000; // más que el tiempo límite de una petición
const ahora = (now) => (typeof now === 'function' ? now() : now || new Date());
const redondo = (n) => Math.round(n * 10000) / 10000;

// ── Vista previa y alta ─────────────────────────────────────
function leerAgente(v) {
  const a = Object.hasOwn(AGENTES, v) ? AGENTES[v] : null;
  if (!a || a.soloDeApoyo) throw badRequest('Elige un agente de la lista.', { field: 'agente' });
  return v;
}

async function preparar(db, body, studio, now) {
  const agente = leerAgente(body.agente);
  const alcance = leerAlcance(body.alcance, studio);
  if (alcance.clase !== 'contenido') exigir(studio, 'ia.masivo');
  const supervisar = body.supervisar === true && !AGENTES[agente].sinModelo && AGENTES[agente].produce !== 'bloques';
  const ajustes = await leerAjustes(db);
  const { items, omitidos } = await resolverAlcance(db, alcance, agente, studio);
  const uso = items.reduce((s, x) => { const e = estimar(x.caracteres, agente, { supervisar }); return { entrada: s.entrada + e.entrada, salida: s.salida + e.salida }; }, { entrada: 0, salida: 0 });
  const usd = redondo(costoDe([{ modelo: ajustes.modelo, ...uso }], ajustes.precios));
  const gasto = await gastoDelMes(db, now);
  return { agente, alcance, supervisar, ajustes, items, omitidos, uso, usd, gasto };
}

export async function vistaPrevia(db, body, { studio, now = new Date() }) {
  exigir(studio, 'ia.usar');
  const p = await preparar(db, body, studio, now);
  return {
    total: p.items.length, sinAbrir: p.items.filter((x) => !x.contenido_id).length, omitidos: p.omitidos,
    muestra: p.items.slice(0, 12).map((x) => ({ titulo: x.titulo, tipo: x.tipo, curso: x.curso })),
    tokensEntrada: p.uso.entrada, tokensSalida: p.uso.salida, estimadoUsd: p.usd, modelo: p.ajustes.modelo, sinModelo: Boolean(AGENTES[p.agente].sinModelo),
    gastoDelMesUsd: p.gasto, presupuestoMensualUsd: p.ajustes.presupuestoMensualUsd, topeTrabajoUsd: p.ajustes.topeTrabajoUsd,
    topeSugeridoUsd: Math.min(p.ajustes.topeTrabajoUsd, Math.max(0.1, Math.ceil(p.usd * 150) / 100)),
  };
}

export async function crearTrabajo(db, body, { studio, actor, ip, now = new Date(), inyectado }) {
  exigir(studio, 'ia.usar');
  const p = await preparar(db, body, studio, now);
  const uno = p.alcance.clase === 'contenido';
  const a = AGENTES[p.agente];
  if (!a.sinModelo) exigirProveedor(inyectado);
  const instruccion = str(body.instruccion, 'instruccion', 'La instrucción', { max: 2000, optional: true }) || '';
  if (tieneDatosPersonales(instruccion)) throw badRequest('Quita de la instrucción los correos, teléfonos y documentos: no se envían datos de personas a la IA.', { field: 'instruccion' });
  if (!p.items.length) throw conflict(p.omitidos.length ? `No hay nada para procesar. ${p.omitidos.map((o) => `${o.motivo} (${o.n})`).join('. ')}.` : 'No hay contenidos en ese alcance.', { code: 'alcance_vacio' });
  if (!uno && Number(body.confirmado) !== p.items.length) throw conflict(`El alcance ahora tiene ${p.items.length} contenidos. Revisa la vista previa y confirma de nuevo.`, { code: 'alcance_cambio', total: p.items.length });
  let tope = p.ajustes.topeTrabajoUsd;
  if (!a.sinModelo) {
    if (body.topeUsd !== undefined && body.topeUsd !== null) tope = num(body.topeUsd, 'topeUsd', 'El tope', { min: 0.01, max: p.ajustes.topeTrabajoUsd });
    if (p.gasto >= p.ajustes.presupuestoMensualUsd) throw conflict(`Se agotó el presupuesto de IA de este mes (${p.ajustes.presupuestoMensualUsd} USD).`, { code: 'presupuesto_agotado' });
    if (p.usd > tope) throw conflict(`El costo estimado (${p.usd.toFixed(2)} USD) pasa el tope de este trabajo (${tope} USD). Reduce el alcance o sube el tope.`, { code: 'tope_bajo' });
  }
  return db.tx(async (tx) => {
    const t = await one(tx, `INSERT INTO aula_studio_trabajos (agente, instruccion, alcance, modelo, tope_usd, estimado_usd, supervisar, creado_por, created_at, updated_at)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $9) RETURNING id`, [p.agente, instruccion, JSON.stringify({ ...p.alcance, masivo: !uno }), a.sinModelo ? null : p.ajustes.modelo, tope, p.usd, p.supervisar, actor.id, now]);
    await tx.query(`INSERT INTO aula_studio_trabajo_items (trabajo_id, contenido_id, lesson_id, created_at, updated_at)
      SELECT $1, NULLIF(c, 0), NULLIF(l, 0), $4, $4 FROM unnest($2::bigint[], $3::bigint[]) WITH ORDINALITY AS x(c, l, o) ORDER BY o ON CONFLICT DO NOTHING`,
    [t.id, p.items.map((x) => x.contenido_id || 0), p.items.map((x) => (x.contenido_id ? 0 : x.lesson_id)), now]);
    await audit(tx, { actor, ip, action: 'studio.ia', entityType: 'studio_trabajo', entityId: t.id, summary: `Trabajo de IA «${a.nombre}» sobre ${p.items.length} contenidos (${ALCANCES[p.alcance.clase].toLowerCase()}).`, after: { alcance: p.alcance, estimadoUsd: p.usd, topeUsd: tope } });
    return { id: t.id, total: p.items.length };
  });
}

// ── Consultar ───────────────────────────────────────────────
export const DE_ITEM = `LEFT JOIN aula_studio_contenidos c ON c.id = i.contenido_id LEFT JOIN aula_lessons l ON l.id = COALESCE(i.lesson_id, c.lesson_id) LEFT JOIN aula_courses k ON k.id = COALESCE(c.course_id, l.course_id)`;
const AUTOR = "NULLIF(btrim(concat_ws(' ', u.first_name, u.last_name)), '')";
/** Lo que una persona puede ver: lo suyo, o todo si lanza trabajos masivos; y siempre dentro de sus cursos. */
function alcanceDePersona(w, studio, actor) {
  if (!puede(studio, 'ia.masivo')) w.and(`t.creado_por = ${w.param(actor.id)}`);
  if (studio.cursos) w.and(`k.id = ANY(${w.param(studio.cursos)}::bigint[])`);
}
const RESUMEN = `SELECT t.id, t.agente, t.instruccion, t.alcance, t.estado, t.modelo, t.tope_usd AS "topeUsd", t.estimado_usd AS "estimadoUsd", t.supervisar, t.aviso, t.created_at AS "creadoEn", t.terminado_en AS "terminadoEn", ${AUTOR} AS "creadoPor", t.creado_por,
    count(*)::int AS total, count(*) FILTER (WHERE i.estado = 'pendiente')::int AS pendiente, count(*) FILTER (WHERE i.estado = 'en_proceso')::int AS en_proceso, count(*) FILTER (WHERE i.estado = 'propuesto')::int AS propuesto,
    count(*) FILTER (WHERE i.estado = 'sin_cambios')::int AS sin_cambios, count(*) FILTER (WHERE i.estado = 'aplicado')::int AS aplicado, count(*) FILTER (WHERE i.estado = 'rechazado')::int AS rechazado,
    count(*) FILTER (WHERE i.estado = 'error')::int AS error, count(*) FILTER (WHERE i.estado = 'cancelado')::int AS cancelado,
    sum(i.costo_usd) AS "costoUsd", sum(i.tokens_entrada)::bigint AS "tokensEntrada", sum(i.tokens_salida)::bigint AS "tokensSalida", min(COALESCE(c.titulo, l.title)) AS primero
  FROM aula_studio_trabajos t JOIN aula_studio_trabajo_items i ON i.trabajo_id = t.id ${DE_ITEM} LEFT JOIN aula_users u ON u.id = t.creado_por`;
const presentar = ({ creado_por: _c, ...t }) => ({ ...t, agenteNombre: AGENTES[t.agente]?.nombre || t.agente, alcanceNombre: ALCANCES[t.alcance.clase] || t.alcance.clase, sinModelo: Boolean(AGENTES[t.agente]?.sinModelo), costoUsd: Number(t.costoUsd) });

export async function listarTrabajos(db, query, { studio, actor }) {
  exigir(studio, 'ia.usar');
  const p = paging(query, { defaultSize: 20, maxSize: 50 });
  const w = whereBuilder(); alcanceDePersona(w, studio, actor);
  if (query.agente) w.and(`t.agente = ${w.param(String(query.agente))}`);
  if (query.masivos === '1') w.and("(t.alcance->>'masivo')::boolean");
  const { total } = await one(db, `SELECT count(DISTINCT t.id)::int AS total FROM aula_studio_trabajos t JOIN aula_studio_trabajo_items i ON i.trabajo_id = t.id ${DE_ITEM} ${w.sql}`, w.params);
  const filas = await many(db, `${RESUMEN} ${w.sql} GROUP BY t.id, u.id ORDER BY t.id DESC LIMIT ${w.param(p.size)} OFFSET ${w.param(p.offset)}`, w.params);
  return pageResult(filas.map(presentar), total, p);
}

export async function obtenerTrabajo(db, id, { studio, actor }) {
  exigir(studio, 'ia.usar');
  const w = whereBuilder(); w.and(`t.id = ${w.param(id)}`); alcanceDePersona(w, studio, actor);
  const t = await one(db, `${RESUMEN} ${w.sql} GROUP BY t.id, u.id`, w.params);
  if (!t) throw notFound('No encontramos ese trabajo.');
  return presentar(t);
}

const N_ALERTAS = "(SELECT count(*)::int FROM jsonb_array_elements(COALESCE(i.propuesta->'cambios', '[]'::jsonb)) z WHERE jsonb_array_length(COALESCE(z->'alertas', '[]'::jsonb)) > 0)";
export async function listarItems(db, trabajoId, query, ctx) {
  await obtenerTrabajo(db, trabajoId, ctx);
  const p = paging(query, { defaultSize: 50, maxSize: 200 });
  const w = whereBuilder(); w.and(`i.trabajo_id = ${w.param(trabajoId)}`);
  if (ctx.studio.cursos) w.and(`k.id = ANY(${w.param(ctx.studio.cursos)}::bigint[])`);
  if (query.estado) w.and(`i.estado = ANY(${w.param(String(query.estado).split(','))}::text[])`);
  const { total } = await one(db, `SELECT count(*)::int AS total FROM aula_studio_trabajo_items i ${DE_ITEM} ${w.sql}`, w.params);
  const filas = await many(db, `SELECT i.id, i.contenido_id AS "contenidoId", i.estado, i.intentos, i.error, i.no_antes AS "noAntes", i.costo_usd AS "costoUsd", COALESCE(c.titulo, l.title) AS titulo, COALESCE(c.tipo, 'clase') AS tipo, k.title AS curso,
      jsonb_array_length(COALESCE(i.propuesta->'cambios', '[]'::jsonb)) AS cambios, ${N_ALERTAS} AS senalados, jsonb_array_length(COALESCE(i.propuesta->'advertencias', '[]'::jsonb)) AS advertencias, i.resuelto_en AS "resueltoEn"
    FROM aula_studio_trabajo_items i ${DE_ITEM} ${w.sql} ORDER BY i.id LIMIT ${w.param(p.size)} OFFSET ${w.param(p.offset)}`, w.params);
  return pageResult(filas, total, p);
}

// ── Cancelar, reanudar ──────────────────────────────────────
export async function cancelarTrabajo(db, id, ctx) {
  await obtenerTrabajo(db, id, ctx);
  await exigirDueno(db, id, ctx);
  const now = ctx.now || new Date();
  await db.tx(async (tx) => {
    const t = await one(tx, "UPDATE aula_studio_trabajos SET estado = 'cancelado', terminado_en = $2, updated_at = $2 WHERE id = $1 AND estado IN ('en_cola', 'en_proceso', 'detenido_presupuesto') RETURNING id", [id, now]);
    if (!t) throw conflict('Este trabajo ya terminó.');
    await tx.query("UPDATE aula_studio_trabajo_items SET estado = 'cancelado', updated_at = $2 WHERE trabajo_id = $1 AND estado = 'pendiente'", [id, now]);
    await audit(tx, { actor: ctx.actor, ip: ctx.ip, action: 'studio.ia', entityType: 'studio_trabajo', entityId: id, summary: `Trabajo de IA ${id} cancelado.` });
  });
  return obtenerTrabajo(db, id, ctx);
}
/** Con alcance por curso no se maneja un trabajo que también toca otros cursos. */
async function exigirDueno(db, id, { studio }) {
  if (!studio.cursos) return;
  const r = await one(db, `SELECT count(*)::int AS n FROM aula_studio_trabajo_items i ${DE_ITEM} WHERE i.trabajo_id = $1 AND (k.id IS NULL OR k.id <> ALL($2::bigint[]))`, [id, studio.cursos]);
  if (r.n) throw forbidden('Este trabajo también incluye contenidos fuera de tus cursos.');
}

/** Vuelve a poner en cola lo que falló o lo que quedó por presupuesto. */
export async function reanudarTrabajo(db, id, body, ctx) {
  const t = await obtenerTrabajo(db, id, ctx);
  await exigirDueno(db, id, ctx);
  const now = ctx.now || new Date();
  if (!t.sinModelo) exigirProveedor(ctx.inyectado);
  if (!['completado', 'detenido_presupuesto'].includes(t.estado) || (t.estado === 'completado' && !t.error)) throw conflict('No hay nada para reintentar en este trabajo.');
  const ajustes = await leerAjustes(db);
  const tope = body.topeUsd === undefined || body.topeUsd === null ? t.topeUsd : num(body.topeUsd, 'topeUsd', 'El tope', { min: 0.01, max: ajustes.topeTrabajoUsd });
  await db.tx(async (tx) => {
    await tx.query("UPDATE aula_studio_trabajo_items SET estado = 'pendiente', intentos = 0, error = NULL, no_antes = NULL, updated_at = $2 WHERE trabajo_id = $1 AND estado = 'error'", [id, now]);
    await tx.query("UPDATE aula_studio_trabajos SET estado = 'en_cola', aviso = NULL, terminado_en = NULL, tope_usd = $3, updated_at = $2 WHERE id = $1", [id, now, tope]);
    await audit(tx, { actor: ctx.actor, ip: ctx.ip, action: 'studio.ia', entityType: 'studio_trabajo', entityId: id, summary: `Trabajo de IA ${id} reanudado.`, after: { topeUsd: tope } });
  });
  return obtenerTrabajo(db, id, ctx);
}

// ── El procesador ───────────────────────────────────────────
/** Barato: decide si vale la pena tomar el candado. */
export const hayTrabajo = async (db) => Boolean(await one(db, "SELECT 1 AS si FROM aula_studio_trabajo_items i JOIN aula_studio_trabajos t ON t.id = i.trabajo_id WHERE i.estado IN ('pendiente', 'en_proceso') AND t.estado IN ('en_cola', 'en_proceso') LIMIT 1"));

const tomar = (db, now, excluir, conModelo) => one(db, `UPDATE aula_studio_trabajo_items SET estado = 'en_proceso', tomado_en = $1, intentos = intentos + 1, updated_at = $1
  WHERE id = (SELECT i.id FROM aula_studio_trabajo_items i JOIN aula_studio_trabajos t ON t.id = i.trabajo_id
    WHERE i.estado = 'pendiente' AND t.estado IN ('en_cola', 'en_proceso') AND (i.no_antes IS NULL OR i.no_antes <= $1) AND NOT (t.id = ANY($2::bigint[])) AND ($3 OR t.modelo IS NULL)
    ORDER BY COALESCE((t.alcance->>'masivo')::boolean, FALSE), t.id, i.id LIMIT 1 FOR UPDATE OF i SKIP LOCKED) AND estado = 'pendiente'
  RETURNING *`, [now, excluir, conModelo]);

/**
 * Procesa la cola hasta vaciarla o hasta `duracionMs`. Quien pidió uno solo
 * desde el editor pasa antes que un trabajo masivo. Devuelve cuentas.
 */
export async function procesarCola(db, { ia = null, fetch, esperaMs, now = () => new Date(), duracionMs = 45_000, maximo = Infinity } = {}) {
  const inicio = Date.now(); const reloj = () => ahora(now);
  const cuentas = { procesados: 0, propuestos: 0, sinCambios: 0, errores: 0, reintentos: 0 };
  // Lo que otro proceso dejó a medias vuelve a la cola; lo que ya falló tres veces, no.
  const limite = new Date(reloj().getTime() - COLGADO_MS);
  await db.query(`UPDATE aula_studio_trabajo_items i SET estado = CASE WHEN t.estado = 'cancelado' THEN 'cancelado' WHEN i.intentos >= $3 THEN 'error' ELSE 'pendiente' END,
      error = CASE WHEN i.intentos >= $3 THEN 'Se interrumpió varias veces antes de terminar.' END, updated_at = $2
    FROM aula_studio_trabajos t WHERE t.id = i.trabajo_id AND i.estado = 'en_proceso' AND i.tomado_en < $1`, [limite, reloj(), MAX_INTENTOS]);
  const ajustes = await leerAjustes(db);
  const proveedor = proveedorDe(ia);
  const reservado = { total: 0, porTrabajo: new Map(), turno: Promise.resolve() };
  const detenidos = []; // trabajos que en esta vuelta no siguen
  const uno = async () => {
    for (;;) {
      if (Date.now() - inicio > duracionMs || cuentas.procesados >= maximo) return;
      cuentas.procesados += 1;
      const item = await tomar(db, reloj(), detenidos, Boolean(proveedor));
      if (!item) { cuentas.procesados -= 1; return; }
      await procesarItem(db, item, { proveedor, ajustes, reservado, detenidos, cuentas, reloj, red: { fetch, esperaMs } });
    }
  };
  await Promise.all(Array.from({ length: ajustes.concurrencia }, uno));
  await db.query(`UPDATE aula_studio_trabajos t SET estado = 'completado', terminado_en = $1, updated_at = $1 WHERE t.estado IN ('en_cola', 'en_proceso')
    AND NOT EXISTS (SELECT 1 FROM aula_studio_trabajo_items i WHERE i.trabajo_id = t.id AND i.estado IN ('pendiente', 'en_proceso'))`, [reloj()]);
  return cuentas;
}

class SinPresupuesto extends Error {}

async function procesarItem(db, item, { proveedor, ajustes, reservado, detenidos, cuentas, reloj, red }) {
  const t = await one(db, "UPDATE aula_studio_trabajos SET estado = CASE WHEN estado = 'en_cola' THEN 'en_proceso' ELSE estado END, updated_at = $2 WHERE id = $1 RETURNING *", [item.trabajo_id, reloj()]);
  const modelo = t.modelo;
  const cerrar = (campos) => {
    const ks = Object.keys(campos);
    // Solo si sigue siendo nuestro: pudo cancelarse o recuperarse mientras tanto.
    return one(db, `UPDATE aula_studio_trabajo_items SET ${ks.map((k, i) => `${k} = $${i + 4}`).join(', ')}, updated_at = $3 WHERE id = $1 AND estado = 'en_proceso' AND intentos = $2 RETURNING id`, [item.id, item.intentos, reloj(), ...ks.map((k) => campos[k])]);
  };
  const cobrar = async (agente, uso) => {
    if (!uso?.length) return;
    await db.tx(async (tx) => {
      for (const u of uso) {
        const x = totalDe([u]);
        await tx.query('INSERT INTO aula_studio_ia_consumo (trabajo_id, item_id, agente, modelo, tokens_entrada, tokens_salida, costo_usd, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)', [t.id, item.id, agente, u.modelo || modelo, x.entrada, x.salida, costoDe([u], ajustes.precios), reloj()]);
      }
      const x = totalDe(uso);
      await tx.query('UPDATE aula_studio_trabajo_items SET tokens_entrada = tokens_entrada + $2, tokens_salida = tokens_salida + $3, costo_usd = costo_usd + $4 WHERE id = $1', [item.id, x.entrada, x.salida, costoDe(uso, ajustes.precios)]);
    });
  };
  /** Cada petición aparta antes su costo probable: varias a la vez no se pasan juntas del presupuesto. */
  const completar = async ({ agente, ...p }) => {
    const entrada = (JSON.stringify(p.mensajes).length + p.sistema.length) / 3.2 + 500;
    const costo = costoDe([{ modelo, entrada, salida: Math.max(1500, entrada * AGENTES[agente].salida * 1.2) }], ajustes.precios);
    const apartar = async () => {
      const { n } = await one(db, 'SELECT COALESCE(sum(costo_usd), 0) AS n FROM aula_studio_ia_consumo WHERE trabajo_id = $1', [t.id]);
      const mio = reservado.porTrabajo.get(t.id) || 0;
      if (Number(n) + mio + costo > t.tope_usd) throw new SinPresupuesto(`Se detuvo al llegar al tope de ${t.tope_usd} USD de este trabajo.`);
      if (await gastoDelMes(db, reloj()) + reservado.total + costo > ajustes.presupuestoMensualUsd) throw new SinPresupuesto(`Se detuvo al llegar al presupuesto del mes (${ajustes.presupuestoMensualUsd} USD).`);
      reservado.porTrabajo.set(t.id, mio + costo); reservado.total += costo;
    };
    // Uno a la vez: dos cuentas simultáneas verían el mismo saldo.
    const turno = reservado.turno.then(apartar);
    reservado.turno = turno.catch(() => {});
    await turno;
    try {
      const r = await proveedor.completar({ ...p, modelo });
      await cobrar(agente, r.uso);
      return r.json;
    } catch (e) {
      if (e instanceof ErrorDeIA) await cobrar(agente, e.uso);
      throw e;
    } finally { reservado.porTrabajo.set(t.id, reservado.porTrabajo.get(t.id) - costo); reservado.total -= costo; }
  };

  try {
    // Con los permisos que la persona tiene HOY, no con los que tenía al lanzarlo.
    const persona = await one(db, "SELECT id, email, role, status FROM aula_users WHERE id = $1 AND deleted_at IS NULL", [t.creado_por]);
    const studio = persona && persona.status === 'active' ? await permisosDe(db, persona) : null;
    if (!studio || !puede(studio, 'ia.usar') || (t.alcance.masivo && !puede(studio, 'ia.masivo'))) {
      await cerrar({ estado: 'cancelado', error: 'Quien lanzó el trabajo ya no tiene permiso.' });
      return;
    }
    const actor = { id: persona.id, email: persona.email };
    let id = item.contenido_id;
    if (!id) {
      id = await abrirClase(db, item.lesson_id, { studio, actor, now: reloj() });
      await db.query('UPDATE aula_studio_trabajo_items SET contenido_id = $2 WHERE id = $1', [item.id, id]);
    }
    const c = await cargar(db, id, studio);
    if (c.estado === 'archivado') { await cerrar({ estado: 'cancelado', error: 'El contenido está archivado.' }); return; }
    const propuesta = await proponer(db, { c, agente: t.agente, instruccion: t.instruccion, supervisar: t.supervisar, completar, red });
    const estado = propuesta.cambios.length ? 'propuesto' : 'sin_cambios';
    const vivo = await one(db, "SELECT 1 AS si FROM aula_studio_trabajos WHERE id = $1 AND estado <> 'cancelado'", [t.id]);
    if (!await cerrar(vivo ? { estado, propuesta: JSON.stringify(propuesta), base_revision: c.revision, error: null } : { estado: 'cancelado' })) return;
    cuentas[estado === 'propuesto' ? 'propuestos' : 'sinCambios'] += 1;
    if (t.aviso) await db.query('UPDATE aula_studio_trabajos SET aviso = NULL WHERE id = $1', [t.id]);
  } catch (e) {
    if (e instanceof SinPresupuesto) {
      detenidos.push(t.id);
      await cerrar({ estado: 'pendiente', intentos: item.intentos - 1 });
      await db.query("UPDATE aula_studio_trabajos SET estado = 'detenido_presupuesto', aviso = $2, updated_at = $3 WHERE id = $1 AND estado IN ('en_cola', 'en_proceso')", [t.id, e.message, reloj()]);
      return;
    }
    if (e instanceof ErrorDeIA && e.deCuenta) {
      // No es culpa del contenido: espera y se dice en el trabajo, sin gastar intentos.
      detenidos.push(t.id);
      const luego = new Date(reloj().getTime() + 10 * 60_000);
      await cerrar({ estado: 'pendiente', intentos: item.intentos - 1, no_antes: luego });
      await db.query("UPDATE aula_studio_trabajo_items SET no_antes = $2 WHERE trabajo_id = $1 AND estado = 'pendiente'", [t.id, luego]);
      await db.query('UPDATE aula_studio_trabajos SET aviso = $2, updated_at = $3 WHERE id = $1', [t.id, `${e.message} Se intentará de nuevo cada 10 minutos.`, reloj()]);
      return;
    }
    const conocido = e instanceof ErrorDeIA || (e.status && e.status < 500);
    if (!conocido) console.error(JSON.stringify({ level: 'error', msg: 'Studio IA: falló un contenido', item: item.id, error: String(e.message).slice(0, 300) }));
    const mensaje = conocido ? e.message : 'Hubo un error al procesar este contenido.';
    if ((e.reintentable || !conocido) && item.intentos < MAX_INTENTOS) {
      cuentas.reintentos += 1;
      await cerrar({ estado: 'pendiente', error: mensaje, no_antes: new Date(reloj().getTime() + Math.max(e.esperaMs || 0, 30_000 * 4 ** (item.intentos - 1))) });
    } else { cuentas.errores += 1; await cerrar({ estado: 'error', error: mensaje }); }
  } finally {
    // Se canceló mientras se trabajaba: nada vuelve a la cola.
    await db.query("UPDATE aula_studio_trabajo_items i SET estado = 'cancelado' FROM aula_studio_trabajos t WHERE t.id = i.trabajo_id AND i.id = $1 AND i.estado = 'pendiente' AND t.estado = 'cancelado'", [item.id]);
  }
}
