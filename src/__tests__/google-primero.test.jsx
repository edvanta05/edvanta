/**
 * «Continuar con Google» es la opción predeterminada y directa para entrar
 * (pedido de Karla, 22-dic-2026): va primero, es el botón principal y no
 * pide marcar nada antes.
 */
import { describe, it, expect, vi, afterEach } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

const google = vi.hoisted(() => vi.fn(() => Promise.resolve({ ok: true })));
vi.mock('../context/AuthContext', () => ({
  useAuth: () => ({ user: null, supabaseConfigured: true, loginWithGoogle: google, register: vi.fn(), login: vi.fn(), resendConfirmationEmail: vi.fn(), setAuthError: vi.fn() }),
}));
const { default: VentanaCuenta } = await import('../components/curso/ficha/VentanaCuenta');

describe('La ventana «Crea tu cuenta gratis»', () => {
  afterEach(cleanup);
  it('pone Google antes que el correo, con el foco ahí, y entra con un solo toque', () => {
    render(<MemoryRouter><VentanaCuenta destino="/aula/curso/x" onCerrar={() => {}} /></MemoryRouter>);
    const boton = screen.getByRole('button', { name: 'Continuar con Google' });
    expect(boton.className).toContain('bt p');
    expect(document.activeElement).toBe(boton);
    expect(boton.compareDocumentPosition(screen.getByLabelText('Correo')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getByRole('button', { name: /Crear cuenta con mi correo/ }).className).toContain('bt s');
    fireEvent.click(boton);
    expect(google).toHaveBeenCalledWith({ redirectPath: '/app', next: '/aula/curso/x' });
    expect(screen.queryByRole('alert')).toBeNull();
  });
});
