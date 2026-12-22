/**
 * Accesibilidad del carrito (PageSpeed, 21-dic-2026): cerrado no recibe el
 * foco; abierto es un diálogo que retiene el foco, se cierra con Escape y
 * devuelve el foco al botón que lo abrió.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import CartDrawer from '../components/CartDrawer';
import { CartProvider, useCart } from '../context/CartContext';

afterEach(cleanup);

function BotonAbrir() {
  const { openCart } = useCart();
  return <button type="button" onClick={openCart}>Abrir carrito</button>;
}

const montarCarrito = () => render(
  <MemoryRouter>
    <CartProvider>
      <BotonAbrir />
      <CartDrawer />
    </CartProvider>
  </MemoryRouter>,
);

describe('carrito como diálogo modal', () => {
  it('cerrado: inert, sin aria-hidden y en un elemento que admite role="dialog"', () => {
    montarCarrito();
    const dialogo = document.querySelector('[role="dialog"]');
    expect(dialogo.tagName).toBe('DIV');
    expect(dialogo.inert).toBe(true);
    expect(dialogo.hasAttribute('aria-hidden')).toBe(false);
    expect(dialogo.getAttribute('aria-labelledby')).toBe('carrito-titulo');
  });

  it('abierto: el foco entra, Tab no sale, Escape cierra y el foco vuelve al botón', async () => {
    montarCarrito();
    const abrir = screen.getByRole('button', { name: 'Abrir carrito' });
    abrir.focus();
    fireEvent.click(abrir);
    const dialogo = document.querySelector('[role="dialog"]');
    expect(dialogo.inert).toBe(false);
    const cerrar = await screen.findByRole('button', { name: 'Cerrar carrito' });
    await waitFor(() => expect(document.activeElement).toBe(cerrar));

    // Mayús+Tab desde el primero va al último control del panel, y Tab desde el último vuelve al primero.
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    const controles = [...dialogo.querySelectorAll('a[href], button:not([disabled])')];
    expect(document.activeElement).toBe(controles[controles.length - 1]);
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(document.activeElement).toBe(controles[0]);

    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => expect(dialogo.inert).toBe(true));
    expect(document.activeElement).toBe(abrir);
  });

  it('el panel cerrado queda oculto con visibility después de la animación', () => {
    const css = readFileSync(join(process.cwd(), 'src/styles/carrito.css'), 'utf8');
    expect(css).toMatch(/\.carrito \{[^}]*visibility: hidden;[^}]*transition: transform [^;]*, visibility 0s linear/);
    expect(css).toMatch(/\.carrito\.is-abierto \{[^}]*visibility: visible;/);
  });
});
