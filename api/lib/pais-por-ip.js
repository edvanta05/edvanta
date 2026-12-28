/**
 * ============================================================
 *  pais-por-ip.js — De qué país viene una petición
 *
 *  api.edvanta.co no pasa por el proxy de Cloudflare («solo DNS», ver
 *  deploy/aws-ec2/Caddyfile), así que la cabecera CF-IPCountry nunca llega
 *  en producción. Hasta el 28-dic-2026 el precio por país dependía solo de
 *  ella: nadie veía el valor en su moneda ni el descuento de su país.
 *
 *  Ahora el país sale de la IP que entrega Caddy, con una base que viaja
 *  dentro de la API (geo-whois-asn-country, licencia CC0). La IP no se
 *  envía a ningún tercero ni se guarda.
 *
 *  La cabecera la puede escribir cualquiera desde su navegador, y el país
 *  baja el precio: con una IP pública manda la IP. La cabecera cuenta solo
 *  si no hay IP pública (local, pruebas) o si la API vuelve a quedar detrás
 *  del proxy de Cloudflare, que se declara con CLOUDFLARE_PROXY=si.
 * ============================================================
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { BlockList, isIP } from 'node:net';
import { Reader } from 'mmdb-lib';

const PAIS = /^[A-Z]{2}$/;
/** Código ISO de dos letras, o null. XX y ZZ: desconocido; T1: Tor. */
const codigo = (v) => {
  const c = String(v || '').trim().toUpperCase();
  return PAIS.test(c) && !['XX', 'ZZ'].includes(c) ? c : null;
};

const INTERNAS = new BlockList();
for (const [red, bits] of [['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.168.0.0', 16]]) {
  INTERNAS.addSubnet(red, bits, 'ipv4');
}
for (const [red, bits] of [['::', 127], ['fc00::', 7], ['fe80::', 10]]) INTERNAS.addSubnet(red, bits, 'ipv6');

/** La IP pública de quien pide, o null. */
export function ipPublica(req) {
  // Caddy descarta lo que mande el navegador y escribe la IP real; si
  // hubiera varias, la última es la que agregó nuestro proxy.
  const reenviada = String(req?.headers?.['x-forwarded-for'] || '').split(',').at(-1).trim();
  const ip = (reenviada || String(req?.ip || '')).replace(/^::ffff:(?=\d+\.)/i, '');
  const version = isIP(ip);
  if (!version || INTERNAS.check(ip, version === 6 ? 'ipv6' : 'ipv4')) return null;
  return ip;
}

let base; // undefined: sin abrir · null: no se pudo abrir
function abrirBase() {
  if (base !== undefined) return base;
  try {
    const ruta = createRequire(import.meta.url).resolve('@ip-location-db/geo-whois-asn-country-mmdb/geo-whois-asn-country.mmdb');
    base = new Reader(readFileSync(ruta));
  } catch (e) {
    // Sin base se cobra el precio de Colombia, como antes: la venta sigue.
    console.error('[pais] No se abrió la base de países por IP:', e.message);
    base = null;
  }
  return base;
}

/** País de una IP pública, o null si no se sabe. */
export function paisDeIp(ip) {
  try {
    return codigo(abrirBase()?.get(ip)?.country_code);
  } catch {
    return null;
  }
}

/** País de quien pide (ISO de 2 letras), o null si no se sabe. */
export function paisDeSolicitud(req, env = process.env) {
  const deCloudflare = codigo(req?.headers?.['cf-ipcountry']);
  if (/^(si|sí|1|true)$/i.test(String(env.CLOUDFLARE_PROXY || '').trim())) return deCloudflare;
  const ip = ipPublica(req);
  return ip ? paisDeIp(ip) : deCloudflare;
}
