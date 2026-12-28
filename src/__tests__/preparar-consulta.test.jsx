/**
 * «Preparar mi consulta»: la primera herramienta del aula que funciona
 * en cualquier ruta, sin cuenta.
 *
 * Lo que estas pruebas cuidan: que lo escrito se quede en el navegador
 * de la persona y no viaje a ningún servidor, que no se pierda al
 * recargar y que se pueda borrar.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, fireEvent, act } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { readFileSync } from 'node:fs';
import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';
import PrepararConsulta from '../pages/contigo/PrepararConsulta';

// La página lleva el encabezado del sitio, que necesita la sesión y el
// carrito; no se consultan, pero tienen que existir.
global.fetch = global.fetch || vi.fn(() => Promise.resolve({ ok: false, status: 200, json: () => Promise.resolve({}) }));
window.scrollTo = window.scrollTo || vi.fn();
window.print = vi.fn();

const abrir = (ruta = 'tiroides') => render(
  <MemoryRouter initialEntries={[`/mi-cuidado/ruta/${ruta}/consulta`]}>
    <AuthProvider>
      <CartProvider>
        <Routes><Route path="/mi-cuidado/ruta/:ruta/consulta" element={<PrepararConsulta />} /></Routes>
      </CartProvider>
    </AuthProvider>
  </MemoryRouter>,
);

describe('preparar mi consulta', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    window.localStorage.clear();
  });
  afterEach(() => { cleanup(); vi.useRealTimers(); window.localStorage.clear(); });

  it('guarda en el navegador lo que la persona escribe', () => {
    const { container } = abrir();
    fireEvent.change(container.querySelector('#objetivo'), { target: { value: 'Entender el cambio de marca' } });
    act(() => { vi.advanceTimersByTime(1200); });
    const guardado = JSON.parse(window.localStorage.getItem('edvanta:consulta:tiroides'));
    expect(guardado.objetivo).toBe('Entender el cambio de marca');
  });

  it('lo escrito sigue ahí al volver a abrirla', () => {
    window.localStorage.setItem('edvanta:consulta:tiroides', JSON.stringify({
      objetivo: 'Revisar mi dosis con el médico', preguntas: ['¿Repito la TSH?', '¿Y el hierro?'],
    }));
    const { container } = abrir();
    expect(container.querySelector('#objetivo').value).toBe('Revisar mi dosis con el médico');
    expect(container.querySelectorAll('.pcon-p li')).toHaveLength(2);
  });

  it('cada ruta guarda lo suyo, sin mezclarse', () => {
    const { container, unmount } = abrir('tiroides');
    fireEvent.change(container.querySelector('#objetivo'), { target: { value: 'Lo de la tiroides' } });
    act(() => { vi.advanceTimersByTime(1200); });
    unmount();
    const otra = abrir('diabetes');
    expect(otra.container.querySelector('#objetivo').value).toBe('');
    expect(window.localStorage.getItem('edvanta:consulta:tiroides')).toContain('Lo de la tiroides');
  });

  it('se puede borrar, y queda borrado', () => {
    window.localStorage.setItem('edvanta:consulta:tiroides', JSON.stringify({ objetivo: 'Algo privado' }));
    const { container } = abrir();
    fireEvent.click(screen.getByRole('button', { name: /Borrar lo que escribí/i }));
    fireEvent.click(screen.getByRole('button', { name: /Sí, borrar/i }));
    expect(window.localStorage.getItem('edvanta:consulta:tiroides')).toBeNull();
    expect(container.querySelector('#objetivo').value).toBe('');
  });

  it('no manda nada a ningún servidor ni la indexa un buscador', () => {
    const codigo = readFileSync('src/pages/contigo/PrepararConsulta.jsx', 'utf8');
    expect(codigo).not.toMatch(/\bfetch\(|axios|apiUrl|\/api\//);
    expect(codigo).toMatch(/robots: 'noindex,nofollow'/);
    expect(codigo).toMatch(/se queda en este dispositivo/i);
  });

  it('una ruta que no existe no rompe la página', () => {
    abrir('inventada');
    expect(screen.getByText(/todavía no tiene su aula/i)).toBeTruthy();
  });
});
