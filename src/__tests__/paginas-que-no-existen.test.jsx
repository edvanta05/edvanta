/**
 * Una dirección que no corresponde a nada no puede presentarse como
 * página indexable.
 *
 * El sitio es una aplicación de una sola página: el servidor responde 200
 * a cualquier dirección y es el navegador el que decide qué mostrar. Sin
 * estas reglas, Google lee la ficha inexistente de un medicamento como una
 * copia válida de la plantilla y la indexa (lo que llaman «soft 404»).
 */
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { NoEsta } from '../components/estudio/piezas.jsx';
import { setCanonical } from '../utils/seo.js';

const robots = () => document.head.querySelector('meta[name="robots"]')?.getAttribute('content');
const canonical = () => document.head.querySelector('link[rel="canonical"]')?.getAttribute('href');

describe('direcciones que no corresponden a nada', () => {
  afterEach(() => {
    cleanup();
    document.head.querySelectorAll('meta[name="robots"], link[rel="canonical"]').forEach((el) => el.remove());
  });

  it('el aviso de «no está» marca la página noindex', () => {
    render(
      <MemoryRouter>
        <NoEsta titulo="No encontramos este artículo" texto="Puede que el tema tenga otro nombre." to="/salud" boton="Ver la biblioteca" />
      </MemoryRouter>,
    );
    expect(screen.getByText('No encontramos este artículo')).toBeTruthy();
    expect(robots()).toBe('noindex,follow');
  });

  it('y no deja canonical, para no declararse copia de la plantilla', () => {
    setCanonical('https://edvanta.co/salud/lo-que-sea');
    expect(canonical()).toBe('https://edvanta.co/salud/lo-que-sea');
    render(
      <MemoryRouter>
        <NoEsta titulo="No encontramos esta ficha" texto="Revisa el nombre." to="/medicamentos" boton="Ver las fichas" />
      </MemoryRouter>,
    );
    expect(canonical()).toBeUndefined();
  });
});
