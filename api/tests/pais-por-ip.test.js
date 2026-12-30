import { describe, expect, it } from 'vitest';
import { ipPublica, paisDeIp, paisDeSolicitud } from '../lib/pais-por-ip.js';

const pedir = (headers, ip) => ({ headers, ip });

describe('país de quien pide, por su IP', () => {
  it('reconoce IPv4, IPv6 y la IP que entrega Caddy', () => {
    expect(paisDeIp('189.203.0.1')).toBe('MX');
    expect(paisDeIp('2806:2f0::1')).toBe('MX');
    expect(paisDeSolicitud(pedir({ 'x-forwarded-for': '189.203.0.1' }, '172.18.0.3'), {})).toBe('MX');
    expect(paisDeSolicitud(pedir({ 'x-forwarded-for': '186.84.0.1' }, '172.18.0.3'), {})).toBe('CO');
    expect(paisDeSolicitud(pedir({}, '::ffff:189.203.0.1'), {})).toBe('MX');
  });

  it('una cabecera inventada no cambia el país ni el precio', () => {
    expect(paisDeSolicitud(pedir({ 'x-forwarded-for': '186.84.0.1', 'cf-ipcountry': 'BO' }), {})).toBe('CO');
    // Si el navegador antepone otra IP, cuenta la que agregó nuestro proxy.
    expect(ipPublica(pedir({ 'x-forwarded-for': '190.129.1.1, 186.84.0.1' }))).toBe('186.84.0.1');
  });

  it('sin IP pública o detrás de Cloudflare, usa la cabecera', () => {
    for (const ip of ['127.0.0.1', '::1', '10.0.0.4', '172.18.0.2', '::ffff:127.0.0.1', '', 'basura']) expect(ipPublica(pedir({}, ip))).toBeNull();
    expect(paisDeSolicitud(pedir({ 'cf-ipcountry': 'MX' }, '127.0.0.1'), {})).toBe('MX');
    expect(paisDeSolicitud(pedir({ 'x-forwarded-for': '186.84.0.1', 'cf-ipcountry': 'MX' }), { CLOUDFLARE_PROXY: 'si' })).toBe('MX');
    expect(paisDeSolicitud(pedir({}), {})).toBeNull();
    expect(paisDeSolicitud(pedir({ 'cf-ipcountry': 'T1' }), {})).toBeNull();
  });
});
