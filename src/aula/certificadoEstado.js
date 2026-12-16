/**
 * Estado del certificado de un curso para quien estudia (precio, plazo,
 * si ya pagó). La barra superior y el recordatorio bajo cada clase lo
 * piden a la vez: una sola consulta por curso, guardada un minuto.
 */
import { get, post } from './api';
import { pedirAceptacion } from '../lib/aceptacionCompra';

const cache = new Map(); // courseId → { promesa, hasta }
const UN_MINUTO = 60 * 1000;

export function estadoDelCertificado(courseId) {
  const ahora = Date.now();
  const previo = cache.get(courseId);
  if (previo && previo.hasta > ahora) return previo.promesa;
  const promesa = get(`/me/courses/${courseId}/certificate`).catch(() => null);
  cache.set(courseId, { promesa, hasta: ahora + UN_MINUTO });
  return promesa;
}

/** ¿Estudia gratis un curso con certificado de pago? */
export const estudiaGratis = (d) => Boolean(d && !d.certificado && d.pago?.requerido && d.pago.estado === 'sin_pagar');

/**
 * Abre el pago del certificado del curso: Mercado Pago o, si la API lo
 * tiene configurado y la persona lo elige, PayPal. `volverA` es «Tu
 * certificado», que confirma el pago de PayPal al volver.
 */
export async function pagarCertificado(courseId, volverA) {
  const estado = await estadoDelCertificado(courseId);
  // Aceptación expresa de los términos y del acceso inmediato (Ley 1480, art. 47).
  const medio = await pedirAceptacion({ paypal: estado?.pago?.paypal });
  if (!medio) {
    const cancelado = new Error('');
    cancelado.cancelado = true;
    throw cancelado;
  }
  const cuerpo = { items: [{ id: `certificado-${courseId}` }], volverA, aceptaTerminos: true };
  if (medio === 'paypal') {
    const res = await post('/me/paypal/orden', cuerpo);
    if (!res?.aprobarUrl) throw new Error('No se pudo abrir PayPal. Intenta de nuevo.');
    window.location.href = res.aprobarUrl;
    return;
  }
  const res = await post('/me/checkout', cuerpo);
  if (!res?.initPoint) throw new Error('No se pudo abrir Mercado Pago. Intenta de nuevo.');
  window.location.href = res.initPoint;
}
