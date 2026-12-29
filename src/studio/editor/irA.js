/**
 * Lleva a la pantalla lo que señala un problema: «bloques.3.datos.titulo».
 * Busca [data-campo] con la ruta exacta y, si no, el [data-ruta] más
 * cercano; despliega lo que esté plegado (evento «studio:abrir»).
 */
export function irA(ruta, intento = 0) {
  const partes = String(ruta || '').split('.');
  let caja = null;
  for (let n = partes.length; n > 0 && !caja; n -= 1) caja = document.querySelector(`[data-ruta="${CSS.escape(partes.slice(0, n).join('.'))}"]`);
  // El cuerpo se carga aparte: si todavía no está, se vuelve a buscar.
  if (!caja) { if (intento < 15) setTimeout(() => irA(ruta, intento + 1), 150); return false; }
  for (let d = caja.closest('details'); d; d = d.parentElement?.closest('details')) d.open = true;
  caja.dispatchEvent(new CustomEvent('studio:abrir', { bubbles: false }));
  setTimeout(() => {
    let campo = null;
    for (let n = partes.length; n > 0 && !campo; n -= 1) campo = caja.querySelector(`[data-campo="${CSS.escape(partes.slice(0, n).join('.'))}"]`);
    const el = campo || caja;
    el.scrollIntoView({ block: 'center' });
    (el.querySelector('input, textarea, select, [role="textbox"]') || el.querySelector('button') || el).focus({ preventScroll: true });
  }, 80);
  return true;
}
