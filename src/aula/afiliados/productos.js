import { get } from '../api';

const VIGENCIA = 5 * 60_000;
let guardado = null;

/** Las guías se venden en Hotmart: su ficha y su precio verificado viven en el sitio. */
async function guias(activas) {
  const [{ GUIAS_VENTA }, { PRECIOS_GUIAS }, { PORCENTAJE }] = await Promise.all([
    import('../../data/guiasVenta'), import('../../data/preciosGuias'), import('../../data/edvanta/programaAfiliados'),
  ]);
  return GUIAS_VENTA.map((g) => {
    const p = PRECIOS_GUIAS[g.slug];
    return {
      id: `guia-${g.slug}`, tipo: 'guia', nombre: g.titulo, destino: `/guia/${g.slug}`, portada: g.portada, marca: g.marca,
      ...(activas && p?.moneda === 'COP' ? { precio: p.valor, comision: Math.round((p.valor * PORCENTAJE) / 100) } : {}),
      ...(activas ? {} : { sinComision: true }),
    };
  });
}

/** El catálogo es el mismo en todas las pestañas del panel: se pide una vez cada 5 minutos. */
export function traerProductos() {
  if (!guardado || Date.now() - guardado.el > VIGENCIA) {
    const pedido = get('/afiliados/productos').then(async (r) => [...r.productos, ...await guias(r.guiasActivas)]);
    guardado = { el: Date.now(), pedido };
    pedido.catch(() => { guardado = null; });
  }
  return guardado.pedido;
}
