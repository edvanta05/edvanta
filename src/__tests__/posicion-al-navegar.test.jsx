/**
 * Dónde queda la pantalla al navegar. Hasta el 24-dic-2026 un clic en el
 * pie o a mitad de página abría la siguiente a esa misma altura: muchas
 * veces, en su final.
 */
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Link, MemoryRouter, Route, Routes, useNavigate, useSearchParams } from 'react-router-dom';
import PosicionAlNavegar from '../components/PosicionAlNavegar';

const src = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ARRIBA = { top: 0, left: 0, behavior: 'instant' };

function Uno() {
  const [, setParams] = useSearchParams();
  return (
    <>
      <Link to="/dos">a dos</Link>
      <Link to="/">a la misma</Link>
      <Link to="/dos#planes">a planes</Link>
      <button type="button" onClick={() => setParams({ q: 'x' })}>filtrar</button>
    </>
  );
}
function Dos() {
  const navigate = useNavigate();
  return <><h1>Dos</h1><section id="planes" /><button type="button" onClick={() => navigate(-1)}>atrás</button></>;
}
const montar = (inicio = '/') => render(
  <MemoryRouter initialEntries={[inicio]}>
    <PosicionAlNavegar />
    <Routes><Route path="/" element={<Uno />} /><Route path="/dos" element={<Dos />} /></Routes>
  </MemoryRouter>,
);

describe('posición al navegar', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    window.scrollTo = vi.fn();
    Element.prototype.scrollIntoView = vi.fn();
  });
  afterEach(() => { cleanup(); vi.useRealTimers(); });

  it('un enlace a otra página arranca arriba, sin animación', () => {
    montar();
    expect(window.scrollTo).not.toHaveBeenCalled();
    fireEvent.click(screen.getByText('a dos'));
    expect(screen.getByText('Dos')).toBeTruthy();
    expect(window.scrollTo).toHaveBeenCalledWith(ARRIBA);
  });

  it('un enlace a la página actual vuelve arriba', () => {
    montar();
    fireEvent.click(screen.getByText('a la misma'));
    expect(window.scrollTo).toHaveBeenCalledWith(ARRIBA);
  });

  it('un filtro que solo cambia la consulta no mueve la página', () => {
    montar();
    fireEvent.click(screen.getByText('filtrar'));
    expect(window.scrollTo).not.toHaveBeenCalled();
  });

  it('«Atrás» deja la altura en manos del navegador', () => {
    montar();
    fireEvent.click(screen.getByText('a dos'));
    window.scrollTo.mockClear();
    fireEvent.click(screen.getByText('atrás'));
    expect(screen.getByText('a dos')).toBeTruthy();
    expect(window.scrollTo).not.toHaveBeenCalled();
  });

  it('un enlace con ancla llega a su sección', () => {
    montar();
    fireEvent.click(screen.getByText('a planes'));
    expect(Element.prototype.scrollIntoView.mock.contexts[0].id).toBe('planes');
    expect(window.scrollTo).not.toHaveBeenCalled();
  });

  it('sigue a la sección si lo de arriba termina de cargar, y la suelta al primer gesto', () => {
    montar('/dos#planes');
    const seccion = document.getElementById('planes');
    let alto = 1000;
    Object.defineProperty(document.documentElement, 'scrollHeight', { configurable: true, get: () => alto });
    const mover = (top) => { alto += 500; seccion.getBoundingClientRect = () => ({ top }); act(() => { vi.advanceTimersByTime(60); }); };
    const veces = () => Element.prototype.scrollIntoView.mock.calls.length;
    const antes = veces();
    mover(900);
    expect(veces()).toBe(antes + 1);
    fireEvent.wheel(window);
    mover(1800);
    expect(veces()).toBe(antes + 1);
  });

  it('suelta la sección si la persona se desplaza sin rueda ni teclado', () => {
    montar('/dos#planes');
    const seccion = document.getElementById('planes');
    act(() => { vi.advanceTimersByTime(1100); });
    const antes = Element.prototype.scrollIntoView.mock.calls.length;
    seccion.getBoundingClientRect = () => ({ top: -700 });
    act(() => { vi.advanceTimersByTime(300); });
    expect(Element.prototype.scrollIntoView.mock.calls.length).toBe(antes);
  });

  it('los hash de acceso (#access_token=…) no son secciones', () => {
    montar('/dos#access_token=abc');
    act(() => { vi.advanceTimersByTime(500); });
    expect(Element.prototype.scrollIntoView).not.toHaveBeenCalled();
  });

  it('la aplicación lo usa y ninguna página vuelve a subir por su cuenta al montarse', () => {
    expect(readFileSync(path.join(src, 'App.jsx'), 'utf8')).toContain('<PosicionAlNavegar />');
    // ExamenDetalle sube al cambiar de fase, no al entrar; la auditoría de diseño mueve un iframe.
    const permitidas = ['ExamenDetalle.jsx', 'AdminAuditoriaDiseno.jsx'];
    const culpables = readdirSync(path.join(src, 'pages')).filter((f) => f.endsWith('.jsx') && !permitidas.includes(f)
      && /window\.scrollTo\((0, 0|\{ top: 0, left: 0)/.test(readFileSync(path.join(src, 'pages', f), 'utf8')));
    expect(culpables).toEqual([]);
  });
});
