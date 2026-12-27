/**
 * ============================================================
 *  compra.js — Pagar lo que hay en el carrito
 *
 *  Mercado Pago: los cursos se pagan con la cuenta del aula
 *  (/api/aula/me/checkout), el curso queda a nombre de la persona; las
 *  guías y ebooks solos, sin cuenta, por /api/create-preference.
 *  PayPal (USD): todo por /api/aula/paypal (src/lib/paypal.js), con o sin
 *  cuenta. El precio lo pone siempre el servidor; el navegador solo manda ids.
 *
 *  Mercado Pago y PayPal devuelven a /carrito/resultado.
 * ============================================================
 */
import { apiUrl } from '../config/api';
import { datosDeAfiliado } from './afiliado';
import { conSesion, inscribirme } from './misCursos';
import { crearOrdenPayPal, nuevoIntento } from './paypal';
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
 * El curso debe estar en su aula antes de pagarlo: al aprobarse el pago
 * se abre ahí. Si ya estaba, no cambia nada.
 */
export const inscribirCursos = (items) => Promise.all(items.map((i) => cursoDe(i.id)).filter(Boolean).map((id) => inscribirme(id).catch(() => null)));

/**
 * Inicia el pago. Devuelve { destino } con la página de Mercado Pago o
 * PayPal, o { motivo, mensaje } si no se pudo. Con PayPal, `intento`
 * hace que el doble clic reutilice la misma orden.
 */
export async function iniciarCompra({ items, medio, correo, intento = null }) {
  const conCursos = items.some((i) => cursoDe(i.id));
  const inscribir = () => inscribirCursos(items);
  if (medio === 'paypal') {
    try { await inscribir(); } catch { /* el servidor decide */ }
    const r = await crearOrdenPayPal({ items, correo, intento: intento || nuevoIntento(), aceptaTerminos: conCursos, volverA: RESULTADO });
    if (r.ok && r.datos.aprobarUrl) return { destino: r.datos.aprobarUrl, orden: r.datos };
    if (r.motivo === 'conexion' && conCursos) return { motivo: 'sin_sesion', mensaje: 'Tu sesión se cerró. Entra de nuevo para pagar el curso.' };
    return { motivo: r.motivo || 'error', mensaje: r.mensaje };
  }
  const cuerpo = { items: items.map((i) => ({ id: i.id, qty: 1 })), medio, ...datosDeAfiliado() };
  let res;
  try {
    await inscribir();
    res = conCursos
      ? await conSesion('/me/checkout', {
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
  const destino = datos.initPoint || datos.init_point;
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
 * estado (collection_status). PayPal trae la orden en `token` (al volver
 * de su página) u `orden` (botón de PayPal en el sitio, ya capturada).
 */
export function leerRetorno(search) {
  const p = new URLSearchParams(search);
  const limpio = (v) => (v && v !== 'null' ? v : null);
  const orden = /^[A-Z0-9]{8,40}$/i.test(p.get('token') || p.get('orden') || '') ? (p.get('token') || p.get('orden')) : null;
  if (p.get('paypal') === 'retorno' || p.get('paypal') === 'listo') return { estado: orden ? 'capturar' : null, orden, numero: null, paypal: true };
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

/** ¿El aula ya registró el pago de este curso? null si no se pudo saber. */
export async function cursoPagado(courseId) {
  const res = await conSesion(`/me/courses/${Number(courseId)}/certificate`);
  if (!res?.ok) return null;
  const d = await res.json().catch(() => null);
  if (!d?.pago) return null;
  return !d.pago.requerido || d.pago.estado === 'pagado';
}
