import { describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import NotFound from '../pages/NotFound';

vi.mock('../components/edvanta/SiteHeader', () => ({ default: () => null }));
vi.mock('../components/edvanta/SiteFooter', () => ({ default: () => null }));

function cabeceraDelSitio() {
  document.head.innerHTML = [
    '<meta name="robots" content="index, follow, max-image-preview:large" />',
    '<link rel="canonical" href="https://edvanta.co/" />',
  ].join('');
  document.title = 'Edvanta | Cursos de farmacia online con certificado';
}

describe('página no encontrada (soft 404 en Amplify)', () => {
  it('deja una sola etiqueta robots en noindex y quita el canonical del inicio', () => {
    cabeceraDelSitio();
    render(<MemoryRouter><NotFound /></MemoryRouter>);
    const robots = document.head.querySelectorAll('meta[name="robots"]');
    expect(robots).toHaveLength(1);
    expect(robots[0].getAttribute('content')).toBe('noindex, follow');
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
    expect(document.title).toBe('Página no encontrada | Edvanta');
  });

  it('al salir devuelve la cabecera como estaba', () => {
    cabeceraDelSitio();
    const { unmount } = render(<MemoryRouter><NotFound /></MemoryRouter>);
    unmount();
    const robots = document.head.querySelectorAll('meta[name="robots"]');
    expect(robots).toHaveLength(1);
    expect(robots[0].getAttribute('content')).toBe('index, follow, max-image-preview:large');
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe('https://edvanta.co/');
    expect(document.title).toBe('Edvanta | Cursos de farmacia online con certificado');
  });
});
