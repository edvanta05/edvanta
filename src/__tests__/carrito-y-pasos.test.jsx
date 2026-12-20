/**
 * Carrito y flujo de compra (dic-2026): línea de pasos, medios de pago
 * reales (PayPal solo si la API lo informa), garantías ciertas y el
 * diálogo «Antes de ir al pago» en su paso 2.
 */
import { act } from 'react';
import { cleanup, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import PasosCompra, { PASO, pasosDeCompra } from '../components/compra/PasosCompra';
import MediosDePago, { mediosDePago, textoUsd } from '../components/compra/MediosDePago';
import CartDrawer, { garantiasDelCarrito } from '../components/CartDrawer';
import { CartProvider } from '../context/CartContext';
import { pedirAceptacion } from '../lib/aceptacionCompra';

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.unstubAllGlobals();
});

describe('línea de pasos', () => {
  it('con cursos: carrito, confirmar y aceptar, pagar y acceso al aula', () => {
    expect(pasosDeCompra({ conCursos: true, origen: 'carrito' })).toEqual(['Carrito', 'Confirmar y aceptar', 'Pagar', 'Acceso al aula']);
    expect(pasosDeCompra({ conCursos: true, origen: 'curso' })[0]).toBe('Curso');
  });

  it('sin cursos no hay aceptación ni aula', () => {
    expect(pasosDeCompra({ conCursos: false })).toEqual(['Carrito', 'Pagar', 'Recibir tu compra']);
  });

  it('marca el paso actual y los anteriores como hechos', () => {
    render(<PasosCompra pasos={pasosDeCompra()} actual={PASO.pagar} />);
    const pasos = screen.getAllByRole('listitem');
    expect(pasos).toHaveLength(4);
    expect(pasos[2].getAttribute('aria-current')).toBe('step');
    expect(pasos.filter((p) => p.getAttribute('aria-current')).length).toBe(1);
    expect(pasos[0].className).toContain('--hecho');
    expect(pasos[3].className).toContain('--pendiente');
    expect(screen.getByText('Paso 3 de 4: Pagar')).toBeTruthy();
  });
});

describe('medios de pago', () => {
  it('sin PayPal: solo Mercado Pago con tarjeta, PSE, Nequi y Efecty', () => {
    const grupos = mediosDePago();
    expect(grupos.map((g) => g.id)).toEqual(['mercadopago']);
    expect(grupos[0].medios.map((m) => m.nombre)).toEqual(['Tarjeta crédito o débito', 'PSE', 'Nequi', 'Efecty']);
    render(<MediosDePago />);
    expect(screen.queryByText(/PayPal/)).toBeNull();
    expect(screen.getByText('Nequi')).toBeTruthy();
  });

  it('con PayPal activo lo muestra con su monto en dólares', () => {
    expect(mediosDePago({ paypalUsd: 15 }).map((g) => g.id)).toEqual(['mercadopago', 'paypal']);
    render(<MediosDePago paypalUsd={15} />);
    expect(screen.getByText('Con PayPal')).toBeTruthy();
    expect(screen.getByText(/USD 15/)).toBeTruthy();
    expect(textoUsd(29.5)).toBe('USD 29,5');
  });
});

describe('garantías del carrito', () => {
  it('con cursos habla del aula y del certificado verificable', () => {
    const ids = garantiasDelCarrito({ conCursos: true, conPayPal: false }).map((g) => g.id);
    expect(ids).toEqual(['seguro', 'acceso', 'certificado']);
  });

  it('sin cursos no promete aula ni certificado; PayPal solo si está', () => {
    const lista = garantiasDelCarrito({ conCursos: false, conPayPal: false });
    expect(lista.map((g) => g.id)).toEqual(['seguro', 'entrega']);
    expect(lista[0].texto).not.toMatch(/PayPal/);
    expect(garantiasDelCarrito({ conCursos: true, conPayPal: true })[0].texto).toMatch(/PayPal/);
  });
});

describe('el carrito', () => {
  const abrir = (items) => {
    localStorage.setItem('bpkh_cart_v1', JSON.stringify(items));
    return render(<MemoryRouter><CartProvider><CartDrawer /></CartProvider></MemoryRouter>);
  };

  it('con un kit: resumen en COP, medios de Mercado Pago, asesoría y pasos sin aula', () => {
    abrir([{ id: 'atencion-farmaceutica', name: 'Kit de Atención Farmacéutica Pro', price: 44900, category: 'Atención Farmacéutica', image: null, qty: 2 }]);
    const carrito = document.querySelector('aside.carrito');
    const c = within(carrito);
    expect(c.getByText('Subtotal')).toBeTruthy();
    expect(c.getByText('Total')).toBeTruthy();
    expect(carrito.textContent).toContain('COP');
    expect(c.getByText('PSE')).toBeTruthy();
    expect(c.queryByText('Con PayPal')).toBeNull();
    expect(c.getByText('¿Prefieres pagar con asesoría?')).toBeTruthy();
    expect([...carrito.querySelectorAll('.pasos-compra li')].map((li) => li.textContent)).toEqual(['1Carrito', '2Pagar', '3Recibir tu compra']);
    expect(c.getByRole('button', { name: /Ir a pagar/, hidden: true })).toBeTruthy();
    expect(c.getByRole('button', { name: 'Uno más', hidden: true })).toBeTruthy();
  });

  it('vacío: invita al catálogo y no muestra pasos', () => {
    abrir([]);
    const carrito = document.querySelector('aside.carrito');
    expect(within(carrito).getByText('Explorar cursos').getAttribute('href')).toBe('/cursos');
    expect(carrito.querySelector('.pasos-compra')).toBeNull();
  });
});

describe('diálogo «Antes de ir al pago»', () => {
  it('va en el paso 2 y, sin PayPal, dice que se paga con Mercado Pago sin pedir elegir', async () => {
    let respuesta;
    await act(async () => { respuesta = pedirAceptacion({ origen: 'carrito' }); });
    const dialogo = document.querySelector('.compra-dialogo');
    const actual = dialogo.querySelector('[aria-current="step"]');
    expect(actual.textContent).toContain('Confirmar y aceptar');
    expect(dialogo.querySelector('.pasos-compra li').textContent).toContain('Carrito');
    expect(dialogo.textContent).toContain('Pagas con Mercado Pago');
    expect(dialogo.querySelector('input[type="radio"]')).toBeNull();
    expect(document.activeElement).toBe(dialogo);
    await act(async () => { window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); });
    await expect(respuesta).resolves.toBe(false);
  });

  it('el tabulador no sale del diálogo', async () => {
    let respuesta;
    await act(async () => { respuesta = pedirAceptacion({ paypal: { activo: true, usd: 15 } }); });
    const dialogo = document.querySelector('.compra-dialogo');
    const botones = [...dialogo.querySelectorAll('button')];
    const ultimo = botones[botones.length - 1];
    ultimo.focus();
    await act(async () => { window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', cancelable: true })); });
    expect(dialogo.contains(document.activeElement)).toBe(true);
    expect(document.activeElement).not.toBe(ultimo);
    const cerrar = dialogo.querySelector('.compra-cerrar');
    await act(async () => { cerrar.click(); });
    await expect(respuesta).resolves.toBe(false);
  });
});
