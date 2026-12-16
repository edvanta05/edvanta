import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { crearFetchDeApi } from '../config/api.js';

const BASE = 'https://api.example.com';
const ORIGEN = 'https://edvanta.co';

function preparar(base = BASE) {
  const original = vi.fn(async () => new Response('{}'));
  return { original, fetchApi: crearFetchDeApi(original, base, ORIGEN) };
}

describe('crearFetchDeApi', () => {
  it("reescribe '/api/x' hacia la API y envía credentials 'include'", async () => {
    const { original, fetchApi } = preparar();
    await fetchApi('/api/x?a=1#h');
    expect(original).toHaveBeenCalledWith('https://api.example.com/api/x?a=1#h', { credentials: 'include' });
  });

  it('reescribe una URL absoluta del mismo origen que la página', async () => {
    const { original, fetchApi } = preparar();
    await fetchApi('https://edvanta.co/api/x?b=2', { method: 'POST' });
    expect(original).toHaveBeenCalledWith('https://api.example.com/api/x?b=2', { method: 'POST', credentials: 'include' });
  });

  it('acepta un objeto URL', async () => {
    const { original, fetchApi } = preparar();
    await fetchApi(new URL('https://edvanta.co/api/y'));
    expect(original.mock.calls[0][0]).toBe('https://api.example.com/api/y');
  });

  it("respeta 'omit' y manda la sesión con 'same-origin' (la API está en otro origen)", async () => {
    const { original, fetchApi } = preparar();
    await fetchApi('/api/x', { credentials: 'omit' });
    await fetchApi('/api/x', { credentials: 'same-origin' });
    // Así llamaba el aula (src/aula/api.js): sin la cookie, la API daba 401.
    await fetchApi('https://api.example.com/api/aula/me/courses', { method: 'GET', credentials: 'same-origin', headers: { 'X-Aula-Request': '1' } });
    expect(original.mock.calls[0][1].credentials).toBe('omit');
    expect(original.mock.calls[1][1].credentials).toBe('include');
    expect(original.mock.calls[2][1]).toMatchObject({ method: 'GET', credentials: 'include', headers: { 'X-Aula-Request': '1' } });
  });

  it("una Request con 'same-origin' también sale con la sesión", async () => {
    const { original, fetchApi } = preparar();
    await fetchApi(new Request('https://edvanta.co/api/aula/me', { credentials: 'same-origin' }), { credentials: 'same-origin' });
    expect(original.mock.calls[0][1].credentials).toBe('include');
  });

  it('el cliente del aula pide con la sesión', () => {
    const fuente = readFileSync(path.resolve(__dirname, '../aula/api.js'), 'utf8');
    expect(fuente).not.toMatch(/credentials:\s*'same-origin'/);
  });

  it("pone credentials 'include' a lo que ya apunta a la base de la API", async () => {
    const { original, fetchApi } = preparar();
    await fetchApi('https://api.example.com/api/z');
    expect(original).toHaveBeenCalledWith('https://api.example.com/api/z', { credentials: 'include' });
  });

  it('no toca las URL que no son de la API', async () => {
    const { original, fetchApi } = preparar();
    const init = { method: 'GET' };
    await fetchApi('/img/logo.png', init);
    await fetchApi('https://otro.com/api/x', init);
    await fetchApi('//otro.com/api/x');
    await fetchApi('https://edvanta.co/cursos');
    expect(original.mock.calls[0]).toEqual(['/img/logo.png', init]);
    expect(original.mock.calls[0][1]).toBe(init);
    expect(original.mock.calls[1][0]).toBe('https://otro.com/api/x');
    expect(original.mock.calls[2]).toEqual(['//otro.com/api/x', undefined]);
    expect(original.mock.calls[3][0]).toBe('https://edvanta.co/cursos');
  });

  it('con un Request construye uno nuevo conservando método, headers, body y signal', async () => {
    const { original, fetchApi } = preparar();
    const control = new AbortController();
    const req = new Request('https://edvanta.co/api/pedido', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Test': '1' },
      body: JSON.stringify({ a: 1 }),
      signal: control.signal,
    });
    await fetchApi(req);
    const [nueva, init] = original.mock.calls[0];
    expect(nueva).toBeInstanceOf(Request);
    expect(nueva.url).toBe('https://api.example.com/api/pedido');
    expect(nueva.method).toBe('POST');
    expect(nueva.headers.get('x-test')).toBe('1');
    expect(await nueva.text()).toBe('{"a":1}');
    control.abort();
    expect(nueva.signal.aborted).toBe(true);
    expect(init.credentials).toBe('include');
  });

  it('un Request que no es de la API pasa intacto', async () => {
    const { original, fetchApi } = preparar();
    const req = new Request('https://otro.com/x');
    await fetchApi(req);
    expect(original.mock.calls[0][0]).toBe(req);
  });

  it("es un no-op con base '' o '/api' o sin esquema http(s)", () => {
    const original = vi.fn();
    expect(crearFetchDeApi(original, '', ORIGEN)).toBe(original);
    expect(crearFetchDeApi(original, '/api', ORIGEN)).toBe(original);
    expect(crearFetchDeApi(original, 'api.example.com', ORIGEN)).toBe(original);
  });
});
