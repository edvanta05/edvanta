/**
 * ============================================================
 *  mp-comision.js — Lo que Mercado Pago se queda de cada pago
 *
 *  El precio que ve el comprador ya incluye la comisión: no se le suma
 *  nada. Para la contabilidad se guarda, por pago, lo que Mercado Pago
 *  informa en su API (no se estima con tarifas):
 *   · comisión: la suma de `fee_details` que paga el vendedor
 *     (fee_payer = 'collector'): tarifa de Mercado Pago, cuotas, etc.
 *   · neto: `transaction_details.net_received_amount`, lo que llega a la
 *     cuenta. La diferencia entre bruto − comisión − neto son retenciones
 *     e impuestos que Mercado Pago descuenta (se ven en su reporte).
 *  Si Mercado Pago no trae un dato, queda null: nunca se inventa.
 * ============================================================
 */

const numero = (v) => (v == null || v === '' || !Number.isFinite(Number(v)) ? null : Number(v));
const dos = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

/** { comision, neto } de un pago de Mercado Pago; cada uno puede ser null. */
export function comisionDeMercadoPago(pago) {
  const tarifas = Array.isArray(pago?.fee_details) ? pago.fee_details : [];
  const delVendedor = tarifas.filter((f) => !f?.fee_payer || f.fee_payer === 'collector');
  const sumadas = delVendedor.map((f) => numero(f?.amount)).filter((n) => n != null);
  const comision = sumadas.length ? dos(sumadas.reduce((s, n) => s + n, 0)) : null;
  const neto = numero(pago?.transaction_details?.net_received_amount);
  return { comision, neto: neto == null ? null : dos(neto) };
}
