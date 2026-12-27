/**
 * ============================================================
 *  afiliado.js — Visitas que llegan por un enlace de afiliado
 *
 *  Un enlace es una dirección de edvanta.co con ?ref=<codigo>. Al abrirlo
 *  se avisa el clic a la API y queda en este navegador un identificador al
 *  azar, que se manda al inscribirse o al pagar. El servidor decide a quién
 *  corresponde la comisión (api/lib/afiliados.js): aquí no hay precios ni
 *  porcentajes. Quien no llega por un enlace no recibe ningún identificador.
 * ============================================================
 */
import { apiUrl } from '../config/api';

const CLAVE = 'edv_afiliado_v1';
const VIGENCIA_MS = 30 * 24 * 60 * 60 * 1000;
const CODIGO = /^[a-z0-9]{6,16}$/;

function leer() {
  try {
    const d = JSON.parse(window.localStorage.getItem(CLAVE) || 'null');
    return d?.visitante && Date.now() - d.el < VIGENCIA_MS ? d : null;
  } catch {
    return null;
  }
}
function guardar(d) {
  try {
    if (d) window.localStorage.setItem(CLAVE, JSON.stringify(d));
    else window.localStorage.removeItem(CLAVE);
  } catch { /* sin almacenamiento: el clic se cuenta, la compra no se atribuye */ }
}

function nuevoId() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  const b = window.crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
  const h = [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

/**
 * Se llama una vez al cargar el sitio (main.jsx). Si el aviso no salió por
 * la conexión, se reintenta en la siguiente carga.
 */
export async function capturarAfiliado({ search = window.location.search, referrer = document.referrer } = {}) {
  try {
    const previo = leer();
    const ref = (new URLSearchParams(search).get('ref') || '').trim().toLowerCase();
    const codigo = CODIGO.test(ref) ? ref : previo?.pendiente;
    if (!codigo) return;
    const visita = { visitante: previo?.visitante || nuevoId(), el: Date.now() };
    guardar({ ...visita, pendiente: codigo });
    const res = await fetch(apiUrl('/api/afiliados/clic'), {
      method: 'POST',
      credentials: 'omit',
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ codigo, visitante: visita.visitante, referrer }),
    });
    if (!res.ok) return; // queda pendiente
    const { ok } = await res.json();
    // Un código que no existe no deja rastro; si ya había una visita válida, se conserva.
    guardar(ok ? visita : (previo && !previo.pendiente ? previo : null));
  } catch { /* nunca estorba la navegación */ }
}

/** Lo que se agrega al cuerpo de una inscripción o de un pago: {} si no llegó por un enlace. */
export const datosDeAfiliado = () => {
  const d = leer();
  return d ? { visitante: d.visitante } : {};
};

/**
 * Las guías se pagan en Hotmart. Si la persona llegó por un enlace de
 * afiliado, su identificador viaja en el enlace de pago y vuelve en el aviso
 * de compra (api/routes/hotmart-webhook.js). En la página de pago el
 * parámetro es `sck`; en las de venta y los go.hotmart.com, `src`, que
 * conserva la página y el botón de origen. Sin afiliado no cambia nada.
 */
export function conAfiliadoEnHotmart(href) {
  const { visitante } = datosDeAfiliado();
  if (!visitante) return href;
  try {
    const u = new URL(href);
    if (!/(^|\.)hotmart\.com$/.test(u.hostname)) return href;
    const marca = `af_${visitante.replace(/-/g, '')}`;
    u.searchParams.set('sck', marca);
    if (u.hostname !== 'pay.hotmart.com') {
      const origen = (u.searchParams.get('src') || '').replace(/-?af_[0-9a-f]{32}/, '');
      u.searchParams.set('src', [origen, marca].filter(Boolean).join('-'));
    }
    return u.toString();
  } catch { return href; }
}

/** Un solo oyente para todos los botones de Hotmart del sitio: ninguno se queda sin la marca. */
export function marcarEnlacesDeHotmart(doc = document) {
  const marcar = (e) => {
    const a = e.target?.closest?.('a[href*="hotmart.com"]');
    if (a) { const href = conAfiliadoEnHotmart(a.href); if (href !== a.href) a.href = href; }
  };
  for (const tipo of ['click', 'auxclick', 'contextmenu']) doc.addEventListener(tipo, marcar, true);
}
