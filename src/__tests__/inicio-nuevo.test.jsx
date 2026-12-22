/**
 * Encabezado, pie e inicio del rediseño (22-dic-2026).
 *
 * El inicio llega escrito en el HTML y la aplicación lo reemplaza después de
 * pintar: si las dos versiones no son iguales, la página salta (CLS). Aquí
 * se comparan etiqueta por etiqueta.
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

const sesion = vi.hoisted(() => ({ user: null, openCart: vi.fn(), count: 0 }));
vi.mock('../context/AuthContext', () => ({ useAuth: () => ({ user: sesion.user, profile: null }) }));
vi.mock('../context/CartContext', () => ({ useCart: () => ({ count: sesion.count, openCart: sesion.openCart }) }));

vi.mock('../components/InicioEstudiante', () => ({ default: () => <div>inicio del estudiante</div> }));

import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import Hero from '../components/Hero';
import {
  EXPLORAR, EXPLORAR_MAS, FOOTER_COLUMNS, FOOTER_LEGAL, FOOTER_PRINCIPAL, CURSOS_PARA_EMPEZAR,
} from '../config/navEdvanta';
import { COMUNIDADES } from '../data/comunidadesSalud';
import { CLASE_DE_MUESTRA, LAMINAS } from '../data/edvanta/heroInicio';
import { ESCUELAS } from '../data/edvanta/escuelas';
import {
  CUANTOS_GRUPOS, FOTO_DE_ESCUELA, GRUPOS_DEL_INICIO, GUIAS_DEL_INICIO, MUNDOS,
} from '../data/edvanta/seccionesInicio';
import { GUIAS_VENTA } from '../data/guiasVenta';
import BibliotecaHome, { intercalarPorArea } from '../pages/BibliotecaHome';
import { carruselDelInicio, encabezadoDelInicio } from '../../scripts/lib/enlaces-del-inicio.mjs';

const raiz = path.resolve(__dirname, '../..');
const enPublico = (ruta) => existsSync(path.join(raiz, 'public', ruta));

beforeEach(() => { sesion.user = null; sesion.count = 0; sesion.openCart.mockClear(); });
afterEach(() => { cleanup(); vi.useRealTimers(); });

const montar = (que, ruta = '/') => render(<MemoryRouter initialEntries={[ruta]}>{que}</MemoryRouter>);

/** Etiqueta, clases, atributos que afectan el diseño y texto, en orden. */
function esqueleto(nodo) {
  const atributos = ['class', 'href', 'src', 'srcset', 'sizes', 'media', 'width', 'height', 'alt', 'type', 'placeholder', 'viewBox', 'd', 'fetchpriority'];
  const lineas = [];
  const andar = (n, nivel) => {
    if (n.nodeType === 3) { if (n.textContent) lineas.push(`${' '.repeat(nivel)}"${n.textContent}"`); return; }
    if (n.nodeType !== 1) return;
    n.normalize();
    const attrs = atributos.filter((a) => n.hasAttribute(a)).map((a) => `${a}=${n.getAttribute(a)}`);
    lineas.push(`${' '.repeat(nivel)}${n.tagName.toLowerCase()} ${attrs.join(' ')}`.trimEnd());
    [...n.childNodes].forEach((h) => andar(h, nivel + 1));
  };
  andar(nodo, 0);
  return lineas;
}
const deHtml = (html) => {
  const caja = document.createElement('div');
  caja.innerHTML = html;
  expect(caja.children).toHaveLength(1);
  return caja.firstElementChild;
};

describe('el inicio del HTML es igual al que dibuja la aplicación', () => {
  it('el encabezado', () => {
    const { container } = montar(<SiteHeader />);
    expect(esqueleto(deHtml(encabezadoDelInicio()))).toEqual(esqueleto(container.querySelector('.encabezado')));
  });

  it('el carrusel, con sus seis láminas', () => {
    const { container } = montar(<Hero />);
    expect(esqueleto(deHtml(carruselDelInicio()))).toEqual(esqueleto(container.querySelector('.hs')));
  });
});

describe('encabezado', () => {
  it('«Explorar» abre el menú con todos los enlaces, Escape lo cierra y devuelve el foco', () => {
    montar(<SiteHeader />, '/cursos');
    const boton = screen.getByRole('button', { name: 'Explorar' });
    expect(screen.queryByRole('navigation', { name: 'Explorar' })).toBeNull();
    fireEvent.click(boton);
    expect(boton.getAttribute('aria-expanded')).toBe('true');
    const hrefs = within(screen.getByRole('navigation', { name: 'Explorar' })).getAllByRole('link').map((a) => a.getAttribute('href'));
    for (const g of [...EXPLORAR, ...EXPLORAR_MAS]) for (const i of g.items) expect(hrefs).toContain(i.to);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('navigation', { name: 'Explorar' })).toBeNull();
    expect(document.activeElement).toBe(boton);
  });

  it('en las páginas de pacientes, sus enlaces van primero', () => {
    const { container } = montar(<SiteHeader />, '/contigo/tiroides');
    expect(screen.getByRole('link', { name: 'Pacientes' }).getAttribute('aria-current')).toBe('true');
    fireEvent.click(screen.getByRole('button', { name: 'Explorar' }));
    expect(container.querySelector('.mas b').textContent).toBe('Para pacientes');
  });

  it('el carrito abre el panel y muestra cuántos productos hay', () => {
    sesion.count = 2;
    montar(<SiteHeader />);
    fireEvent.click(screen.getByRole('button', { name: 'Abrir carrito, 2 artículos' }));
    expect(sesion.openCart).toHaveBeenCalledTimes(1);
  });

  it('con sesión cambia «Iniciar sesión» por la cuenta y el aula', () => {
    sesion.user = { id: 'u1' };
    montar(<SiteHeader />);
    expect(screen.queryByText('Iniciar sesión')).toBeNull();
    expect(screen.getByRole('link', { name: 'Mi cuenta' }).getAttribute('href')).toBe('/cuenta');
    expect(screen.getByRole('link', { name: 'Mi aula' }).getAttribute('href')).toBe('/aula');
  });
});

describe('pie de página', () => {
  it('tiene las tres columnas, el mapa completo, lo legal y el ancla de contacto', () => {
    const { container } = montar(<SiteFooter />, '/terminos');
    const pie = container.querySelector('footer#contacto');
    const hrefs = [...pie.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    for (const c of [...FOOTER_PRINCIPAL, ...FOOTER_COLUMNS]) for (const l of c.links) expect(hrefs).toContain(l.to);
    for (const l of FOOTER_LEGAL) expect(hrefs).toContain(l.to);
    expect(pie.textContent).toContain('cursos afiliados');
  });
});

describe('carrusel del inicio', () => {
  const activa = (c) => [...c.querySelectorAll('.sl')].findIndex((s) => s.classList.contains('on'));

  it('un solo h1; las demás láminas llevan h2 y no reciben el foco', () => {
    const { container } = montar(<Hero />);
    expect(container.querySelectorAll('h1')).toHaveLength(1);
    expect(container.querySelector('h1').textContent).toBe('Estudia online y certifica tus conocimientos.');
    expect(container.querySelectorAll('.sl')).toHaveLength(6);
    const ocultas = [...container.querySelectorAll('.sl:not(.on)')];
    for (const s of ocultas) {
      expect(s.getAttribute('aria-hidden')).toBe('true');
      for (const a of s.querySelectorAll('a')) expect(a.getAttribute('tabindex')).toBe('-1');
    }
  });

  it('avanza solo, se pausa y no sigue después de elegir una lámina', () => {
    vi.useFakeTimers();
    const { container } = montar(<Hero />);
    act(() => { vi.advanceTimersByTime(7000); });
    expect(activa(container)).toBe(1);
    fireEvent.click(screen.getByRole('button', { name: 'Pausar las portadas' }));
    act(() => { vi.advanceTimersByTime(21000); });
    expect(activa(container)).toBe(1);
    fireEvent.click(screen.getByRole('button', { name: 'Reproducir las portadas' }));
    act(() => { vi.advanceTimersByTime(7000); });
    expect(activa(container)).toBe(2);
    fireEvent.click(screen.getByRole('button', { name: 'Portada 6 de 6' }));
    act(() => { vi.advanceTimersByTime(21000); });
    expect(activa(container)).toBe(5);
    fireEvent.click(screen.getByRole('button', { name: 'Portada siguiente' }));
    expect(activa(container)).toBe(0);
    fireEvent.keyDown(screen.getByRole('button', { name: 'Portada siguiente' }), { key: 'ArrowLeft' });
    expect(activa(container)).toBe(5);
  });

  it('con «reducir movimiento» no avanza solo', () => {
    vi.useFakeTimers();
    const antes = window.matchMedia;
    window.matchMedia = () => ({ matches: true, addEventListener() {}, removeEventListener() {} });
    try {
      const { container } = montar(<Hero />);
      act(() => { vi.advanceTimersByTime(30000); });
      expect(activa(container)).toBe(0);
    } finally { window.matchMedia = antes; }
  });
});

describe('página de inicio', () => {
  const secciones = ['Cursos', 'Elige tu escuela', 'Guías y ebooks', 'Comunidades a las que te puedes unir', 'Termina el curso y muestra lo que sabes', 'Guías y kits para tu trabajo'];
  beforeEach(() => { vi.stubGlobal('fetch', vi.fn(() => Promise.resolve({ ok: false, status: 503, json: async () => ({}) }))); });
  afterEach(() => vi.unstubAllGlobals());

  it('sin sesión abre con el carrusel y trae todas las secciones', async () => {
    const { container } = montar(<BibliotecaHome />);
    await act(async () => {});
    expect(container.querySelector('.hs')).toBeTruthy();
    expect(container.querySelectorAll('h1')).toHaveLength(1);
    const titulos = [...container.querySelectorAll('h2')].map((h) => h.textContent);
    for (const t of secciones) expect(titulos).toContain(t);
    expect(document.title).toBe('Edvanta | Cursos de farmacia online con certificado');
  });

  it('con sesión abre con el inicio del estudiante, sin carrusel', async () => {
    sesion.user = { id: 'u1' };
    const { container } = montar(<BibliotecaHome />);
    await act(async () => {});
    expect(screen.getByText('inicio del estudiante')).toBeTruthy();
    expect(container.querySelector('.hs')).toBeNull();
    expect(container.querySelectorAll('h1')).toHaveLength(1);
  });

  it('el filtro por área deja solo los cursos de esa área', async () => {
    const { container } = montar(<BibliotecaHome />);
    await act(async () => {});
    const boton = within(screen.getByRole('group', { name: 'Filtrar por área' })).getByRole('button', { name: 'Datos e IA' });
    fireEvent.click(boton);
    expect(boton.getAttribute('aria-pressed')).toBe('true');
    const areas = new Set([...container.querySelectorAll('#cursos .cd .lb')].map((e) => e.textContent));
    expect([...areas]).toEqual(['Datos e IA']);
  });
});

describe('datos del inicio', () => {
  it('los grupos son los de comunidadesSalud.js, con el mismo enlace', () => {
    expect(COMUNIDADES).toHaveLength(CUANTOS_GRUPOS);
    for (const g of GRUPOS_DEL_INICIO) {
      expect(COMUNIDADES.find((c) => c.slug === g.slug)?.grupoWhatsapp, g.slug).toBe(g.url);
    }
  });

  it('las guías existen y tienen portada', () => {
    for (const slug of [...GUIAS_DEL_INICIO.profesionales, ...GUIAS_DEL_INICIO.pacientes]) {
      expect(GUIAS_VENTA.find((g) => g.slug === slug)?.portada, slug).toBeTruthy();
    }
    expect(GUIAS_VENTA.some((g) => LAMINAS.some((l) => l.ficha[3] === `/guia/${g.slug}`))).toBe(true);
  });

  it('las imágenes existen', () => {
    const rutas = [
      '/img/logo-edvanta.svg', '/img/inicio/comunidades-tarjeta.webp',
      ...LAMINAS.flatMap(({ imagen: i }) => [i.src, i.movil, ...i.srcSet.split(', ').map((p) => p.split(' ')[0])]),
      ...ESCUELAS.map((e) => FOTO_DE_ESCUELA[e.slug]),
      ...GRUPOS_DEL_INICIO.map((g) => g.imagen),
      ...MUNDOS.flatMap((m) => [m.imagen, m.imagen.replace('.webp', '-480.webp')]),
    ];
    expect(rutas.filter((r) => !r || !enPublico(r))).toEqual([]);
  });

  it('la clase de muestra y los cursos sugeridos son públicos', () => {
    const clases = JSON.parse(readFileSync(path.join(raiz, 'src/data/clases-abiertas.json'), 'utf8'));
    expect(clases[CLASE_DE_MUESTRA]).toBeTruthy();
    for (const c of CURSOS_PARA_EMPEZAR) expect(c.to).toMatch(/^\/curso-(de|para)-[a-z0-9-]+$/);
  });

  it('«Todos» reparte los cursos por área sin perder ninguno', () => {
    const cursos = [['a', 1], ['a', 2], ['a', 3], ['b', 4], ['c', 5]].map(([area, id]) => ({ area, id }));
    expect(intercalarPorArea(cursos).map((c) => c.id)).toEqual([1, 4, 5, 2, 3]);
  });
});
