/**
 * ============================================================
 *  anuncios.js — Píxel de TikTok
 *
 *  El ID se crea en TikTok Ads Manager → Herramientas → Eventos. No es
 *  secreto, pero se pone como variable del build (Coolify o Amplify):
 *  VITE_TIKTOK_PIXEL_ID. Sin ella no se carga nada de TikTok.
 *
 *  Solo se usa en la landing de los anuncios. Las demás páginas de salud
 *  no lo llevan: TikTok prohíbe recibir datos de salud por el píxel.
 * ============================================================
 */
const id = String(import.meta.env?.VITE_TIKTOK_PIXEL_ID || '').trim();

export const TIKTOK_PIXEL_ID = /^[A-Z0-9]{10,40}$/i.test(id) ? id : '';

/** La dirección no nombra la condición: el píxel envía la URL. */
export const RUTA_COLECCION = '/coleccion';

export const esLandingDeAnuncio = (pathname = '') => pathname.replace(/\/+$/, '') === RUTA_COLECCION;
