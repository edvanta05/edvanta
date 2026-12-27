/**
 * La red de los químicos farmacéuticos (diseño «Red de Químicos
 * Farmacéuticos», dic-2026):
 *
 *   · Las seis portadas existen en todos sus tamaños y son las mismas que
 *     acepta la API.
 *   · El perfil muestra la foto subida o la portada lista elegida.
 *   · /red funciona: la firma se escribe sola, la portada cambia y viaja a
 *     «Crear mi perfil», la ficha pasa de página y «Me sirve» suma.
 *   · El perfil propio no se cae por la lista de carreras (las opciones
 *     dibujaban la ruta como si fuera un ícono).
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { PORTADAS_LISTAS } from '../../api/lib/aula/portadas.js';
import {
  CLAVES_DE_PORTADA, PORTADAS_DE_LA_RED, esPortadaDeLaRed, imagenesDePortada,
} from '../data/edvanta/portadasDeLaRed';
import { FICHA_LOSARTAN, crearPerfil } from '../data/edvanta/redDeQuimicos';
import { fotoDePortada, tienePortada } from '../aula/perfil/portadaDelPerfil';
import { CARRERAS, Opciones, Pestanas } from '../aula/comunidad/piezas';
import RedDeQuimicos from '../pages/RedDeQuimicos';

vi.mock('../components/edvanta/SiteHeader', () => ({ default: () => null }));
vi.mock('../components/edvanta/SiteFooter', () => ({ default: () => null }));

afterEach(cleanup);

const publico = (ruta) => path.join(process.cwd(), 'public', ruta);

describe('portadas de la red', () => {
  it('son seis, con las mismas claves que acepta la API', () => {
    expect(PORTADAS_DE_LA_RED).toHaveLength(6);
    expect(CLAVES_DE_PORTADA).toEqual(PORTADAS_LISTAS);
  });

  it('cada portada tiene sus cinco imágenes en public/', () => {
    for (const clave of CLAVES_DE_PORTADA) {
      const img = imagenesDePortada(clave);
      for (const tam of ['ancha', 'media', 'mosaico', 'alta', 'cuadro']) {
        expect(existsSync(publico(img[tam])), img[tam]).toBe(true);
      }
    }
    expect(imagenesDePortada('playa')).toBeNull();
    expect(esPortadaDeLaRed('moleculas')).toBe(true);
  });

  it('el perfil usa la foto subida antes que la portada lista', () => {
    expect(fotoDePortada(null, 'botanica')).toBe('/img/red/portadas/botanica.webp');
    expect(fotoDePortada(null, 'botanica', 'media')).toBe('/img/red/portadas/botanica-800.webp');
    expect(fotoDePortada(42, 'botanica')).toMatch(/\/api\/aula\/files\/42/);
    expect(fotoDePortada(null, null)).toBeNull();
    expect(tienePortada({ portadaLista: 'planta' })).toBe(true);
    expect(tienePortada({ portadaId: null, portadaLista: null })).toBe(false);
  });

  it('«Crear mi perfil» lleva la portada elegida hasta el perfil del aula', () => {
    expect(crearPerfil('capsulas')).toBe('/cuenta?next=%2Faula%2Fperfil%3Fportada%3Dcapsulas');
    expect(crearPerfil()).toBe('/cuenta?next=%2Faula%2Fperfil');
  });

  it('las fotos de la ficha y de las personas del ejemplo existen', () => {
    expect(existsSync(publico(FICHA_LOSARTAN.portada.src))).toBe(true);
    for (const k of ['andres', 'sebastian', 'valentina', 'mariana', 'mariana-320']) {
      expect(existsSync(publico(`/img/red/personas/${k}.webp`)), k).toBe(true);
    }
  });
});

describe('/red · la página', () => {
  const pagina = () => render(<MemoryRouter><RedDeQuimicos /></MemoryRouter>);

  it('la firma se escribe mientras la persona llena su nombre y su área', () => {
    pagina();
    const firma = document.querySelector('.rd-quien');
    expect(firma.textContent).toContain('Tu nombre');
    fireEvent.change(screen.getByPlaceholderText('Escribe tu nombre'), { target: { value: 'Laura Gómez' } });
    fireEvent.change(screen.getByLabelText('Área'), { target: { value: 'farmacovigilancia' } });
    expect(firma.textContent).toContain('Laura Gómez');
    expect(firma.textContent).toContain('Química farmacéutica, farmacovigilancia');
    expect(within(firma).getByText('LG')).toBeTruthy();
  });

  it('elegir una portada cambia el banner y el enlace de «Crear mi perfil»', () => {
    pagina();
    fireEvent.click(screen.getByRole('radio', { name: 'Cápsulas' }));
    expect(document.querySelector('.rd-ban>img').getAttribute('src')).toBe('/img/red/portadas/capsulas.webp');
    const crear = screen.getAllByRole('link', { name: /Crear mi perfil/ });
    for (const a of crear) expect(a.getAttribute('href')).toBe('/cuenta?next=%2Faula%2Fperfil%3Fportada%3Dcapsulas');
  });

  it('la ficha de repaso pasa de página hasta la 6', () => {
    pagina();
    const ficha = screen.getByRole('figure', { name: 'Ficha de repaso: losartán' });
    expect(within(ficha).getByText('1 de 6')).toBeTruthy();
    const siguiente = within(ficha).getByRole('button', { name: 'Página siguiente' });
    for (let i = 0; i < 4; i++) fireEvent.click(siguiente);
    expect(within(ficha).getByText('Si también toma un antiinflamatorio')).toBeTruthy();
    fireEvent.click(siguiente);
    expect(within(ficha).getByText('6 de 6')).toBeTruthy();
    expect(siguiente.disabled).toBe(true);
  });

  it('«Me sirve» suma y responder agrega la respuesta solo en la página', () => {
    pagina();
    const pregunta = screen.getByRole('article', { name: 'Pregunta de Andrés L.' });
    fireEvent.click(within(pregunta).getAllByRole('button', { name: /Me sirve/ })[0]);
    expect(within(pregunta).getByText('A 10 colegas les sirve · 2 respuestas')).toBeTruthy();
    fireEvent.change(within(pregunta).getByPlaceholderText('Escribe tu respuesta'), { target: { value: 'Guardamos la foto del área.' } });
    fireEvent.click(within(pregunta).getByRole('button', { name: 'Enviar respuesta' }));
    expect(within(pregunta).getByText('Guardamos la foto del área.')).toBeTruthy();
    expect(within(pregunta).getByText('A 10 colegas les sirve · 3 respuestas')).toBeTruthy();
  });

  it('dice que la conversación es un ejemplo', () => {
    pagina();
    expect(screen.getByText(/Es un ejemplo: las personas son ilustrativas/)).toBeTruthy();
  });
});

describe('/red · ruta y SEO', () => {
  const app = readFileSync(path.join(process.cwd(), 'src/App.jsx'), 'utf8');
  const seo = readFileSync(path.join(process.cwd(), 'scripts/seo-rutas-fijas.mjs'), 'utf8');

  it('está en las rutas y en las páginas prerenderizadas', () => {
    expect(app).toMatch(/<Route path="\/red" element={<RedDeQuimicos \/>} \/>/);
    expect(seo).toMatch(/add\('\/red', 'La red de los químicos farmacéuticos \| Edvanta'/);
  });
});

describe('opciones del aula con la lista de carreras', () => {
  it('no se caen cuando el tercer elemento es una ruta y no un ícono', () => {
    render(<Opciones etiqueta="Carrera objetivo" items={CARRERAS} valor="calidad" alCambiar={() => {}} />);
    expect(screen.getByRole('button', { name: 'Calidad' }).getAttribute('aria-pressed')).toBe('true');
    cleanup();
    render(<Pestanas etiqueta="Carreras" items={CARRERAS} activa="calidad" alCambiar={() => {}} />);
    expect(screen.getByRole('tab', { name: 'Calidad' })).toBeTruthy();
  });
});
