import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BlockView } from '../aula/blocks/BlockView';

describe('ilustración del sitio dentro de una clase', () => {
  it('se muestra desde su dirección, sin pasar por el almacén de archivos', () => {
    const { container } = render(<BlockView block={{ id: 1, type: 'imagen', data: { url: '/img/clases/laminas/ingles-2.webp', alt: 'Laura mira la hora.' } }} files={{}} />);
    const img = container.querySelector('img');
    expect(img.getAttribute('src')).toBe('/img/clases/laminas/ingles-2.webp');
    expect(img.alt).toBe('Laura mira la hora.');
  });
});
