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

const sesion = vi.hoisted(() => ({ user: null, count: 0 }));
vi.mock('../context/AuthContext', () => ({ useAuth: () => ({ user: sesion.user, profile: null }) }));
vi.mock('../context/CartContext', () => ({ useCart: () => ({ count: sesion.count, openCart: sesion.openCart }) }));

vi.mock('../components/InicioEstudiante', () => ({ default: () => <div>inicio del estudiante</div> }));

import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import AperturaInicio from '../components/AperturaInicio';
import FilaDeCursos from '../components/edvanta/FilasDeCursos';
import Hero from '../components/Hero';
import {
  EXPLORAR, EXPLORAR_MAS, FOOTER_COLUMNS, FOOTER_LEGAL, FOOTER_PRINCIPAL, CURSOS_PARA_EMPEZAR,
} from '../config/navEdvanta';
import { COMUNIDADES } from '../data/comunidadesSalud';
import { APERTURA, CLASE_DE_MUESTRA, ESTUDIAR_GRATIS, LAMINAS } from '../data/edvanta/heroInicio';
import { ESCUELAS } from '../data/edvanta/escuelas';
import { FILAS_DE_CURSOS, filasDeCursos, filasDelAula } from '../data/edvanta/filasDeCursos';
import { cursoPropio } from '../data/edvanta/catalogoInicio';
import {
  CUANTOS_GRUPOS, FOTO_DE_ESCUELA, GRUPOS_DEL_INICIO, GUIAS_DEL_INICIO, MUNDOS,
} from '../data/edvanta/seccionesInicio';
import { GUIAS_VENTA } from '../data/guiasVenta';
import BibliotecaHome from '../pages/BibliotecaHome';
import { safeNextPath } from '../lib/authRedirect';
import {
  aperturaDelInicio, datosDeCursosDelInicio, encabezadoDelInicio, filaDelInicio, primerasFilasDelInicio,
} from '../../scripts/lib/enlaces-del-inicio.mjs';

const raiz = path.resolve(__dirname, '../..');
const enPublico = (ruta) => existsSync(path.join(raiz, 'public', ruta));

beforeEach(() => { sesion.user = null; sesion.count = 0; });
afterEach(() => { cleanup(); vi.useRealTimers(); });

/** Como los devuelve /api/cursos-edvanta: desordenados y uno sin portada. */
const CURSOS = [
  { id: 30, title: 'Curso de Registro Sanitario de Biosimilares', to: '/curso-de-biosimilares', area: 'Asuntos Regulatorios', category: 'Asuntos Regulatorios', coverUrl: '/img/cursos/portadas-2026/biosimilares.webp', durationMinutes: 600, lessons: 12, publico: 'profesionales' },
  { id: 20, title: 'Curso de Farmacología Cardiovascular', to: '/curso-de-farmacologia-cardiovascular', area: 'Farmacología', category: 'Farmacología', coverUrl: '/img/otra/x.webp', durationMinutes: 480, lessons: 10, publico: 'profesionales' },
  { id: 3, title: 'Curso de Buenas Prácticas de Manufactura (BPM) en la Industria Farmacéutica', to: '/curso-de-bpm', area: 'Calidad', category: 'Calidad', coverUrl: null, durationMinutes: 300, lessons: 8, publico: 'profesionales' },
  { id: 10, title: 'Curso de Gestión de Calidad Farmacéutica', to: '/curso-de-gestion-de-calidad-farmaceutica', area: 'Calidad', category: 'Calidad', coverUrl: '/img/cursos/portadas-2026/gestion-de-calidad.webp', durationMinutes: 600, lessons: 14, publico: 'profesionales' },
  { id: 70, title: 'Curso de Marketing Farmacéutico', to: '/curso-de-marketing', area: 'Marketing Farmacéutico', category: 'Marketing farmacéutico', coverUrl: null, durationMinutes: 300, lessons: 9, publico: 'profesionales' },
];
const conCursos = () => vi.fn((url) => Promise.resolve(String(url).includes('/api/cursos-edvanta')
  ? { ok: true, status: 200, json: async () => ({ data: CURSOS }) }
  : { ok: false, status: 503, json: async () => ({}) }));

const montar = (que, ruta = '/') => render(<MemoryRouter initialEntries={[ruta]}>{que}</MemoryRouter>);

/** Etiqueta, clases, atributos que afectan el diseño y texto, en orden. */
function esqueleto(nodo) {
  const atributos = ['class', 'href', 'src', 'srcset', 'sizes', 'media', 'width', 'height', 'alt', 'type', 'placeholder', 'viewBox', 'd', 'fetchpriority', 'loading', 'style'];
  const lineas = [];
  const andar = (n, nivel) => {
    if (n.nodeType === 3) { if (n.textContent) lineas.push(`${' '.repeat(nivel)}"${n.textContent}"`); return; }
    if (n.nodeType !== 1) return;
    n.normalize();
    const attrs = atributos.filter((a) => n.hasAttribute(a)).map((a) => `${a}=${a === 'style' ? n.style.cssText : n.getAttribute(a)}`);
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

  it('la apertura, con un solo botón', () => {
    const { container } = montar(<AperturaInicio />);
    expect(esqueleto(deHtml(aperturaDelInicio()))).toEqual(esqueleto(container.querySelector('.apt')));
  });

  it('las filas de cursos, con y sin portada', () => {
    const filas = primerasFilasDelInicio(CURSOS);
    expect(filas.map((f) => f.id)).toEqual(['calidad', 'farmacologia', 'regulatorios']);
    filas.forEach((f, i) => {
      const { container, unmount } = montar(<FilaDeCursos fila={f} alAbrir={i === 0} />);
      expect(esqueleto(deHtml(filaDelInicio(f, i === 0)))).toEqual(esqueleto(container.querySelector('.fdc')));
      unmount();
    });
  });

  it('los datos de los cursos no pueden cerrar el script', () => {
    const html = datosDeCursosDelInicio([{ ...CURSOS[0], title: '</script><b>' }]);
    expect(html.match(/<\/script>/g)).toHaveLength(1);
    expect(JSON.parse(html.replace(/^<script[^>]*>|<\/script>$/g, ''))[0].title).toBe('</script><b>');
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

  it('el carrito lleva a su página y muestra cuántos productos hay', () => {
    sesion.count = 2;
    montar(<SiteHeader />);
    expect(screen.getByRole('link', { name: 'Ver carrito, 2 artículos' }).getAttribute('href')).toBe('/carrito');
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

  it('sus láminas llevan h2 y las ocultas no reciben el foco', () => {
    const { container } = montar(<Hero />);
    expect(container.querySelectorAll('h1')).toHaveLength(0);
    expect(container.querySelectorAll('.sl')).toHaveLength(5);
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
    fireEvent.click(screen.getByRole('button', { name: 'Portada 5 de 5' }));
    act(() => { vi.advanceTimersByTime(21000); });
    expect(activa(container)).toBe(4);
    fireEvent.click(screen.getByRole('button', { name: 'Portada siguiente' }));
    expect(activa(container)).toBe(0);
    fireEvent.keyDown(screen.getByRole('button', { name: 'Portada siguiente' }), { key: 'ArrowLeft' });
    expect(activa(container)).toBe(4);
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
  const secciones = ['Calidad farmacéutica', 'Farmacología y farmacia clínica', 'Asuntos regulatorios', 'Elige tu escuela', 'Guías y ebooks', 'Comunidades a las que te puedes unir', 'Termina el curso y muestra lo que sabes', 'Guías y kits para tu trabajo'];
  beforeEach(() => { vi.stubGlobal('fetch', conCursos()); });
  afterEach(() => vi.unstubAllGlobals());

  it('sin sesión abre con la apertura y los cursos: Calidad, Farmacología y Regulatorios', async () => {
    const { container } = montar(<BibliotecaHome />);
    await act(async () => {});
    const h1 = [...container.querySelectorAll('h1')].map((h) => h.textContent);
    expect(h1).toEqual(['Cursos de farmacia online con certificado.']);
    const titulos = [...container.querySelectorAll('h2')].map((h) => h.textContent);
    for (const t of secciones) expect(titulos).toContain(t);
    // Nada va antes de los cursos, y el carrusel queda después.
    const enOrden = [...container.querySelectorAll('.apt, .fdc, .hs')].map((e) => e.id);
    expect(enOrden.slice(0, 5)).toEqual(['inicio', 'cursos-calidad', 'cursos-farmacologia', 'cursos-regulatorios', 'portadas']);
    expect(enOrden).toContain('cursos-marketing');
    expect(document.title).toBe('Edvanta | Cursos de farmacia online con certificado');
  });

  it('con sesión abre con el inicio del estudiante, sin carrusel', async () => {
    sesion.user = { id: 'u1' };
    const { container } = montar(<BibliotecaHome />);
    await act(async () => {});
    expect(screen.getByText('inicio del estudiante')).toBeTruthy();
    expect(container.querySelector('.apt')).toBeNull();
    expect(container.querySelector('.hs')).toBeNull();
    expect(container.querySelector('#cursos-calidad')).toBeTruthy();
    expect(container.querySelectorAll('h1')).toHaveLength(1);
  });

  it('la apertura tiene un solo botón: crear la cuenta y entrar al aula', async () => {
    const { container } = montar(<BibliotecaHome />);
    await act(async () => {});
    const enlaces = [...container.querySelectorAll('.apt a')].map((a) => [a.textContent, a.getAttribute('href')]);
    expect(enlaces).toEqual([['Estudiar gratis', '/cuenta?modo=registro&next=%2Faula']]);
    expect(safeNextPath(new URL(ESTUDIAR_GRATIS, 'https://edvanta.co').searchParams.get('next'))).toBe('/aula');
  });

  it('si la API no responde usa los cursos que trae el HTML', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.resolve({ ok: false, status: 503, json: async () => ({}) })));
    const caja = document.createElement('div');
    caja.innerHTML = datosDeCursosDelInicio(CURSOS);
    document.body.append(caja);
    try {
      const { container } = montar(<BibliotecaHome />);
      expect(container.querySelector('#cursos-calidad .cd').getAttribute('href')).toBe('/curso-de-gestion-de-calidad-farmaceutica');
      await act(async () => {});
      expect(container.querySelectorAll('#cursos-calidad .cd').length).toBeGreaterThan(1);
    } finally { caja.remove(); }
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
      ...[APERTURA, ...LAMINAS].flatMap(({ imagen: i }) => [i.src, i.movil, ...i.srcSet.split(', ').map((p) => p.split(' ')[0])]),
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

  it('las áreas van en el orden que pidió Karla, también en las escuelas', () => {
    expect(FILAS_DE_CURSOS.filter((f) => f.primera).map((f) => f.id)).toEqual(['calidad', 'farmacologia', 'regulatorios']);
    expect(ESCUELAS.slice(0, 3).map((e) => e.slug)).toEqual(['calidad-y-produccion-farmaceutica', 'salud-y-farmacia-clinica', 'asuntos-regulatorios']);
    // En cada fila, primero los que tienen portada; los que no, también salen.
    const [calidad] = filasDeCursos(CURSOS.map(cursoPropio), { edutin: [] });
    expect(calidad.cursos.map((c) => c.numero)).toEqual([10, 3]);
  });

  it('cada fila lleva a una página que existe', () => {
    const escuelas = ESCUELAS.map((e) => `/escuelas/${e.slug}`);
    for (const f of FILAS_DE_CURSOS) expect([...escuelas, '/cursos/edutin']).toContain(f.to);
  });

  it('el catálogo del aula sale en el mismo orden y sin perder cursos', () => {
    const catalogo = ['Marketing farmacéutico', 'Farmacoterapia', 'Visita médica por producto', 'Asuntos Regulatorios', 'Calidad']
      .map((category, courseId) => ({ courseId, category }));
    const filas = filasDelAula(catalogo);
    expect(filas.map((f) => f.id)).toEqual(['calidad', 'farmacologia', 'regulatorios', 'marketing', 'otros']);
    expect(filas.flatMap((f) => f.cursos)).toHaveLength(catalogo.length);
  });
});
