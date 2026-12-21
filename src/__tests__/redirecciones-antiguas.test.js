import { describe, expect, it } from 'vitest';
import { htmlDeRedireccion, paresDeRedireccion, rutaValida } from '../../scripts/redirecciones-antiguas.mjs';

describe('redirecciones de direcciones antiguas en Amplify', () => {
  it('acepta solo rutas que se pueden guardar como archivo', () => {
    expect(rutaValida('/cursos/nutricion-avanzada-9767')).toBe(true);
    expect(rutaValida('/curso/53')).toBe(true);
    expect(rutaValida('/cursos?x=1')).toBe(false);
    expect(rutaValida('/../etc/passwd')).toBe(false);
    expect(rutaValida('/a//b')).toBe(false);
    expect(rutaValida('/a/')).toBe(false);
    expect(rutaValida(null)).toBe(false);
  });

  it('resuelve cadenas en un solo salto y descarta ciclos', () => {
    const pares = paresDeRedireccion([
      { antigua: '/curso/1', nueva: '/curso-de-a-viejo' },
      { antigua: '/curso-de-a-viejo', nueva: '/curso-de-a' },
      { antigua: '/x', nueva: '/y' },
      { antigua: '/y', nueva: '/x' },
      { antigua: '/igual', nueva: '/igual' },
    ]);
    expect(pares.get('/curso/1')).toBe('/curso-de-a');
    expect(pares.get('/curso-de-a-viejo')).toBe('/curso-de-a');
    expect(pares.has('/x')).toBe(false);
    expect(pares.has('/igual')).toBe(false);
  });

  it('escribe canonical, meta refresh y enlace a la vigente, sin noindex', () => {
    const html = htmlDeRedireccion('/curso-de-nutricion-avanzada');
    expect(html).toContain('<link rel="canonical" href="https://edvanta.co/curso-de-nutricion-avanzada" />');
    expect(html).toContain('content="0; url=https://edvanta.co/curso-de-nutricion-avanzada"');
    expect(html).toContain('<a href="https://edvanta.co/curso-de-nutricion-avanzada">');
    expect(html).not.toContain('noindex');
  });
});
