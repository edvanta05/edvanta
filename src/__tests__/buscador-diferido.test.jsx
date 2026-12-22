/**
 * El buscador de la cabecera ya no trae el índice de artículos al cargar
 * la página: lo pide al abrirse (rendimiento, 21-dic-2026).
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

  it('al abrirse carga el índice y muestra resultados', async () => {
    render(<MemoryRouter><GlobalSearch /></MemoryRouter>);
    fireEvent.click(screen.getByRole('button', { name: 'Buscar en Edvanta' }));
    const campo = await screen.findByRole('searchbox', { name: 'Término de búsqueda' });
    fireEvent.change(campo, { target: { value: 'farmacovigilancia' } });
    expect(await screen.findByText(/Ver todos los resultados de/, {}, { timeout: 15000 })).toBeTruthy();
  });
});
