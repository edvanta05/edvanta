/**
 * Comprobar que una dirección externa responde, sin exponer la red interna.
 *
 * La dirección la escribe una persona, así que el servidor podría terminar
 * leyendo su propia red (SSRF). Por eso: solo http/https por sus puertos
 * habituales, sin usuario en la dirección; se resuelve el nombre y se
 * rechaza cualquier IP que no sea pública, otra vez en cada redirección.
 * Sin `fetch` inyectado, la conexión se hace a la IP ya comprobada: un DNS
 * que cambie entre la comprobación y la conexión no sirve de nada.
 *
 * Estados (los mismos de aula_studio_enlaces):
 *   bien            respondió
 *   roto            no existe (404, 410 o el dominio no existe)
 *   no_comprobable  no se pudo saber: bloquea robots, tardó, falló
 */
import dns from 'node:dns/promises';
import http from 'node:http';
import https from 'node:https';
import net from 'node:net';

export const AGENTE_HTTP = 'EdvantaStudio/1.0';
const MAX_SALTOS = 5;
const MAX_TITULO = 200_000;

const prohibidas4 = new net.BlockList();
for (const [ip, bits] of [['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.0.2.0', 24], ['192.88.99.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['198.51.100.0', 24], ['203.0.113.0', 24], ['224.0.0.0', 4], ['240.0.0.0', 4]]) prohibidas4.addSubnet(ip, bits, 'ipv4');
// En IPv6 solo es pública 2000::/3, menos documentación y túneles que esconden una IPv4.
const publicas6 = new net.BlockList();
publicas6.addSubnet('2000::', 3, 'ipv6');
const prohibidas6 = new net.BlockList();
for (const [ip, bits] of [['2001::', 23], ['2001:db8::', 32], ['2002::', 16], ['3fff::', 20]]) prohibidas6.addSubnet(ip, bits, 'ipv6');

/** ¿Es una IP de internet y no de una red interna? */
export function ipPublica(ip) {
  const v = net.isIP(ip);
  if (v === 4) return !prohibidas4.check(ip, 'ipv4');
  if (v === 6) return publicas6.check(ip, 'ipv6') && !prohibidas6.check(ip, 'ipv6');
  return false;
}

export class EnlaceNoPermitido extends Error {}

function leerUrl(v) {
  let u;
  try { u = new URL(String(v || '').trim()); } catch { throw new EnlaceNoPermitido('La dirección no es válida.'); }
  if (!['http:', 'https:'].includes(u.protocol)) throw new EnlaceNoPermitido('Solo se comprueban direcciones http o https.');
  if (u.username || u.password) throw new EnlaceNoPermitido('La dirección no puede llevar usuario ni contraseña.');
  if (u.port && !['80', '443'].includes(u.port)) throw new EnlaceNoPermitido('Solo se comprueban los puertos web habituales.');
  return u;
}

const resolverPorDefecto = async (nombre) => (await dns.lookup(nombre, { all: true, verbatim: true })).map((x) => x.address);

/** Resuelve y comprueba. Basta UNA IP interna para rechazar el nombre. */
async function direccionSegura(u, resolver) {
  const nombre = u.hostname.replace(/^\[|\]$/g, '');
  const ips = net.isIP(nombre) ? [nombre] : (await resolver(nombre)).map((x) => (typeof x === 'string' ? x : x.address));
  if (!ips.length) throw Object.assign(new Error('Sin direcciones'), { code: 'ENOTFOUND' });
  if (ips.some((ip) => !ipPublica(ip))) throw new EnlaceNoPermitido('La dirección apunta a una red interna.');
  // Se prefiere IPv4: muchos servidores no tienen salida IPv6.
  return ips.find((ip) => net.isIP(ip) === 4) || ips[0];
}

/** GET que solo se conecta a la IP dada y corta el cuerpo al llegar a `max`. */
function pedirFijo(u, ip, { ms, max }) {
  return new Promise((listo, falla) => {
    const lib = u.protocol === 'https:' ? https : http;
    const familia = net.isIP(ip);
    const req = lib.request(u, {
      headers: { 'User-Agent': AGENTE_HTTP, Accept: 'text/html,application/pdf;q=0.9,*/*;q=0.8' },
      agent: false,
      lookup: (_n, o, cb) => (o?.all ? cb(null, [{ address: ip, family: familia }]) : cb(null, ip, familia)),
      signal: AbortSignal.timeout(ms),
    }, (res) => {
      const fin = (cuerpo) => { listo({ codigo: res.statusCode, destino: res.headers.location || null, cuerpo }); res.destroy(); };
      res.on('error', falla);
      if (!max || !/text\/html/i.test(res.headers['content-type'] || '') || res.headers['content-encoding']) { fin(''); return; }
      const partes = []; let n = 0;
      res.on('data', (b) => { partes.push(b); n += b.length; if (n >= max) fin(Buffer.concat(partes).subarray(0, max).toString('utf8')); });
      res.on('end', () => fin(Buffer.concat(partes).toString('utf8')));
    });
    req.on('error', falla);
    req.end();
  });
}

/** Lee como máximo `max` bytes de una respuesta de fetch y suelta el resto. */
export async function leerCuerpo(res, max, { estricto = false } = {}) {
  const grande = () => Object.assign(new Error('La respuesta es demasiado grande.'), { code: 'MUY_GRANDE' });
  if (!res.body?.getReader) { const t = await res.text(); if (estricto && t.length > max) throw grande(); return t.slice(0, max); }
  const lector = res.body.getReader();
  const partes = []; let n = 0;
  for (;;) {
    const { done, value } = await lector.read();
    if (done) break;
    partes.push(value); n += value.length;
    if (n > max) { await lector.cancel().catch(() => {}); if (estricto) throw grande(); break; }
  }
  return Buffer.concat(partes).subarray(0, max).toString('utf8');
}

async function pedirConFetch(fetch, u, { ms, max }) {
  const res = await fetch(u.href, { redirect: 'manual', headers: { 'User-Agent': AGENTE_HTTP, Accept: 'text/html,*/*;q=0.8' }, signal: AbortSignal.timeout(ms) });
  let cuerpo = '';
  if (max && /text\/html/i.test(res.headers.get('content-type') || '')) cuerpo = await leerCuerpo(res, max);
  else await res.body?.cancel?.().catch(() => {});
  return { codigo: res.status, destino: res.headers.get('location'), cuerpo };
}

const ENTIDADES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', aacute: 'á', eacute: 'é', iacute: 'í', oacute: 'ó', uacute: 'ú', ntilde: 'ñ' };
function tituloDe(html) {
  const m = /<title[^>]*>([^<]{1,2000})<\/title>/i.exec(html);
  if (!m) return null;
  const t = m[1].replace(/&#(\d{1,6});/g, (_x, n) => String.fromCodePoint(Number(n))).replace(/&(\w+);/g, (x, k) => ENTIDADES[k] ?? x);
  return t.replace(/\s+/g, ' ').trim().slice(0, 500) || null;
}

/**
 * comprobarEnlace(url, { fetch, resolver, ms, conTitulo })
 *   → { estado, codigo, detalle, urlFinal, titulo }
 * `resolver(nombre)` devuelve las IP. Nunca lanza: el fallo es el resultado.
 */
export async function comprobarEnlace(url, { fetch = null, resolver = resolverPorDefecto, ms = 12_000, conTitulo = false } = {}) {
  const r = (estado, codigo, detalle, extra = {}) => ({ estado, codigo, detalle, urlFinal: null, titulo: null, ...extra });
  let actual = url;
  try {
    for (let salto = 0; salto <= MAX_SALTOS; salto += 1) {
      const u = leerUrl(actual);
      const ip = await direccionSegura(u, resolver);
      const o = { ms, max: conTitulo ? MAX_TITULO : 0 };
      const res = fetch ? await pedirConFetch(fetch, u, o) : await pedirFijo(u, ip, o);
      if ([301, 302, 303, 307, 308].includes(res.codigo) && res.destino) { actual = new URL(res.destino, u).href; continue; }
      const extra = { urlFinal: u.href, titulo: conTitulo && res.codigo < 400 ? tituloDe(res.cuerpo) : null };
      if (res.codigo >= 200 && res.codigo < 400) return r('bien', res.codigo, null, extra);
      if (res.codigo === 404 || res.codigo === 410) return r('roto', res.codigo, 'La página ya no existe.', extra);
      if ([401, 403, 405, 406, 429, 451].includes(res.codigo)) return r('no_comprobable', res.codigo, 'El sitio no deja comprobar la página de forma automática. Ábrela para revisarla.', extra);
      return r('no_comprobable', res.codigo, `El sitio respondió con un error (${res.codigo}). Vuelve a comprobar más tarde.`, extra);
    }
    return r('no_comprobable', null, 'La dirección redirige demasiadas veces.');
  } catch (e) {
    if (e instanceof EnlaceNoPermitido) return r('no_comprobable', null, e.message);
    const codigo = e?.code || e?.cause?.code;
    if (codigo === 'ENOTFOUND') return r('roto', null, 'El dominio no existe.');
    if (['TimeoutError', 'AbortError'].includes(e?.name) || codigo === 'ETIMEDOUT') return r('no_comprobable', null, 'El sitio tardó demasiado en responder.');
    return r('no_comprobable', null, 'No se pudo conectar con el sitio.');
  }
}
