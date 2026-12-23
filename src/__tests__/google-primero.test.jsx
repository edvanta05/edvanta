/**
 * «Continuar con Google» es la opción predeterminada y directa para entrar
 * (pedidos de Karla, 22-dic-2026): es lo único que se ve al abrir, no pide
 * marcar nada antes y el formulario del correo sale solo si se pide.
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
  it('muestra Google solo, con el foco ahí, y entra con un solo toque', () => {
    render(<MemoryRouter><VentanaCuenta destino="/aula/curso/x" onCerrar={() => {}} /></MemoryRouter>);
    const boton = screen.getByRole('button', { name: 'Inscribirme con Google' });
    expect(boton.className).toContain('bt p');
    expect(document.activeElement).toBe(boton);
    expect(screen.queryByLabelText('Correo')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Prefiero usar mi correo' }));
    expect(document.activeElement).toBe(screen.getByLabelText('Nombre'));
    expect(boton.compareDocumentPosition(screen.getByLabelText('Correo')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getByRole('button', { name: /Crear cuenta con mi correo/ }).className).toContain('bt s');
    fireEvent.click(boton);
    expect(google).toHaveBeenCalledWith({ redirectPath: '/app', next: '/aula/curso/x' });
    expect(screen.queryByRole('alert')).toBeNull();
  });
});
