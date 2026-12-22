/** /carrito, /carrito/pago y /carrito/resultado (src/pages/Carrito.jsx). */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import Carrito from '../pages/Carrito';
import { CartProvider } from '../context/CartContext';
import { leerRetorno } from '../lib/compra';

const CURSO = { id: 'certificado-7', name: 'Curso completo con certificado · Diabetes', price: 60000, category: 'certificado', qty: 1 };
const KIT = { id: 'atencion-farmaceutica', name: 'Kit de Atención Farmacéutica Pro', price: 44900, category: 'Atención', qty: 3 };
let respuestas;
const pedidos = [];

beforeEach(() => {
  pedidos.length = 0;
  respuestas = { '/me/courses': [], '/auth/me': { user: { email: 'ana@prueba.co' } }, 'precio-certificado': { precio: 55000, pais: 'CO' } };
  window.scrollTo = () => {};
  vi.stubGlobal('fetch', vi.fn(async (url, init) => {
    pedidos.push([String(url), init?.body ? JSON.parse(init.body) : null]);
    const clave = Object.keys(respuestas).find((k) => String(url).includes(k));
    const r = clave ? respuestas[clave] : { error: { code: 'x', message: 'No disponible' } };
    const status = r === 401 ? 401 : (clave ? 200 : 404);
    return { ok: status < 400, status, json: async () => (r === 401 ? {} : r) };
  }));
});
afterEach(() => { cleanup(); localStorage.clear(); sessionStorage.clear(); vi.unstubAllGlobals(); });

const abrir = (ruta, items = []) => {
  localStorage.setItem('bpkh_cart_v1', JSON.stringify(items));
  return render(
    <MemoryRouter initialEntries={[ruta]}><CartProvider><Routes>
      <Route path="/carrito" element={<Carrito />} />
      <Route path="/carrito/pago" element={<Carrito paso="pago" />} />
      <Route path="/carrito/resultado" element={<Carrito paso="resultado" />} />
    </Routes></CartProvider></MemoryRouter>,
  );
};

describe('la página del carrito', () => {
  it('vacía invita a explorar y no se indexa', () => {
    abrir('/carrito');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Tu carrito está vacío');
    expect(screen.getByRole('link', { name: 'Ver cursos' }).getAttribute('href')).toBe('/cursos');
    expect(document.querySelector('meta[name=robots]').content).toContain('noindex');
  });

  it('usa el precio del servidor y no cobra lo que se pide por WhatsApp', async () => {
    abrir('/carrito', [CURSO, KIT]);
    await waitFor(() => expect(document.querySelector('.q-to').textContent).toContain('$55.000'));
    expect(screen.getByText(/se pide por WhatsApp/)).toBeTruthy();
    expect(decodeURIComponent(screen.getByRole('link', { name: 'Pedir por WhatsApp' }).href)).toContain('Kit de Atención');
  });

  it('quitar un producto se puede deshacer', () => {
    abrir('/carrito', [CURSO]);
    fireEvent.click(screen.getByRole('button', { name: 'Quitar Diabetes' }));
    fireEvent.click(screen.getByRole('button', { name: 'Deshacer' }));
    expect(screen.getByRole('button', { name: 'Quitar Diabetes' })).toBeTruthy();
  });

  it('un curso pide cuenta y aceptación antes de pagar', async () => {
    respuestas['/me/courses'] = 401;
    abrir('/carrito/pago', [CURSO]);
    const entrar = await screen.findByRole('link', { name: 'Entrar o crear mi cuenta' });
    expect(entrar.getAttribute('href')).toBe('/cuenta?modo=registro&next=%2Fcarrito%2Fpago%3Fcurso%3D7');
    fireEvent.click(screen.getByRole('button', { name: /^Pagar/ }));
    expect(screen.getByText('Marca la casilla para continuar al pago.')).toBeTruthy();
    expect(pedidos.some(([u]) => u.includes('checkout'))).toBe(false);
  });

  it('manda solo ids, el medio y la aceptación; un error del servidor se muestra', async () => {
    abrir('/carrito/pago', [CURSO]);
    await screen.findByText('ana@prueba.co');
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(screen.getByRole('radio', { name: /Débito bancario/ }));
    fireEvent.click(screen.getByRole('button', { name: /^Pagar/ }));
    expect((await screen.findByRole('alert')).textContent).toBe('No disponible');
    const [, cuerpo] = pedidos.find(([u]) => u.includes('/me/checkout'));
    expect(cuerpo).toEqual({ items: [{ id: 'certificado-7', qty: 1 }], medio: 'pse', volverA: '/carrito/resultado', aceptaTerminos: true });
  });

  it('un pago rechazado vuelve al pago con el carrito intacto; el aprobado lo vacía', async () => {
    abrir('/carrito/resultado?pago=fallido&collection_status=rejected', [CURSO]);
    expect((await screen.findByRole('alert')).textContent).toMatch(/no se hizo ningún cobro/);
    expect(JSON.parse(localStorage.getItem('bpkh_cart_v1'))).toHaveLength(1);
    cleanup();
    abrir('/carrito/resultado?pago=exitoso&collection_status=approved&payment_id=9', [CURSO]);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('¡Pago aprobado!');
    await waitFor(() => expect(JSON.parse(localStorage.getItem('bpkh_cart_v1'))).toHaveLength(0));
  });

  it('lee el estado que agrega cada pasarela', () => {
    expect(leerRetorno('?pago=exitoso&collection_status=approved&payment_id=5')).toEqual({ estado: 'aprobado', numero: '5' });
    expect(leerRetorno('?pago=pendiente&collection_status=in_process').estado).toBe('pendiente');
    expect(leerRetorno('?pago=fallido&collection_status=null&payment_id=null')).toEqual({ estado: 'cancelado', numero: null });
    expect(leerRetorno('?paypal=retorno&token=ORD1')).toMatchObject({ estado: 'capturar', orden: 'ORD1' });
    expect(leerRetorno('').estado).toBeNull();
  });
});
