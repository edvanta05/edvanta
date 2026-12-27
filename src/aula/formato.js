/** Formatos compartidos por los tableros de administración. */
export const cop = (n) => `${Number(n) < 0 ? '−' : ''}$${Math.abs(Math.round(Number(n) || 0)).toLocaleString('es-CO')}`;

/** Para ejes y etiquetas: $1,2 M · $850 mil. */
export function copCorto(n) {
  const v = Math.abs(Number(n) || 0);
  const signo = Number(n) < 0 ? '−' : '';
  if (v >= 1e6) return `${signo}$${(v / 1e6).toLocaleString('es-CO', { maximumFractionDigits: 2 })} M`;
  if (v >= 1e3) return `${signo}$${Math.round(v / 1e3).toLocaleString('es-CO')} mil`;
  return `${signo}$${Math.round(v)}`;
}
export const dinero = (valor, moneda = 'COP') => (moneda === 'COP' ? cop(valor) : `${moneda} ${Number(valor).toLocaleString('es-CO', { maximumFractionDigits: 2 })}`);
export const entero = (n) => Number(n || 0).toLocaleString('es-CO');
export const pct = (x) => (x === null || x === undefined ? '—' : `${Math.round(x)} %`);

const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const MES_LARGO = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
export const mesCorto = (ym) => MES[Number(ym.slice(5, 7)) - 1];
export const mesLargo = (ym) => MES_LARGO[Number(ym.slice(5, 7)) - 1];
/** AAAA-MM-DD → «3 dic 2026», sin pasar por la zona horaria. */
export const dia = (ymd) => (ymd ? `${Number(ymd.slice(8, 10))} ${MES[Number(ymd.slice(5, 7)) - 1]} ${ymd.slice(0, 4)}` : '—');
/** Hoy en Colombia, AAAA-MM-DD. */
export const hoyBogota = () => new Date(Date.now() - 5 * 3600000).toISOString().slice(0, 10);

/** Cambio frente a un periodo igual: { texto, sube }. */
export function cambio(actual, anterior) {
  if (!anterior) return { texto: actual ? 'sin ventas en el mismo tramo anterior' : 'igual que el periodo anterior', sube: null };
  const p = Math.round(((actual - anterior) / Math.abs(anterior)) * 100);
  return { texto: `${p > 0 ? '+' : p < 0 ? '−' : ''}${Math.abs(p)} % frente al mismo tramo anterior`, sube: p > 0 ? true : p < 0 ? false : null };
}
/** El día en Colombia (AAAA-MM-DD) de un instante. */
export const bogotaDia = (instante) => (instante ? new Date(new Date(instante).getTime() - 5 * 3600000).toISOString().slice(0, 10) : null);
