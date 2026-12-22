/**
 * «Estudiar con certificado» lleva al carrito (pedido de Karla, 22-dic):
 * antes abría una ventana y saltaba a Mercado Pago.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { CartProvider } from '../context/CartContext';

vi.mock('../components/edvanta/SiteHeader', () => ({ default: () => null }));
vi.mock('../components/edvanta/SiteFooter', () => ({ default: () => null }));

const { default: InscripcionCurso } = await import('../pages/InscripcionCurso.jsx');
const { default: Carrito } = await import('../pages/Carrito.jsx');
const { default: BarraCertificado } = await import('../aula/components/BarraCertificado.jsx');

const FICHA = {
  id: 'edvanta-7', titulo: 'Diabetes', url: '/curso-de-diabetes', portada: null,
  capacidades: { inscribirse: true }, certificado: { precio: 60000 },
};
const PAGO = { requerido: true, estado: 'sin_pagar', precio: 60000 };
let respuestas;
const pedidos = [];

beforeEach(() => {
  pedidos.length = 0;
  window.scrollTo = () => {};
  respuestas = { '/api/ficha/': { ok: true, data: FICHA }, 'precio-certificado': { precio: 60000, pais: 'CO' }, '/me/courses': 401 };
  vi.stubGlobal('fetch', vi.fn(async (url, init) => {
    pedidos.push(`${init?.method || 'GET'} ${url}`);
    const clave = Object.keys(respuestas).filter((k) => String(url).includes(k)).sort((a, b) => b.length - a.length)[0];
    const r = respuestas[clave];
    const status = r === 401 ? 401 : (clave ? 200 : 404);
    return new Response(JSON.stringify(status < 400 ? r : {}), { status, headers: { 'content-type': 'application/json' } });
  }));
});
afterEach(() => { cleanup(); localStorage.clear(); vi.unstubAllGlobals(); });

const Donde = () => { const l = useLocation(); return <output>{l.pathname + l.search}</output>; };
const abrir = (ruta, aula = null) => render(
  <MemoryRouter initialEntries={[ruta]}><CartProvider>
    <Donde />
    <Routes>
      <Route path="/clase" element={aula} />
      <Route path="/carrito" element={<Carrito />} />
      <Route path="/carrito/pago" element={<Carrito paso="pago" />} />
      <Route path="/:slugPublico/inscripcion" element={<InscripcionCurso />} />
      <Route path="*" element={null} />
    </Routes>
  </CartProvider></MemoryRouter>,
);
const donde = () => document.querySelector('output').textContent;
const enCarrito = () => JSON.parse(localStorage.getItem('bpkh_cart_v1') || '[]').map((i) => i.id);

describe('«Estudiar con certificado»', () => {
  it('un visitante llega al carrito con el curso, sin crear cuenta antes', async () => {
    abrir('/curso-de-diabetes/inscripcion?camino=certificado');
    expect(await screen.findByRole('heading', { name: 'Tu carrito' })).toBeTruthy();
    expect(donde()).toBe('/carrito');
    expect(enCarrito()).toEqual(['certificado-7']);
    expect(screen.getByRole('link', { name: 'Continuar al pago' }).getAttribute('href')).toBe('/carrito/pago');
    expect(document.querySelector('[role="dialog"]')).toBeNull();
    expect(pedidos.some((p) => p.startsWith('POST') && /checkout|orden|enroll/.test(p))).toBe(false);
  });

  it('quien ya lo pagó va a su certificado y no lo compra dos veces', async () => {
    respuestas['/me/courses'] = [{ courseId: 7 }];
    respuestas['/me/courses/7/certificate'] = { pago: { requerido: true, estado: 'pagado' } };
    abrir('/curso-de-diabetes/inscripcion?camino=certificado');
    await waitFor(() => expect(donde()).toBe('/aula/curso-de-diabetes/certificado'));
    expect(enCarrito()).toEqual([]);
  });

  it('desde una clase del aula también abre el carrito', async () => {
    respuestas['/me/courses/7/certificate'] = { pago: PAGO, borrador: { curso: 'Diabetes' } };
    abrir('/clase', <BarraCertificado courseId={7} cursoSlug="curso-de-diabetes" />);
    fireEvent.click(await screen.findByRole('button', { name: 'Estudiar con certificado' }));
    expect(await screen.findByRole('heading', { name: 'Tu carrito' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Curso de Diabetes' }).getAttribute('href')).toBe('/curso-de-diabetes');
  });

  it('al volver de confirmar el correo en otro navegador, el pedido se recupera una sola vez', async () => {
    respuestas['/me/courses'] = [];
    respuestas['/auth/me'] = { user: { email: 'ana@prueba.co' } };
    abrir('/carrito/pago?curso=7');
    expect(await screen.findByRole('heading', { name: 'Finaliza tu compra' })).toBeTruthy();
    expect(donde()).toBe('/carrito/pago');
    expect(enCarrito()).toEqual(['certificado-7']);
  });

  it('ninguna página abre ya la ventana de pago anterior', () => {
    const raiz = join(__dirname, '..');
    const archivos = readdirSync(raiz, { recursive: true }).map(String)
      .filter((f) => /\.jsx?$/.test(f) && !f.includes('__tests__') && !/CartDrawer|aceptacionCompra/.test(f));
    const culpables = archivos.filter((f) => /pedirAceptacion|pagarCertificado/.test(readFileSync(join(raiz, f), 'utf8')));
    expect(culpables).toEqual([]);
  });
});
