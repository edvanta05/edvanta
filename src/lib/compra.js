/**
 * ============================================================
 *  compra.js — Pagar lo que hay en el carrito
 *
 *  Los cursos se pagan con la cuenta del aula (/api/aula/me/checkout o
 *  /me/paypal/orden): el curso queda a nombre de la persona. Las guías y
 *  kits solos, sin cuenta, por /api/create-preference. El precio lo pone
 *  siempre el servidor; el navegador solo manda ids.
 *
 *  Mercado Pago y PayPal devuelven a /carrito/resultado.
 * ============================================================
 */
import { apiUrl } from '../config/api';
import { datosDeAfiliado } from './afiliado';
import { conSesion, inscribirme } from './misCursos';
import { nombreDeCurso } from './slug';

const ID_CURSO = /^certificado-(\d+)$/;
const CLAVE = 'edv_compra_v1';
export const RESULTADO = '/carrito/resultado';

/** El número del curso de un producto del carrito, o null si no es un curso. */
export const cursoDe = (id) => Number(ID_CURSO.exec(String(id || ''))?.[1]) || null;

/** Un curso propio como producto del carrito. El precio final lo pone el servidor. */
export const cursoParaCarrito = ({ id, titulo, precio, portada = null, url = null }) => ({
  id: `certificado-${Number(String(id).replace('edvanta-', ''))}`,
  name: `Curso completo con certificado · ${nombreDeCurso(titulo)}`,
  price: Number(precio) || 0,
  category: 'certificado',
  image: portada,
  url,
});

/** Lee un curso propio por su número, para un carrito que llega vacío. null si no se vende. */
export async function buscarCursoParaCarrito(courseId) {
  const res = await fetch(apiUrl(`/api/ficha/edvanta-${Number(courseId)}`));
  const d = (await res.json().catch(() => null))?.data;
  if (!res.ok || !d?.capacidades?.inscribirse || !(Number(d.certificado?.precio) > 0)) return null;
  return cursoParaCarrito({ ...d, precio: d.certificado.precio });
}

/** El correo es válido para recibir la compra. */
export const correoValido = (c) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(c || '').trim());

/** La cuenta con la que se pagaría un curso, o null si no ha entrado. */
export async function miCuenta() {
  const res = await conSesion('/me/courses');
  if (!res?.ok) return null;
  const yo = await conSesion('/auth/me');
  if (!yo?.ok) return null;
  try {
    return (await yo.json())?.user || null;
  } catch {
    return null;
  }
}

/**
 * Inicia el pago. Devuelve { destino } con la página de Mercado Pago o
 * PayPal, o { motivo, mensaje } si no se pudo.
 */
export async function iniciarCompra({ items, medio, correo }) {
  const conCursos = items.some((i) => cursoDe(i.id));
  const conPayPal = medio === 'paypal';
  const cuerpo = { items: items.map((i) => ({ id: i.id, qty: 1 })), medio, ...datosDeAfiliado() };
  let res;
  try {
    // El curso debe estar en su aula antes de pagarlo: al aprobarse el pago
    // se abre ahí. Si ya estaba, no cambia nada.
    await Promise.all(items.map((i) => cursoDe(i.id)).filter(Boolean).map((id) => inscribirme(id).catch(() => null)));
    res = conCursos
      ? await conSesion(conPayPal ? '/me/paypal/orden' : '/me/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...cuerpo, volverA: RESULTADO, aceptaTerminos: true }),
      })
      : await fetch(apiUrl('/api/create-preference'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...cuerpo, email: String(correo || '').trim() }),
      });
  } catch {
    return { motivo: 'conexion', mensaje: 'No hay conexión. Revisa tu internet e intenta de nuevo.' };
  }
  if (!res) return { motivo: 'sin_sesion', mensaje: 'Tu sesión se cerró. Entra de nuevo para pagar el curso.' };
  const datos = await res.json().catch(() => ({}));
  const destino = conPayPal ? datos.aprobarUrl : (datos.initPoint || datos.init_point);
  if (res.ok && destino) return { destino };
  return {
    motivo: datos.error?.code || datos.code || 'error',
    mensaje: datos.error?.message || (typeof datos.error === 'string' && datos.error) || 'No pudimos abrir el pago. Intenta de nuevo en un momento.',
  };
}

/** Lo comprado, para mostrarlo al volver del pago. Vive solo en esta pestaña. */
export function guardarCompra(compra) {
  try { window.sessionStorage.setItem(CLAVE, JSON.stringify(compra)); } catch { /* sin almacenamiento */ }
}
export function leerCompra() {
  try {
    const c = JSON.parse(window.sessionStorage.getItem(CLAVE) || 'null');
    return Array.isArray(c?.items) ? c : null;
  } catch {
    return null;
  }
}
export function olvidarCompra() {
  try { window.sessionStorage.removeItem(CLAVE); } catch { /* sin almacenamiento */ }
}

/**
 * Qué dice la dirección al volver del pago: Mercado Pago agrega su propio
 * estado (collection_status) y PayPal trae la orden en `token`.
 */
export function leerRetorno(search) {
  const p = new URLSearchParams(search);
  const limpio = (v) => (v && v !== 'null' ? v : null);
  if (p.get('paypal') === 'retorno') return { estado: 'capturar', orden: limpio(p.get('token')), numero: null };
  if (p.get('paypal') === 'cancelado') return { estado: 'cancelado', numero: null };
  const mp = limpio(p.get('collection_status')) || limpio(p.get('status'));
  const numero = limpio(p.get('payment_id')) || limpio(p.get('collection_id'));
  if (mp === 'approved') return { estado: 'aprobado', numero };
  if (['pending', 'in_process', 'in_mediation'].includes(mp)) return { estado: 'pendiente', numero };
  if (mp) return { estado: 'rechazado', numero };
  // Sin estado propio (collection_status=null): volvió sin intentar pagar.
  const pago = p.get('pago');
  if (pago === 'exitoso') return { estado: 'aprobado', numero };
  if (pago === 'pendiente') return { estado: 'pendiente', numero };
  if (pago === 'fallido') return { estado: p.has('collection_status') ? 'cancelado' : 'rechazado', numero };
  return { estado: null, numero: null };
}

/** Captura la orden de PayPal. true si el pago quedó completo. */
export async function capturarPayPal(ordenId) {
  const res = await conSesion('/me/paypal/capturar', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ordenId }),
  });
  if (!res?.ok) return false;
  const d = await res.json().catch(() => ({}));
  return d.estado === 'COMPLETED';
}

/** ¿El aula ya registró el pago de este curso? null si no se pudo saber. */
export async function cursoPagado(courseId) {
  const res = await conSesion(`/me/courses/${Number(courseId)}/certificate`);
  if (!res?.ok) return null;
  const d = await res.json().catch(() => null);
  if (!d?.pago) return null;
  return !d.pago.requerido || d.pago.estado === 'pagado';
}
