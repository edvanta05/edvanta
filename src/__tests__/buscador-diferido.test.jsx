/**
 * El buscador de la cabecera ya no trae el índice de artículos al cargar
 * la página: lo pide al entrar al campo (rendimiento, 21-dic-2026). Desde el
 * 22-dic-2026 es un campo visible con sugerencias, no una ventana.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import GlobalSearch from '../components/edvanta/GlobalSearch';

afterEach(cleanup);

describe('buscador de la cabecera', () => {
  it('no importa el índice de búsqueda de forma estática', () => {
    const src = readFileSync(join(process.cwd(), 'src/components/edvanta/GlobalSearch.jsx'), 'utf8');
    expect(src).not.toMatch(/^import .*lib\/edvanta\/search/m);
    expect(src).toMatch(/import\('\.\.\/\.\.\/lib\/edvanta\/search'\)/);
  });

  it('al entrar al campo sugiere cursos; al escribir carga el índice y muestra resultados', async () => {
    render(<MemoryRouter><GlobalSearch /></MemoryRouter>);
    const campo = screen.getByRole('combobox', { name: 'Buscar en Edvanta' });
    expect(screen.queryByRole('listbox')).toBeNull();
    fireEvent.focus(campo);
    expect(screen.getByText('Cursos para empezar')).toBeTruthy();
    expect(screen.getAllByRole('option').length).toBeGreaterThan(3);
    fireEvent.change(campo, { target: { value: 'farmacovigilancia' } });
    const todos = await screen.findByText(/Ver todos los resultados de/, {}, { timeout: 15000 });
    expect(todos.closest('a').getAttribute('href')).toBe('/buscar?q=farmacovigilancia');
    // Con las flechas se recorren las sugerencias sin salir del campo.
    fireEvent.keyDown(campo, { key: 'ArrowDown' });
    const primera = screen.getAllByRole('option')[0];
    expect(primera.getAttribute('aria-selected')).toBe('true');
    expect(campo.getAttribute('aria-activedescendant')).toBe(primera.id);
    fireEvent.keyDown(campo, { key: 'Escape' });
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('«/» lleva al campo y, sin JavaScript, el formulario abre /buscar', () => {
    const { container } = render(<MemoryRouter><GlobalSearch /></MemoryRouter>);
    fireEvent.keyDown(document, { key: '/' });
    expect(document.activeElement).toBe(screen.getByRole('combobox', { name: 'Buscar en Edvanta' }));
    expect(container.querySelector('form').getAttribute('action')).toBe('/buscar');
    expect(container.querySelector('input').getAttribute('name')).toBe('q');
  });
});
