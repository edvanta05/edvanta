/** El cierre de la clase: el minicaso, responder en los comentarios y conversar con los compañeros. */
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ForoDeClase, { PreguntaSinCuenta } from '../components/clase/ForoDeClase';
import { comentarEnClase, leerBorrador, participacionDeClase } from '../lib/opiniones';

vi.mock('../lib/opiniones', async (original) => ({
  ...(await original()),
  participacionDeClase: vi.fn(),
  comentarEnClase: vi.fn(),
}));

const cierre = {
  tipo: 'responde', saludo: 'Antes de finalizar, me gustaría preguntarte', situacion: 'Don Eliécer trae una caja vieja.',
  pregunta: '¿Qué le dirías?', invitacion: 'Déjalo en los comentarios y responde a un compañero.', privacidad: 'No escribas nombres de pacientes.',
  tutora: { nombre: 'Chloe', rol: 'Tutora virtual', foto: '/img/avatares/chloe.webp' },
};
const comentario = (id, mio, extra = {}) => ({ id, cuerpo: `texto ${id}`, retirado: false, padreId: null, autor: { nombre: 'Ana', iniciales: 'A' }, fecha: '2026-12-30T10:00:00Z', editado: false, mio, puedoModerar: false, respuestas: [], ...extra });
const hilo = (...comentarios) => ({ total: comentarios.length, hayMas: false, comentarios });
const pintar = (props = {}) => render(<MemoryRouter><ForoDeClase cursoId={1} claseId={2} cierre={cierre} {...props} /></MemoryRouter>);

beforeEach(() => { localStorage.clear(); });
afterEach(() => { cleanup(); vi.clearAllMocks(); });

describe('cierre de la clase', () => {
  it('muestra el minicaso, quién lo propone y la invitación a comentar', async () => {
    participacionDeClase.mockResolvedValue({ ok: true, datos: { comentarios: hilo() } });
    pintar();
    expect(screen.getByRole('heading', { name: cierre.saludo })).toBeTruthy();
    for (const t of [cierre.situacion, cierre.pregunta, cierre.invitacion, 'Tutora virtual']) expect(screen.getByText(t)).toBeTruthy();
    expect(await screen.findByText(/Tu respuesta puede abrir la conversación/)).toBeTruthy();
  });

  it('al responder, agradece e invita a contestarle a un compañero', async () => {
    participacionDeClase.mockResolvedValue({ ok: true, datos: { comentarios: hilo(comentario(1, false)) } });
    comentarEnClase.mockResolvedValue({ ok: true, datos: hilo(comentario(2, true), comentario(1, false)) });
    pintar();
    await screen.findByText('texto 1');
    expect(screen.queryByRole('status')).toBeNull();
    const campo = screen.getByPlaceholderText('Yo creo que…');
    fireEvent.change(campo, { target: { value: 'Le diría que no se asuste.' } });
    fireEvent.click(screen.getByRole('button', { name: /Publicar mi respuesta/ }));
    await waitFor(() => expect(screen.getByText(/respóndele al menos a uno/)).toBeTruthy());
    expect(comentarEnClase.mock.calls[0][2].cuerpo).toBe('Le diría que no se asuste.');
  });

  it('sin minicaso queda la pregunta de siempre', async () => {
    participacionDeClase.mockResolvedValue({ ok: true, datos: { comentarios: hilo() } });
    pintar({ cierre: null });
    expect(await screen.findByText('¿Qué te quedó por resolver?')).toBeTruthy();
  });

  it('quien no tiene cuenta responde y su texto queda guardado para publicarlo al entrar', () => {
    const onPublicar = vi.fn();
    render(<PreguntaSinCuenta cursoId={1} claseId={2} cierre={cierre} onPublicar={onPublicar} />);
    fireEvent.change(screen.getByLabelText('Tu respuesta al minicaso'), { target: { value: 'Mi idea' } });
    fireEvent.click(screen.getByRole('button', { name: /Publicar mi respuesta/ }));
    expect(onPublicar).toHaveBeenCalled();
    expect(leerBorrador('clase-1-2')).toBe('Mi idea');
  });
});
