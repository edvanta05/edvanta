/**
 * ============================================================
 *  tiktokPixel.js — Medición de los anuncios de TikTok
 *
 *  Se carga solo con permiso de la persona (AnalyticsConsent) y solo en
 *  la landing. Reparto de eventos, para no contar nada dos veces:
 *
 *    Landing (aquí)   PageView, ViewContent, ClickButton
 *    Hotmart (pago)   InitiateCheckout, Purchase — se activan en Hotmart:
 *                     Herramientas → Píxel de seguimiento → TikTok
 *
 *  Nunca se envía qué tema eligió la persona ni nada sobre su salud, y
 *  los nombres de los eventos no mencionan la condición.
 * ============================================================
 */

const METODOS = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie', 'holdConsent', 'revokeConsent', 'grantConsent'];
const URL_PIXEL = 'https://analytics.tiktok.com/i18n/pixel/events.js';

let cargado = false;

/** El fragmento oficial de TikTok, escrito para poder leerse. */
function instalar(id) {
  window.TiktokAnalyticsObject = 'ttq';
  const ttq = window.ttq = window.ttq || [];
  ttq.methods = METODOS;
  ttq.setAndDefer = (obj, metodo) => {
    obj[metodo] = (...args) => { obj.push([metodo, ...args]); };
  };
  METODOS.forEach((m) => ttq.setAndDefer(ttq, m));
  ttq.instance = (clave) => {
    const cola = ttq._i[clave] || [];
    METODOS.forEach((m) => ttq.setAndDefer(cola, m));
    return cola;
  };
  ttq._i = ttq._i || {};
  ttq._i[id] = [];
  ttq._i[id]._u = URL_PIXEL;
  ttq._t = { ...ttq._t, [id]: Date.now() };
  ttq._o = { ...ttq._o, [id]: {} };

  const script = document.createElement('script');
  script.async = true;
  script.src = `${URL_PIXEL}?sdkid=${encodeURIComponent(id)}&lib=ttq`;
  document.head.appendChild(script);
}

/** Llamar solo cuando la persona aceptó. `producto` = { id, nombre, valor, moneda }. */
export function activarTikTok(id, producto) {
  if (!id || cargado || typeof window === 'undefined') return;
  cargado = true;
  instalar(id);
  window.ttq.page();
  window.ttq.track('ViewContent', datosDe(producto));
}

/** Clic en comprar. Sin permiso o sin píxel no hace nada. */
export function clicEnComprar(producto, boton) {
  if (!cargado) return;
  window.ttq?.track('ClickButton', { ...datosDe(producto), description: boton });
}

const datosDe = (p) => ({
  contents: [{ content_id: p.id, content_type: 'product', content_name: p.nombre, quantity: 1, price: p.valor }],
  value: p.valor,
  currency: p.moneda,
});
