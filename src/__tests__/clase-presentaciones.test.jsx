import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ExperienciaDeClase from '../components/experiencia/ExperienciaDeClase';
import PresentacionAparte from '../pages/PresentacionAparte';
import { htmlDeExperiencia, leerExperiencia } from '../../api/lib/experiencia.js';
import metformina from '../../contenido/experiencias/farmacoterapia-diabetes-texto-1/metformina.mjs';

const { titulo: _t, ...exp } = metformina;
const imagen = exp.ilustraciones?.[0]?.src;
const presentacion = {
  tipo: 'clase',
  titulo: 'La metformina en cinco diapositivas',
  descripcion: 'Para repasar antes de la visita.',
  despuesDe: 1,
  diapositivas: [
    { titulo: 'Qué hace', puntos: ['Frena la producción de glucosa del hígado.'], fuentes: [1] },
    { titulo: 'El dato', dato: { valor: '30', texto: 'mL/min: por debajo no se usa.' }, tono: 'alerta' },
    { titulo: 'Con imagen', puntos: ['Una figura de la clase.'], ...(imagen ? { imagen } : {}), nota: 'Muéstrela al final.' },
  ],
};
const datos = leerExperiencia({ ...exp, presentaciones: [presentacion] });

afterEach(() => { cleanup(); localStorage.clear(); vi.restoreAllMocks(); });

describe('presentaciones dentro de la clase en texto', () => {
  it('el servidor las valida: tipo, número de diapositivas, imagen de la clase y fuentes', () => {
    const con = (p) => () => leerExperiencia({ ...exp, presentaciones: [{ ...presentacion, ...p }] });
    expect(con({ tipo: 'otra' })).toThrow(/tipo de presentación/);
    expect(con({ diapositivas: presentacion.diapositivas.slice(0, 2) })).toThrow(/al menos 3/);
    expect(con({ diapositivas: [...presentacion.diapositivas.slice(0, 2), { titulo: 'X', imagen: '/img/otra.webp' }] })).toThrow(/imágenes de la clase/);
    expect(con({ diapositivas: [...presentacion.diapositivas.slice(0, 2), { titulo: 'X', puntos: ['a'], fuentes: [99] }] })).toThrow(/números de referencia/);
    expect(con({ diapositivas: [...presentacion.diapositivas.slice(0, 2), { titulo: 'X' }] })).toThrow(/puntos, un dato o una imagen/);
    expect(con({ diapositivas: [...presentacion.diapositivas.slice(0, 2), { titulo: 'X', puntos: ['Cita en el texto [2]'] }] })).toThrow(/no puede ir una cita/);
  });

  it('sin JavaScript se lee como una lista de diapositivas con sus fuentes', () => {
    const html = htmlDeExperiencia(datos);
    expect(html).toContain('<section class="presentacion"><h2>Diapositivas de la clase: La metformina en cinco diapositivas</h2>');
    expect(html).toContain('<li><h3>Qué hace</h3>');
    expect(html).toContain('<p><small>Fuente: <a href="#ref-1">ref. 1</a></small></p>');
  });

  it('se pasa con los botones y con el teclado', () => {
    render(<ExperienciaDeClase data={datos} idBase="m" />, { wrapper: MemoryRouter });
    const deck = screen.getByRole('region', { name: /La metformina en cinco diapositivas/ });
    expect(within(deck).getByText('1 / 3')).toBeTruthy();
    fireEvent.click(within(deck).getByRole('button', { name: 'Diapositiva siguiente' }));
    expect(within(deck).getByText('2 / 3')).toBeTruthy();
    fireEvent.keyDown(within(deck).getByRole('group', { name: /Diapositivas/ }), { key: 'End' });
    expect(within(deck).getByText('3 / 3')).toBeTruthy();
    expect(within(deck).getByRole('button', { name: 'Diapositiva siguiente' }).disabled).toBe(true);
    fireEvent.click(within(deck).getByRole('button', { name: 'Ir a la diapositiva 1' }));
    expect(within(deck).getByText('1 / 3')).toBeTruthy();
    expect(within(deck).getByRole('link', { name: 'Referencia 1' }).getAttribute('href')).toBe('#m-ref-1');
  });

  it('al cambiar de ancho (pantalla completa, giro del teléfono) sigue en la misma diapositiva', () => {
    render(<ExperienciaDeClase data={datos} idBase="m" />, { wrapper: MemoryRouter });
    const deck = screen.getByRole('region', { name: /La metformina en cinco diapositivas/ });
    const pista = within(deck).getByRole('group', { name: /Diapositivas/ });
    let ancho = 300;
    Object.defineProperty(pista, 'clientWidth', { configurable: true, get: () => ancho });
    pista.scrollTo = ({ left }) => { pista.scrollLeft = left; };
    fireEvent.scroll(pista);
    fireEvent.keyDown(pista, { key: 'End' });
    fireEvent.scroll(pista);
    expect(within(deck).getByText('3 / 3')).toBeTruthy();
    expect(pista.scrollLeft).toBe(600);
    // Con el ancho nuevo, 600 px caerían en la diapositiva 2: no es la persona.
    ancho = 500;
    fireEvent.scroll(pista);
    expect(within(deck).getByText('3 / 3')).toBeTruthy();
    expect(pista.scrollLeft).toBe(1000);
    // Un desplazamiento real, con el mismo ancho, sí cambia de diapositiva.
    pista.scrollLeft = 500;
    fireEvent.scroll(pista);
    expect(within(deck).getByText('2 / 3')).toBeTruthy();
  });

  it('sin pantalla completa del navegador, cubre la ventana y Escape la cierra', () => {
    render(<ExperienciaDeClase data={datos} idBase="m" />, { wrapper: MemoryRouter });
    const deck = screen.getByRole('region', { name: /La metformina en cinco diapositivas/ });
    fireEvent.click(within(deck).getByRole('button', { name: 'Ver en pantalla completa' }));
    expect(deck.className).toContain('cubre');
    expect(document.body.style.overflow).toBe('hidden');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(deck.className).not.toContain('cubre');
  });

  it('«Abrir» la lleva a otra pestaña, que la muestra en la diapositiva en que iba', () => {
    const abrir = vi.spyOn(window, 'open').mockImplementation(() => null);
    render(<ExperienciaDeClase data={datos} idBase="m" />, { wrapper: MemoryRouter });
    const deck = screen.getByRole('region', { name: /La metformina en cinco diapositivas/ });
    fireEvent.click(within(deck).getByRole('button', { name: 'Diapositiva siguiente' }));
    fireEvent.click(within(deck).getByRole('button', { name: 'Abrir la presentación en otra pestaña' }));
    const [destino, , opciones] = abrir.mock.calls[0];
    expect(destino).toMatch(/^\/presentacion\?p=[a-z0-9]+&n=2$/);
    expect(opciones).toBe('noopener');
    cleanup();

    render(
      <MemoryRouter initialEntries={[destino]}>
        <Routes><Route path="/presentacion" element={<PresentacionAparte />} /></Routes>
      </MemoryRouter>,
    );
    const aparte = screen.getByRole('region', { name: /La metformina en cinco diapositivas/ });
    expect(within(aparte).getByText('2 / 3')).toBeTruthy();
    expect(within(aparte).queryByRole('button', { name: /otra pestaña/ })).toBeNull();
    // Aparte no hay lista de referencias: la fuente se escribe completa.
    fireEvent.click(within(aparte).getByRole('button', { name: 'Ir a la diapositiva 1' }));
    expect(aparte.querySelector('.c-dk-fl li').textContent.length).toBeGreaterThan(20);
    expect(document.querySelector('meta[name="robots"]').getAttribute('content')).toBe('noindex,nofollow');
  });

  it('sin la presentación guardada, explica cómo volver a abrirla', () => {
    render(
      <MemoryRouter initialEntries={['/presentacion?p=nada']}>
        <Routes><Route path="/presentacion" element={<PresentacionAparte />} /></Routes>
      </MemoryRouter>,
    );
    expect(screen.getByText(/ya no está en este navegador/)).toBeTruthy();
  });
});

describe('láminas ilustradas', () => {
  const ilustracion = { src: '/img/clases/laminas/jeringa-marcada.webp', ancho: 1200, alto: 779, alt: 'Una mano sostiene una jeringa oral con una línea amarilla.' };
  const lamina = {
    tipo: 'clase', estilo: 'lamina', titulo: 'La clase en láminas', despuesDe: 0,
    diapositivas: [
      { voz: 'bienvenida', titulo: 'Una **cucharadita** no mide', ilustracion, etiquetas: [{ titulo: 'Marca la línea', texto: 'Con esfero.', x: 39, y: 21 }, { titulo: 'No miden lo mismo', x: 82, y: 50, color: 2 }], fuentes: [1] },
      { voz: 's1.0', titulo: 'No y sí', compara: [{ titulo: 'Se confunde', puntos: ['Vía oral'] }, { titulo: 'Se entiende', puntos: ['Por la boca'] }] },
      { voz: 'resumen', titulo: 'Todo en un mapa', mapa: true },
    ],
  };
  const con = (i, cambio) => () => leerExperiencia({ ...exp, presentaciones: [{ ...lamina, diapositivas: lamina.diapositivas.map((s, j) => (j === i ? { ...s, ...cambio } : s)) }] });

  it('el servidor exige el dibujo de las etiquetas, su punto y el orden de la voz', () => {
    expect(con(0, {})).not.toThrow();
    expect(con(0, { ilustracion: { ...ilustracion, src: 'https://otro.co/x.webp' } })).toThrow();
    expect(con(0, { ilustracion: undefined })).toThrow();
    expect(con(0, { etiquetas: [{ titulo: 'Fuera', x: 140, y: 20 }, { titulo: 'Otra', x: 1, y: 2 }] })).toThrow();
    expect(con(1, { voz: 'resumen' })).toThrow();
    expect(con(1, { voz: undefined })).toThrow();
  });

  it('muestra logo, etiquetas, comparación y mapa, y dice que el dibujo es de IA', () => {
    render(<ExperienciaDeClase data={con(0, {})()} idBase="m" />, { wrapper: MemoryRouter });
    const deck = screen.getByRole('region', { name: /La clase en láminas/ });
    expect(within(deck).getByText('cucharadita').tagName).toBe('MARK');
    expect(within(deck).getAllByAltText('Edvanta')).toHaveLength(3);
    expect(within(deck).getByAltText(ilustracion.alt).getAttribute('src')).toBe(ilustracion.src);
    expect(within(deck).getByText('No miden lo mismo').closest('li').style.getPropertyValue('--c')).toBe('var(--lm-2)');
    expect(within(deck).getByText('Ilustración creada con IA para Edvanta')).toBeTruthy();
    expect(within(deck).getByText('Se entiende')).toBeTruthy();
    expect(within(deck).getByText(exp.mapa.centro)).toBeTruthy();
  });

  it('la conversación con la IA dice quién habla, y ✗ marca lo que no se hace', () => {
    const chat = { titulo: 'Proyecto de prueba', mensajes: [{ de: 'tu', texto: 'Usa **solo** la ficha.' }, { de: 'ia', texto: 'No está en los archivos.' }], pie: 'Respuesta real.' };
    const datos = con(1, { compara: undefined, chat, puntos: ['Inventar un médico'], marca: 'no' })();
    const { container } = render(<ExperienciaDeClase data={datos} idBase="m" />, { wrapper: MemoryRouter });
    const [tu, ia] = container.querySelectorAll('.lm-chat li');
    expect(tu.textContent).toBe('TúUsa solo la ficha.');
    expect(ia.textContent).toBe('La IANo está en los archivos.');
    expect(container.querySelector('.lm-puntos .lucide-x')).toBeTruthy();
    expect(htmlDeExperiencia(datos)).toContain('No está en los archivos.');
    expect(con(1, { compara: undefined, chat: { ...chat, mensajes: [{ de: 'otro', texto: 'Hola' }] } })).toThrow();
    expect(con(1, { compara: undefined, chat: { ...chat, mensajes: [] } })).toThrow();
  });

  it('sin JavaScript también se leen las etiquetas y el mapa', () => {
    const html = htmlDeExperiencia(con(0, {})());
    expect(html).toContain('Marca la línea');
    expect(html).toContain('alt="Una mano sostiene una jeringa oral con una línea amarilla."');
    expect(html).toContain(exp.mapa.ramas[0].titulo);
  });
});
