import { describe, expect, it } from 'vitest';
import { medidasDeImagen } from '../../scripts/lib/medidas-de-imagen.mjs';

// Medidas comprobadas con Pillow el 24-dic-2026.
describe('medidas de imagen para el prerender de artículos', () => {
  it('lee WebP, PNG y JPEG de public/', () => {
    expect(medidasDeImagen('/img/articulos/registro-sanitario-invima-paso-1.webp')).toEqual({ ancho: 640, alto: 320 });
    expect(medidasDeImagen('/img/og-edvanta.png')).toEqual({ ancho: 1200, alto: 630 });
    expect(medidasDeImagen('/img/port-hipotiroidismo.jpg')).toEqual({ ancho: 422, alto: 553 });
    expect(medidasDeImagen('/img/escuelas/marketing.webp?v=2')).toEqual({ ancho: 1200, alto: 800 });
  });

  it('no inventa medidas: archivo inexistente, externo o fuera de public', () => {
    expect(medidasDeImagen('/images/articulos/no-existe.webp')).toBeNull();
    expect(medidasDeImagen('https://edvanta.co/img/og-edvanta.png')).toBeNull();
    expect(medidasDeImagen('/../package.json')).toBeNull();
  });
});
