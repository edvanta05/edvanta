/**
 * El formulario para calificar un curso está a la vista, sin abrir nada
 * (pedido de Karla, 22-dic-2026), también para quien no ha entrado.
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';

const api = vi.hoisted(() => ({ guardar: vi.fn(), lista: vi.fn() }));
vi.mock('../lib/opiniones', async (original) => ({ ...(await original()), guardarMiOpinion: api.guardar, listaDeOpiniones: api.lista }));
const { default: OpinionesDelCurso } = await import('../components/curso/ficha/OpinionesDelCurso');

const datos = (extra = {}) => ({ resumen: { total: 0 }, opiniones: [], hayMas: false, miOpinion: null, exigeMatricula: true, puedo: { opinar: true }, ...extra });
function Cuenta() { const l = useLocation(); return <p>cuenta {l.search}</p>; }
const pintar = (d) => render(
  <MemoryRouter initialEntries={['/curso-x']}>
    <Routes>
      <Route path="/curso-x" element={<OpinionesDelCurso refCurso="curso-x" urlVolver="/curso-x" datos={d} />} />
      <Route path="/cuenta" element={<Cuenta />} />
    </Routes>
  </MemoryRouter>,
);

describe('Calificar un curso', () => {
  beforeEach(() => { localStorage.clear(); api.guardar.mockReset(); api.lista.mockReset().mockResolvedValue({ ok: true, datos: { opiniones: [], hayMas: false } }); });
  afterEach(cleanup);

  it('muestra el formulario sin pulsar nada, sin robar el foco y sin botón de cancelar', () => {
    pintar(datos());
    expect(screen.getByText('¿Cómo te fue con el curso?')).toBeTruthy();
    expect(screen.getAllByRole('radio')).toHaveLength(5);
    expect(screen.getByLabelText('Tu opinión')).toBeTruthy();
    expect(screen.queryByText('Cancelar')).toBeNull();
    expect(document.activeElement).toBe(document.body);
  });

  it('sin cuenta también se escribe: al enviar guarda el borrador, lleva a entrar y al volver sigue ahí', () => {
    const sinCuenta = datos({ puedo: { opinar: false } });
    pintar(sinCuenta);
    fireEvent.click(screen.getByLabelText('4 estrellas'));
    fireEvent.change(screen.getByLabelText('Tu opinión'), { target: { value: 'Me sirvió para el turno' } });
    fireEvent.click(screen.getByText('Enviar opinión'));
    expect(screen.getByText(/^cuenta/).textContent).toContain(encodeURIComponent('/curso-x#opiniones'));
    expect(api.guardar).not.toHaveBeenCalled();
    cleanup();
    pintar(datos());
    expect(screen.getByLabelText('Tu opinión').value).toBe('Me sirvió para el turno');
    expect(screen.getByLabelText('4 estrellas').getAttribute('aria-checked')).toBe('true');
  });

  it('con cuenta envía, agradece y borra el borrador', async () => {
    localStorage.setItem('edvanta-borrador-opinion-curso-x', JSON.stringify({ nota: 5, texto: 'Muy claro' }));
    api.guardar.mockResolvedValue({ ok: true, datos: { resumen: { total: 1, promedio: 5, distribucion: { 5: 1 } }, miOpinion: { puntuacion: 5, texto: 'Muy claro' } } });
    pintar(datos());
    fireEvent.click(screen.getByText('Enviar opinión'));
    await waitFor(() => expect(screen.getByText('Gracias. Tu opinión quedó publicada.')).toBeTruthy());
    expect(api.guardar).toHaveBeenCalledWith('curso-x', { puntuacion: 5, texto: 'Muy claro', declaro: false });
    expect(localStorage.getItem('edvanta-borrador-opinion-curso-x')).toBeNull();
    expect(screen.getByText('Cambiar mi opinión')).toBeTruthy();
  });

  it('a quien ya opinó le muestra cambiar o quitar, no un formulario vacío', () => {
    pintar(datos({ miOpinion: { puntuacion: 3, texto: 'Bien' } }));
    expect(screen.queryByText('¿Cómo te fue con el curso?')).toBeNull();
    fireEvent.click(screen.getByText('Cambiar mi opinión'));
    expect(screen.getByLabelText('Tu opinión').value).toBe('Bien');
    expect(screen.getByText('Cancelar')).toBeTruthy();
  });
});
