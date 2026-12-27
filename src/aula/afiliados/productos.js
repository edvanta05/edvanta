import { get } from '../api';

const VIGENCIA = 5 * 60_000;
let guardado = null;

/** El catálogo es el mismo en todas las pestañas del panel: se pide una vez cada 5 minutos. */
export function traerProductos() {
  if (!guardado || Date.now() - guardado.el > VIGENCIA) {
    const pedido = get('/afiliados/productos').then((r) => r.productos);
    guardado = { el: Date.now(), pedido };
    pedido.catch(() => { guardado = null; });
  }
  return guardado.pedido;
}
