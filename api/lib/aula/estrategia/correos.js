/**
 * Qué rinde cada correo: a cuánta gente llegó, cuánta hizo clic y cuántas
 * compras hubo en los 7 días siguientes.
 *
 * Cada compra se le anota a un solo correo: el último que esa persona
 * recibió antes de pagar, dentro de 7 días. «Después de» no es «por»: parte
 * de esa gente habría comprado igual, y así se dice en la pantalla. Los
 * recibos y avisos de la cuenta no compiten: solo los correos que buscan algo.
 */
import { AUTOMATICOS, PLANTILLA_CAMPANA } from '../correos-panel.js';
import { many } from '../db.js';
import { wilson } from './nucleo.js';
import { DIA, ventasPagadas } from './ventas.js';

export const PLANTILLAS = Object.freeze({
  'pago-pendiente': 'Pago sin terminar', 'curso-completado': 'Curso terminado: tu certificado', 'certificado-por-vencer': 'Oferta por vencer',
  'bienvenida-curso': 'Bienvenida al curso', 'reactivacion-curso': 'Retoma tu curso', 'novedades': 'Novedades',
  ...Object.fromEntries(Object.entries(AUTOMATICOS).map(([k, a]) => [k, a.nombre])),
});
const VENTANA = 7;

export async function rendimientoDeCorreos(db, { dias = 90, now = new Date() } = {}) {
  const desde = new Date(now.getTime() - dias * DIA);
  const hasta = new Date(now.getTime() + 1);
  const envios = await many(db, `
    SELECT e.id, lower(e.correo) AS correo, e.plantilla, e.clave, e.created_at,
           bool_or(ev.tipo = 'clic') AS clic, bool_or(ev.tipo IN ('entregado', 'abierto', 'clic')) AS llego,
           bool_or(ev.tipo IN ('rebote', 'fallido', 'suprimido')) AS rebote, bool_or(ev.tipo = 'queja') AS queja
      FROM embudo_correos e LEFT JOIN crm_correo_eventos ev ON e.resend_id IS NOT NULL AND ev.resend_id = e.resend_id AND ev.correo = lower(e.correo)
     WHERE e.enviado AND e.created_at >= $1 AND e.created_at < $2 AND (e.plantilla = ANY($3::text[]) OR e.plantilla = $4)
     GROUP BY e.id ORDER BY e.created_at`, [desde, hasta, Object.keys(PLANTILLAS), PLANTILLA_CAMPANA]);
  const campanas = new Map((await many(db, 'SELECT id, asunto FROM correos_campanas')).map((c) => [String(c.id), c.asunto]));
  const filas = new Map();
  const deCorreo = new Map();
  for (const e of envios) {
    const esCampana = e.plantilla === PLANTILLA_CAMPANA;
    const k = esCampana ? `campana:${e.clave}` : e.plantilla;
    if (!filas.has(k)) filas.set(k, { clave: k, nombre: esCampana ? campanas.get(e.clave) || 'Campaña borrada' : PLANTILLAS[e.plantilla], campana: esCampana, enviados: 0, llegaron: 0, clics: 0, rebotes: 0, quejas: 0, ventas: 0, valor: 0 });
    const f = filas.get(k);
    f.enviados += 1; f.llegaron += e.llego ? 1 : 0; f.clics += e.clic ? 1 : 0; f.rebotes += e.rebote ? 1 : 0; f.quejas += e.queja ? 1 : 0;
    deCorreo.set(e.correo, [...(deCorreo.get(e.correo) || []), { k, t: new Date(e.created_at).getTime() }]);
  }
  for (const v of await ventasPagadas(db, { desde, hasta })) {
    const t = v.fecha.getTime();
    const ultimo = (deCorreo.get(v.correo) || []).filter((e) => e.t < t && e.t >= t - VENTANA * DIA).at(-1);
    if (ultimo) { const f = filas.get(ultimo.k); f.ventas += 1; f.valor += v.cop || 0; }
  }
  const items = [...filas.values()].map((f) => ({ ...f, tasaClic: wilson(f.clics, f.enviados), porCada100: (f.valor / f.enviados) * 100 })).sort((a, b) => b.valor - a.valor || b.enviados - a.enviados);
  return { dias, ventana: VENTANA, items };
}
