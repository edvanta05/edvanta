/**
 * Escuela de Marketing (diseño de diciembre de 2026): sus seis páginas
 * abren en su dirección, los botones llevan a algún lado y el HTML para
 * buscadores dice lo mismo que la página.
 */
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { existsSync } from 'node:fs';
import path from 'node:path';
import App from '../App';
import { CartProvider } from '../context/CartContext';
import { contextoDe } from '../config/navEdvanta';
import { CURSOS_ESCUELA, CURSOS_POR_MOLECULA, PAGINAS_ESCUELA_MARKETING, fotoMarketing, mensajeDePropuesta } from '../data/edvanta/escuelaMarketing';
import { CURSOS_ABIERTOS, PROGRAMAS_MARKETING } from '../data/edvanta/marketing';
import { contenidoEscuelaMarketing } from '../../scripts/lib/contenido-escuela-marketing.mjs';

const RUTAS = PAGINAS_ESCUELA_MARKETING.map((p) => p.ruta);
const CURSOS = [...CURSOS_ESCUELA.items, ...CURSOS_POR_MOLECULA].map((c) => c.ruta);
const OTRAS = ['/concurso-de-articulos-cientificos', '/instituciones/visitadores-medicos'];

afterEach(cleanup);

async function abrir(ruta) {
  const { container } = render(<MemoryRouter initialEntries={[ruta]}><CartProvider><App /></CartProvider></MemoryRouter>);
  await waitFor(() => expect(container.querySelector('.k-pg #pedir')).toBeTruthy(), { timeout: 15000 });
  return container.querySelector('.k-pg');
}

describe('direcciones', () => {
  it('son limpias, distintas y con título y descripción a la medida', () => {
    expect(RUTAS).toHaveLength(6);
    expect(new Set(RUTAS).size).toBe(6);
    for (const p of PAGINAS_ESCUELA_MARKETING) {
      expect(p.ruta).toMatch(/^\/escuelas\/marketing-y-comunicacion-farmaceutica(\/[a-z]+(-[a-z]+)*)?$/);
      expect(p.seoTitulo.length).toBeLessThanOrEqual(60);
      expect(p.descripcion.length).toBeLessThanOrEqual(155);
      expect(contextoDe(p.ruta)).toBe('instituciones');
      expect(existsSync(path.resolve('public', fotoMarketing(p.foto).src.slice(1)))).toBe(true);
    }
  });

  it('los programas siguen siendo de formación, no de instituciones', () => {
    expect(contextoDe(`${RUTAS[0]}/programas/${PROGRAMAS_MARKETING.at(-1).slug}`)).not.toBe('instituciones');
  });

  it('los cinco cursos llevan a la dirección de su página', () => {
    expect(CURSOS_ESCUELA.items.map((c) => c.ruta).sort()).toEqual(CURSOS_ABIERTOS.map((c) => c.ruta).sort());
  });
});

describe.each(PAGINAS_ESCUELA_MARKETING.map((p) => [p.id, p]))('página %s', (_id, p) => {
  it('abre, y cada enlace lleva a algún lado', async () => {
    const pg = await abrir(p.ruta);
    expect(pg.querySelectorAll('h1')).toHaveLength(1);
    expect(pg.querySelector('h1').textContent).toBe(p.titulo.join(' '));
    expect(within(pg.querySelector('.k-sn')).getByText(p.menu).getAttribute('aria-current')).toBe('page');

    for (const a of pg.querySelectorAll('a')) {
      const href = a.getAttribute('href');
      expect(href).toBeTruthy();
      expect(href).not.toContain('.dc.html');
      if (href.startsWith('#')) {
        expect(pg.querySelector(href), href).toBeTruthy();
      } else if (href.startsWith('/')) {
        const [ruta] = href.split('#');
        expect([...RUTAS, ...CURSOS, ...OTRAS], href).toContain(ruta);
        expect(a.target).toBe('');
      } else {
        expect(href).toMatch(/^(https:\/\/(wa\.me|api\.whatsapp\.com|doi\.org)\/|mailto:contacto@edvanta\.co$)/);
      }
    }
    for (const img of pg.querySelectorAll('img')) {
      expect(existsSync(path.resolve('public', img.getAttribute('src').slice(1))), img.src).toBe(true);
      for (const v of (img.getAttribute('srcset') || '').split(', ').filter(Boolean)) {
        expect(existsSync(path.resolve('public', v.split(' ')[0].slice(1))), v).toBe(true);
      }
    }
  });

  it('el HTML para buscadores trae el mismo título y las demás páginas', () => {
    const html = contenidoEscuelaMarketing(p);
    expect(html).toContain(`<h1>${p.titulo.join(' ')}</h1>`);
    for (const r of RUTAS.filter((x) => x !== p.ruta)) expect(html).toContain(`href="${r}"`);
    expect(html).not.toMatch(/undefined|\[object|\{producto\}|\[\d\]/);
  });
});

describe('formulario', () => {
  it('arma el mensaje de WhatsApp con lo que la persona escribe', async () => {
    const pg = await abrir(PAGINAS_ESCUELA_MARKETING[1].ruta);
    const form = within(pg.querySelector('#pedir'));
    fireEvent.change(form.getByLabelText('Producto o proyecto'), { target: { value: 'Producto X' } });
    fireEvent.change(form.getByLabelText('Empresa'), { target: { value: 'Laboratorio Y' } });
    fireEvent.click(form.getByRole('button', { name: 'LinkedIn' }));
    fireEvent.change(form.getByLabelText('Para cuándo'), { target: { value: 'En uno a tres meses' } });
    const esperado = 'Hola, Edvanta. Escribo de Laboratorio Y. Quiero una propuesta para Producto X: lanzamiento o evento, LinkedIn. Lo necesito en uno a tres meses.';
    expect(form.getByText(esperado)).toBeTruthy();
    expect(decodeURIComponent(screen.getByText('Enviar por WhatsApp').closest('a').href)).toContain(esperado);
  });

  it('sin datos, el mensaje igual se entiende', () => {
    expect(mensajeDePropuesta()).toBe('Hola, Edvanta. Quiero una propuesta para mi producto. Aún no tengo fecha.');
  });
});
