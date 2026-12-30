import { beforeEach, describe, expect, it, vi } from 'vitest';

let m;
beforeEach(async () => {
  vi.resetModules();
  window.localStorage.clear();
  globalThis.fetch = vi.fn(() => Promise.resolve({ ok: false, status: 401, json: () => Promise.resolve({}) }));
  m = await import('../lib/misCursos.js');
});

describe('quién mira, una sola pregunta por página', () => {
  it('varias partes de la página comparten la misma respuesta', async () => {
    const [a, b, c] = await Promise.all([m.miAula(), m.miAula(), m.misCursos()]);
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(a).toEqual({ sesion: false, cursos: [] });
    expect(b).toBe(a);
    expect(c).toEqual([]);
  });

  it('una vez respondida no se guarda: la siguiente vuelve a preguntar', async () => {
    await m.miAula();
    await m.miAula();
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it('inscribirse no reutiliza una pregunta anterior', async () => {
    const antes = m.miAula();
    await m.inscribirme(5);
    await antes;
    await m.miAula();
    // /me/courses, el intento de inscripción y otra vez /me/courses.
    expect(fetch.mock.calls.map(([u]) => String(u).replace(/^.*\/api\/aula/, ''))).toEqual(['/me/courses', '/me/catalog/5/enroll', '/me/courses']);
  });
});
