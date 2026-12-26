/**
 * Estado del certificado de un curso para quien estudia (precio, plazo,
 * si ya pagó). La barra superior y el recordatorio bajo cada clase lo
 * piden a la vez: una sola consulta por curso, guardada un minuto.
 */
import { get } from './api';
import { cursoParaCarrito } from '../lib/compra';
import { trackEvent } from '../utils/analytics';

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

/** El clic en «Activar mi certificado», con el lugar del aula donde se tocó. */
export const medirActivar = (origen, courseId) => trackEvent('curso_cta_click', { camino: 'certificado', origen, curso: String(courseId), mensaje: 'acompanamiento' });

/** El curso, listo para el carrito: con lo que ya respondió el servidor. */
export const cursoDelCertificado = (courseId, d, cursoSlug = null) => cursoParaCarrito({
  id: courseId, titulo: d?.borrador?.curso || 'Tu curso', precio: d?.pago?.precio, url: cursoSlug ? `/${cursoSlug}` : null,
});
