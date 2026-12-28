/**
 * Colegas y Mensajes (diseño «Red de Químicos Farmacéuticos», páginas 9
 * y 11): el directorio filtra por área y busca, el botón Seguir cambia,
 * cada tarjeta abre la conversación; Mensajes muestra la bandeja, abre
 * el hilo, envía con Enter y explica por qué no se puede escribir.
 */
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../aula/api', () => ({ get: vi.fn(), post: vi.fn(), put: vi.fn(), del: vi.fn(), fileUrl: (id) => `/f/${id}` }));

/* eslint-disable import/first */
import { get, post, put } from '../aula/api';
import Colegas from '../aula/pages/Colegas';
import Mensajes, { cuando } from '../aula/pages/Mensajes';
import { PerfilDeColega } from '../aula/pages/Perfil';
import { ToastProvider } from '../aula/ui/Toast';
/* eslint-enable import/first */

function Donde() {
  const { pathname, search } = useLocation();
  return <p data-testid="donde">{`${pathname}${search}`}</p>;
}

const montar = (ruta, elemento, patron) => render(
  <ToastProvider>
    <MemoryRouter initialEntries={[ruta]}>
      <Routes><Route path={patron} element={<>{elemento}<Donde /></>} /></Routes>
    </MemoryRouter>
  </ToastProvider>,
);

const AREAS = [
  { clave: 'farmacia-clinica', nombre: 'Farmacia clínica', total: 1 },
  { clave: 'calidad', nombre: 'Calidad', total: 1 },
];
const persona = (id, nombre, extra = {}) => ({
  id, nombre, iniciales: nombre.split(' ').map((x) => x[0]).join(''), foto: null, portadaId: null, portadaLista: 'moleculas',
  titular: 'Química farmacéutica', ciudad: 'Medellín', disponible: false, loSigo: false, ...extra,
});

afterEach(() => { cleanup(); vi.useRealTimers(); });
beforeEach(() => { vi.mocked(get).mockReset(); vi.mocked(post).mockReset(); vi.mocked(put).mockReset(); });

describe('Colegas', () => {
  beforeEach(() => {
    vi.mocked(get).mockImplementation(async (ruta) => {
      const q = new URLSearchParams(ruta.split('?')[1]);
      const items = q.get('area') === 'calidad'
        ? [persona(11, 'Andrés L.', { titular: 'Químico farmacéutico, aseguramiento de la calidad', ciudad: 'Bogotá' })]
        : [persona(10, 'Mariana T.'), persona(11, 'Andrés L.', { loSigo: true })];
      return { ver: q.get('ver') || 'descubrir', total: items.length, pagina: 1, paginas: 1, siguiendo: 1, yoVisible: true, areas: AREAS, items };
    });
  });

  it('muestra las tarjetas con portada, ciudad, Seguir y el botón de mensaje', async () => {
    montar('/aula/colegas', <Colegas />, '/aula/colegas');
    expect((await screen.findByRole('link', { name: 'Mariana T.' })).getAttribute('href')).toBe('/aula/perfil/10?origen=colegas');
    expect(screen.getByRole('link', { name: 'Escribirle a Mariana T.' }).getAttribute('href')).toBe('/aula/mensajes/10');
    expect(screen.getByRole('button', { name: 'Seguir a Mariana T.' }).getAttribute('aria-pressed')).toBe('false');
    expect(screen.getByRole('button', { name: 'Dejar de seguir a Andrés L.' }).getAttribute('aria-pressed')).toBe('true');
    expect(document.querySelector('.cg-port img').getAttribute('src')).toContain('/img/red/portadas/moleculas');
    expect(screen.getByRole('button', { name: /Siguiendo/ }).textContent).toBe('Siguiendo1');
  });

  it('seguir cambia el botón sin recargar', async () => {
    vi.mocked(put).mockResolvedValue({ loSigo: true });
    montar('/aula/colegas', <Colegas />, '/aula/colegas');
    fireEvent.click(await screen.findByRole('button', { name: 'Seguir a Mariana T.' }));
    expect((await screen.findByRole('button', { name: 'Dejar de seguir a Mariana T.' })).getAttribute('aria-pressed')).toBe('true');
    expect(put).toHaveBeenCalledWith('/red/seguir/10', { activo: true });
  });

  it('el área y la búsqueda viven en la dirección y llegan a la API', async () => {
    montar('/aula/colegas', <Colegas />, '/aula/colegas');
    fireEvent.click(await screen.findByRole('button', { name: /^Calidad/ }));
    await waitFor(() => expect(screen.getByTestId('donde').textContent).toBe('/aula/colegas?area=calidad'));
    await waitFor(() => expect(screen.queryByRole('link', { name: 'Mariana T.' })).toBeNull());
    expect(get).toHaveBeenLastCalledWith('/red/colegas?ver=descubrir&area=calidad', expect.anything());

    fireEvent.change(screen.getByPlaceholderText('Nombre, área o ciudad'), { target: { value: 'bogotá' } });
    await waitFor(() => expect(screen.getByTestId('donde').textContent).toBe('/aula/colegas?area=calidad&q=bogot%C3%A1'), { timeout: 2000 });
    fireEvent.click(screen.getByRole('button', { name: 'Todas las áreas' }));
    await waitFor(() => expect(screen.getByTestId('donde').textContent).toBe('/aula/colegas?q=bogot%C3%A1'));
  });

  it('sin nadie más todavía, invita a completar el perfil', async () => {
    vi.mocked(get).mockResolvedValue({ ver: 'descubrir', total: 0, pagina: 1, paginas: 1, siguiendo: 0, areas: AREAS, items: [] });
    montar('/aula/colegas', <Colegas />, '/aula/colegas');
    expect(await screen.findByText('Todavía no hay más colegas')).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Completar mi perfil' }).getAttribute('href')).toBe('/aula/perfil');
    expect(screen.queryByText(/perfil está oculto/)).toBeNull();
  });
});

describe('El perfil de un colega', () => {
  const RED = { seguidores: 0, siguiendo: 0, publicaciones: 0, loSigo: false, meSigue: false };
  const responder = (perfil) => vi.mocked(get).mockImplementation(async (ruta) => (ruta.startsWith('/perfil/31') ? perfil : { items: [] }));

  it('se ve completo, con su trayectoria, Seguir y Mensaje', async () => {
    responder({
      ...persona(31, 'Laura Pérez'), fotoId: null, sobreMi: 'Trabajo en farmacia hospitalaria.', idiomas: [], educacion: [], aptitudes: [], certificados: [], constancias: [], red: RED,
      experiencia: [{ id: 1, cargo: 'Jefa de servicio farmacéutico', organizacion: 'Clínica del Norte', tipo: 'tiempo-completo', desde: '2022-06', hasta: null, actual: true }],
    });
    montar('/aula/perfil/31', <PerfilDeColega />, '/aula/perfil/:id');
    expect(await screen.findByText('Jefa de servicio farmacéutico')).toBeTruthy();
    expect(screen.getByText('Experiencia')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Seguir/ })).toBeTruthy();
    expect(screen.getByRole('link', { name: /Mensaje/ }).getAttribute('href')).toBe('/aula/mensajes/31');
    expect(screen.queryByText(/todavía no muestra su trayectoria/)).toBeNull();
  });

  it('si todavía no llenó su perfil, no muestra secciones vacías', async () => {
    responder({
      ...persona(31, 'Laura Pérez'), fotoId: null, sobreMi: '', idiomas: [], experiencia: [], educacion: [],
      aptitudes: [], certificados: [], constancias: [], red: RED,
    });
    montar('/aula/perfil/31', <PerfilDeColega />, '/aula/perfil/:id');
    expect(await screen.findByRole('button', { name: /Seguir/ })).toBeTruthy();
    expect(screen.queryByText('Experiencia')).toBeNull();
    expect(screen.queryByText('Aptitudes')).toBeNull();
  });
});

describe('Mensajes', () => {
  const BANDEJA = {
    items: [
      { id: 1, persona: persona(10, 'Mariana T.'), ultimo: { texto: 'Hola, ¿en qué estás trabajando?', mio: false, retirado: false, at: new Date().toISOString() }, sinLeer: 1, bloqueada: false },
      { id: 2, persona: persona(11, 'Valentina R.'), ultimo: { texto: 'Cuenten conmigo.', mio: true, retirado: false, at: new Date().toISOString() }, sinLeer: 0, bloqueada: false },
    ],
    sinLeer: 1,
    sugeridos: [persona(13, 'Andrés L.')],
  };
  const HILO = {
    persona: persona(11, 'Valentina R.'), puedeEscribir: true, motivo: null, bloqueada: false, conversacion: 2, hayMas: false,
    items: [
      { id: 2, mio: false, texto: 'Abrí una sala para el curso de requerimientos.', retirado: false, at: new Date().toISOString() },
      { id: 3, mio: true, texto: 'Cuenten conmigo.', retirado: false, at: new Date().toISOString() },
    ],
  };

  it('la bandeja marca lo sin leer y propone a quién escribirle', async () => {
    vi.mocked(get).mockResolvedValue(BANDEJA);
    montar('/aula/mensajes', <Mensajes />, '/aula/mensajes/:id?');
    const mariana = await screen.findByRole('link', { name: /Mariana T\..*1 sin leer/ });
    expect(mariana.classList.contains('nuevo')).toBe(true);
    expect(mariana.getAttribute('href')).toBe('/aula/mensajes/10');
    expect(screen.getByText('Tú: Cuenten conmigo.')).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Escribirle a Andrés L.' }).getAttribute('href')).toBe('/aula/mensajes/13');
    expect(screen.getByText('Elige una conversación')).toBeTruthy();
  });

  it('abre el hilo, envía con Enter y avisa a la barra', async () => {
    const avisos = vi.fn();
    window.addEventListener('aula:mensajes', avisos);
    vi.mocked(get).mockImplementation(async (ruta) => (ruta.startsWith('/mensajes/con/') ? { ...HILO, items: ruta.includes('despues') ? [] : HILO.items } : BANDEJA));
    vi.mocked(post).mockResolvedValue({ conversacion: 2, mensaje: { id: 9, mio: true, texto: '¿A qué hora empiezan?', retirado: false, at: new Date().toISOString() } });
    montar('/aula/mensajes/11', <Mensajes />, '/aula/mensajes/:id?');

    const hilo = await screen.findByRole('region', { name: 'Conversación con Valentina R.' });
    expect(within(hilo).getByText('Abrí una sala para el curso de requerimientos.')).toBeTruthy();
    expect(screen.getByRole('link', { name: /Valentina R\./, current: 'page' })).toBeTruthy();
    await waitFor(() => expect(avisos).toHaveBeenCalled());

    const campo = screen.getByLabelText('Escribe un mensaje para Valentina R.');
    fireEvent.change(campo, { target: { value: '  ¿A qué hora empiezan?  ' } });
    fireEvent.keyDown(campo, { key: 'Enter' });
    expect(await within(hilo).findByText('¿A qué hora empiezan?')).toBeTruthy();
    expect(post).toHaveBeenCalledWith('/mensajes/con/11', { texto: '¿A qué hora empiezan?' });
    expect(campo.value).toBe('');
    window.removeEventListener('aula:mensajes', avisos);
  });

  it('cuando no se puede escribir, lo explica en lugar del campo', async () => {
    vi.mocked(get).mockImplementation(async (ruta) => (ruta.startsWith('/mensajes/con/')
      ? { ...HILO, puedeEscribir: false, motivo: 'Espera su respuesta para seguir escribiendo.' }
      : BANDEJA));
    montar('/aula/mensajes/11', <Mensajes />, '/aula/mensajes/:id?');
    expect(await screen.findByText('Espera su respuesta para seguir escribiendo.')).toBeTruthy();
    expect(screen.queryByPlaceholderText('Escribe un mensaje')).toBeNull();
  });

  it('una conversación nueva invita a presentarse', async () => {
    vi.mocked(get).mockImplementation(async (ruta) => (ruta.startsWith('/mensajes/con/')
      ? { ...HILO, persona: persona(13, 'Andrés L.'), conversacion: null, items: [] }
      : BANDEJA));
    montar('/aula/mensajes/13', <Mensajes />, '/aula/mensajes/:id?');
    expect(await screen.findByText('Escríbele a Andrés L.')).toBeTruthy();
    expect(screen.getByText(/Hasta que te responda puedes dejarle tres mensajes/)).toBeTruthy();
  });

  it('las horas de la bandeja se leen como en el diseño', () => {
    const ahora = new Date('2026-12-27T20:00:00Z'); // domingo, 3 p. m. en Bogotá
    expect(cuando('2026-12-27T14:12:00Z', ahora)).toMatch(/^9:12/);
    expect(cuando('2026-12-26T21:00:00Z', ahora)).toBe('Ayer');
    expect(cuando('2026-12-21T23:00:00Z', ahora)).toBe('Lunes');
    expect(cuando('2026-12-01T15:00:00Z', ahora)).toMatch(/^1 (de )?dic$/);
  });
});

// Evita avisos de act por los intervalos de la bandeja al desmontar.
afterEach(async () => { await act(async () => {}); });
