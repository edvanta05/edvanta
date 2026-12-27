import { beforeEach, describe, expect, it, vi } from 'vitest';
import { capturarAfiliado, conAfiliadoEnHotmart, datosDeAfiliado } from '../lib/afiliado';

const responder = (ok, status = 200) => { globalThis.fetch = vi.fn(async () => ({ ok: status < 400, status, json: async () => ({ ok }) })); };
const cuerpo = (n = 0) => JSON.parse(globalThis.fetch.mock.calls[n][1].body);

describe('visitas por un enlace de afiliado', () => {
  beforeEach(() => window.localStorage.clear());

  it('sin ?ref= no avisa nada ni deja identificador', async () => {
    responder(true);
    await capturarAfiliado({ search: '?utm_source=x' });
    expect(globalThis.fetch).not.toHaveBeenCalled();
    expect(datosDeAfiliado()).toEqual({});
  });

  it('avisa el clic y manda el mismo identificador al pagar', async () => {
    responder(true);
    await capturarAfiliado({ search: '?a=1&ref=abc23456', referrer: 'https://l.instagram.com/' });
    expect(cuerpo()).toMatchObject({ codigo: 'abc23456', referrer: 'https://l.instagram.com/' });
    expect(datosDeAfiliado()).toEqual({ visitante: cuerpo().visitante });
    await capturarAfiliado({ search: '?ref=otro2345' });
    expect(cuerpo(1).visitante).toBe(cuerpo(0).visitante);
  });

  it('un código que no existe no deja rastro', async () => {
    responder(false);
    await capturarAfiliado({ search: '?ref=noexiste' });
    expect(datosDeAfiliado()).toEqual({});
  });

  it('si el aviso falla, lo reintenta en la siguiente carga', async () => {
    responder(false, 500);
    await capturarAfiliado({ search: '?ref=abc23456' });
    responder(true);
    await capturarAfiliado({ search: '' });
    expect(cuerpo().codigo).toBe('abc23456');
    await capturarAfiliado({ search: '' });
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
  });

  it('vence a los 30 días', async () => {
    responder(true);
    await capturarAfiliado({ search: '?ref=abc23456' });
    const d = JSON.parse(window.localStorage.getItem('edv_afiliado_v1'));
    window.localStorage.setItem('edv_afiliado_v1', JSON.stringify({ ...d, el: Date.now() - 31 * 864e5 }));
    expect(datosDeAfiliado()).toEqual({});
  });

  it('marca los enlaces de Hotmart solo si llegó por un afiliado', async () => {
    const pago = 'https://pay.hotmart.com/M1?sck=HOTMART_SITE&off=abc&src=edv-guia-hero';
    expect(conAfiliadoEnHotmart(pago)).toBe(pago);
    responder(true);
    await capturarAfiliado({ search: '?ref=abc23456' });
    const marca = `af_${datosDeAfiliado().visitante.replace(/-/g, '')}`;
    const u = new URL(conAfiliadoEnHotmart(pago)).searchParams;
    expect([u.get('sck'), u.get('off'), u.get('src')]).toEqual([marca, 'abc', 'edv-guia-hero']);
    const go = conAfiliadoEnHotmart('https://go.hotmart.com/X?dp=1&src=edv-guia-hero');
    expect(new URL(go).searchParams.get('src')).toBe(`edv-guia-hero-${marca}`);
    expect(conAfiliadoEnHotmart(go)).toBe(go);
    expect(conAfiliadoEnHotmart('https://otro.com/hotmart.com')).toBe('https://otro.com/hotmart.com');
  });
});
