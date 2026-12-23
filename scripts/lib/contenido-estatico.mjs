/**
 * Contenido que el build mete dentro de <div id="root">.
 *
 * Las páginas prerenderizadas (inicio, artículos, páginas fijas) traen su
 * texto en el HTML para Google y para pintar rápido: la aplicación se pide
 * después de pintar (js-despues-de-pintar.mjs). Mientras tanto ese HTML se
 * ve tal cual, y sin clases quedaba como texto pelado. El <main> lleva
 * data-estatico y src/index.css le da estilo solo a ese <main>, que React
 * reemplaza al montar. Así el CSS nunca alcanza a las páginas de la app.
 * El inicio marca su <main> con data-inicio: ya trae las clases del diseño.
 * Las páginas con héroe propio lo marcan con data-heroe, por lo mismo:
 * su HTML ya trae el diseño de verdad y el ancho máximo de este <main>
 * lo estrecharía, con el salto que eso produce al montar React.
 */

/** Pone data-estatico en el primer <main> del cuerpo. */
export function marcarEstatico(cuerpo) {
  return String(cuerpo ?? '').replace(/<main\b(?![^>]*\bdata-(?:estatico|inicio|heroe)\b)/, '<main data-estatico');
}

/** Mete el cuerpo, ya marcado, en el <div id="root"></div> vacío de la plantilla. */
export function conContenidoEstatico(html, cuerpo) {
  return html.replace('<div id="root"></div>', `<div id="root">${marcarEstatico(cuerpo)}</div>`);
}
