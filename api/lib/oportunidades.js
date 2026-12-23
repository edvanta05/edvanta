/**
 * ============================================================
 *  oportunidades.js — El embudo de ventas de Edvanta
 *
 *  Una oportunidad es una venta en conversación: a quién, qué, cuánto y
 *  qué sigue. Avanza por etapas hasta «ganada» o «perdida».
 *
 *   · Al ganarla se crea la venta en ventas_servicios, en la misma
 *     transacción y una sola vez: el ingreso aparece en Finanzas sin
 *     volver a escribirlo.
 *   · Una oportunidad ganada no se mueve. Si la venta se cae, se anula
 *     la venta en Assist (queda el rastro de las dos cosas).
 *   · Una solicitud de la web se convierte en oportunidad una sola vez.
 *   · Nada se borra.
 * ============================================================
 */
import { many, one } from './aula/db.js';
import { badRequest, bogotaYmd, conflict, notFound } from './aula/http.js';
import { registrarVentaServicio } from './ventas.js';

export const ETAPAS = Object.freeze({
  nueva: 'Nueva', contactada: 'Contactada', propuesta: 'Propuesta enviada', negociacion: 'En negociación', ganada: 'Ganada', perdida: 'Perdida',
});
export const ABIERTAS = Object.freeze(['nueva', 'contactada', 'propuesta', 'negociacion']);

const COLUMNAS = `o.*, to_char(o.siguiente_fecha, 'YYYY-MM-DD') AS proxima`;
const aOportunidad = (r) => ({
  id: Number(r.id), nombre: r.nombre, correo: r.correo, telefono: r.telefono, institucion: r.institucion, servicio: r.servicio,
  valor: r.valor === null ? null : Number(r.valor), etapa: r.etapa, siguienteAccion: r.siguiente_accion, siguienteFecha: r.proxima,
  nota: r.nota, motivoPerdida: r.motivo_perdida, solicitudId: r.solicitud_id === null ? null : Number(r.solicitud_id),
  ventaId: r.venta_id === null ? null : Number(r.venta_id), etapaDesde: r.etapa_desde, cerradaEl: r.cerrada_el, creadaEl: r.created_at,
});

/** Las abiertas, lo cerrado en los últimos 90 días y las cifras del embudo. */
export async function tableroDeVentas(db, { now = new Date() } = {}) {
  const desde = new Date(now.getTime() - 90 * 86400000);
  const filas = (await many(
    db,
    `SELECT ${COLUMNAS} FROM ventas_oportunidades o
      WHERE o.etapa = ANY($1) OR o.cerrada_el >= $2
      ORDER BY o.siguiente_fecha NULLS LAST, o.id DESC LIMIT 1000`,
    [ABIERTAS, desde],
  )).map(aOportunidad);
  const hoy = bogotaYmd(now);
  const de = (etapa) => filas.filter((o) => o.etapa === etapa);
  const suma = (xs) => xs.reduce((s, o) => s + (o.valor || 0), 0);
  const abiertas = filas.filter((o) => ABIERTAS.includes(o.etapa));
  const [ganadas, perdidas] = [de('ganada'), de('perdida')];
  return {
    hoy, etapas: ETAPAS, items: filas,
    cifras: {
      abiertas: abiertas.length, valorAbierto: suma(abiertas),
      vencidas: abiertas.filter((o) => o.siguienteFecha && o.siguienteFecha < hoy).length,
      paraHoy: abiertas.filter((o) => o.siguienteFecha === hoy).length,
      sinAccion: abiertas.filter((o) => !o.siguienteFecha).length,
      ganadas: ganadas.length, valorGanado: suma(ganadas), perdidas: perdidas.length,
      // De lo que se cerró, cuánto se ganó.
      cierre: ganadas.length + perdidas.length ? Math.round((ganadas.length / (ganadas.length + perdidas.length)) * 100) : null,
    },
    porEtapa: Object.keys(ETAPAS).map((k) => ({ etapa: k, nombre: ETAPAS[k], n: de(k).length, valor: suma(de(k)) })),
  };
}

export async function crearOportunidad(db, d, actor = null) {
  return aOportunidad(await one(
    db,
    `INSERT INTO ventas_oportunidades AS o (nombre, correo, telefono, institucion, servicio, valor, siguiente_accion, siguiente_fecha, nota, creada_por)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING ${COLUMNAS}`,
    [d.nombre, d.correo, d.telefono, d.institucion, d.servicio, d.valor, d.siguienteAccion, d.siguienteFecha, d.nota, actor?.id ?? null],
  ));
}

/** Pasa una solicitud de la web al embudo. La segunda vez avisa, no duplica. */
export async function oportunidadDeSolicitud(db, solicitudId, { servicio, valor = null }, actor = null) {
  return db.tx(async (tx) => {
    const s = await one(tx, 'SELECT * FROM solicitudes WHERE id = $1 FOR UPDATE', [solicitudId]);
    if (!s) throw notFound('Esa solicitud no existe.');
    if (await one(tx, 'SELECT 1 FROM ventas_oportunidades WHERE solicitud_id = $1', [solicitudId])) {
      throw conflict('Esa solicitud ya está en el embudo de ventas.');
    }
    const fila = await one(
      tx,
      `INSERT INTO ventas_oportunidades AS o (nombre, correo, telefono, institucion, servicio, valor, nota, solicitud_id, creada_por)
       VALUES ($1, lower(btrim($2)), $3, $4, $5, $6, $7, $8, $9) RETURNING ${COLUMNAS}`,
      [s.nombre.slice(0, 160), s.correo, s.whatsapp?.slice(0, 40) ?? null, s.institucion?.slice(0, 200) ?? null, servicio, valor, s.mensaje, solicitudId, actor?.id ?? null],
    );
    await tx.query("UPDATE solicitudes SET estado = 'en_conversacion', updated_at = NOW() WHERE id = $1 AND estado = 'nueva'", [solicitudId]);
    return aOportunidad(fila);
  });
}

/**
 * Cambia datos o etapa. `cambios` trae solo lo que cambia.
 * @returns {{ antes, ahora, venta }} venta = la creada al ganar, o null.
 */
export async function moverOportunidad(db, id, cambios, { actor = null, now = new Date() } = {}) {
  return db.tx(async (tx) => {
    const antes = await one(tx, `SELECT ${COLUMNAS} FROM ventas_oportunidades o WHERE o.id = $1 FOR UPDATE`, [id]);
    if (!antes) throw notFound('Esa oportunidad no existe.');
    if (antes.etapa === 'ganada') throw conflict('Esta venta ya se ganó. Si se cayó, anula la venta en Atención › Ventas.');
    const f = { ...aOportunidad(antes), ...cambios };
    const cambiaEtapa = f.etapa !== antes.etapa;
    if (f.etapa === 'ganada' && !(f.valor > 0)) throw badRequest('Escribe por cuánto se cerró la venta.', { field: 'valor' });
    if (f.etapa === 'perdida' && !f.motivoPerdida) throw badRequest('Escribe por qué se perdió: sirve para la próxima.', { field: 'motivoPerdida' });
    const cerrada = !ABIERTAS.includes(f.etapa);
    let venta = null;
    if (f.etapa === 'ganada') {
      venta = await registrarVentaServicio(tx, {
        correo: f.correo, nombre: f.nombre, servicio: f.servicio, valor: f.valor, vendidaEl: now, actor,
        nota: `Del embudo de ventas${f.institucion ? ` · ${f.institucion}` : ''}`,
      });
    }
    const fila = await one(
      tx,
      `UPDATE ventas_oportunidades o SET nombre = $2, correo = $3, telefono = $4, institucion = $5, servicio = $6, valor = $7, etapa = $8,
              siguiente_accion = $9, siguiente_fecha = $10, nota = $11, motivo_perdida = $12, venta_id = $13,
              etapa_desde = CASE WHEN $14 THEN $15::timestamptz ELSE o.etapa_desde END,
              cerrada_el = CASE WHEN NOT $16 THEN NULL WHEN $14 THEN $15::timestamptz ELSE o.cerrada_el END,
              updated_at = $15::timestamptz
        WHERE o.id = $1 RETURNING ${COLUMNAS}`,
      [id, f.nombre, f.correo, f.telefono, f.institucion, f.servicio, f.valor, f.etapa,
        cerrada ? null : f.siguienteAccion, cerrada ? null : f.siguienteFecha, f.nota,
        f.etapa === 'perdida' ? f.motivoPerdida : null, venta ? venta.id : null, cambiaEtapa, now, cerrada],
    );
    return { antes: aOportunidad(antes), ahora: aOportunidad(fila), venta };
  });
}
