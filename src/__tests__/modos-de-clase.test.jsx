import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ModosDeClase from '../components/clase/modos/ModosDeClase';
import { pantallasDeClase } from '../components/clase/modos/pantallas';
import { estadoDeVoz, irALaParte, parteEn, pausar, vozSonando } from '../components/clase/modos/voz';
import { leerExperiencia } from '../../api/lib/experiencia.js';
import metformina from '../../contenido/experiencias/farmacoterapia-diabetes-texto-1/metformina.mjs';

const { titulo, unidad, ...exp } = metformina;
const d = leerExperiencia(exp);
const audio = { url: '/audio/clases/prueba.mp3', segundos: 120, voz: 'Laura', marcas: [[0, 'situacion'], [20, 's1.0'], [40, 's1.1'], [100, 'resumen']] };
const pintar = (datos, props = {}) => render(<MemoryRouter><ModosDeClase d={datos} clave="c1" titulo={titulo} {...props} /></MemoryRouter>);

let cargas;
beforeEach(() => {
  cargas = 0;
  localStorage.clear();
  Element.prototype.scrollIntoView = vi.fn();
  vi.spyOn(HTMLMediaElement.prototype, 'load').mockImplementation(() => { cargas += 1; });
  vi.spyOn(HTMLMediaElement.prototype, 'readyState', 'get').mockReturnValue(4);
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(function () { Object.defineProperty(this, 'paused', { value: false, configurable: true }); this.dispatchEvent(new Event('playing')); return Promise.resolve(); });
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(function () { Object.defineProperty(this, 'paused', { value: true, configurable: true }); this.dispatchEvent(new Event('pause')); });
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe('Escuchar, leer o ver la clase', () => {
  it('sin audio grabado no ofrece escuchar', () => {
    pintar(d);
    expect(screen.queryByRole('button', { name: /^Escuchar/ })).toBeNull();
    expect(screen.getByRole('button', { name: /^Leer/ })).toBeTruthy();
    expect(screen.getByRole('button', { name: /^Ver/ })).toBeTruthy();
    expect(screen.queryByText(/inteligencia artificial/)).toBeNull();
  });

  it('no carga ni reproduce nada hasta que se pide, y avisa que la voz es artificial', async () => {
    pintar({ ...d, audio });
    expect(cargas).toBe(0);
    expect(vozSonando()).toBe(false);
    expect(screen.getByText(/Voz generada con inteligencia artificial/)).toBeTruthy();
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: /^Escuchar/ })); });
    expect(vozSonando()).toBe(true);
    expect(await screen.findByRole('dialog')).toBeTruthy();
  });

  it('si el audio es un podcast, muestra lo que se oye y no la lectura', async () => {
    pintar({ ...d, audio: { ...audio, textos: { situacion: ['Vení te cuento.', 'Doctora: ¿Es segura?'] } } });
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: /^Escuchar/ })); });
    const hoja = within(await screen.findByRole('dialog'));
    expect(hoja.getByText('Vení te cuento.')).toBeTruthy();
    expect(hoja.getByText('Doctora: ¿Es segura?')).toBeTruthy();
  });

  it('la voz se detiene al salir de la clase', async () => {
    const { unmount } = pintar({ ...d, audio });
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: /^Escuchar/ })); });
    unmount();
    expect(vozSonando()).toBe(false);
    expect(estadoDeVoz().clave).toBeNull();
  });

  it('un video que empieza calla la voz', async () => {
    pintar({ ...d, audio });
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: /^Escuchar/ })); });
    act(() => { window.dispatchEvent(new Event('edvanta:video')); });
    expect(vozSonando()).toBe(false);
  });

  it('sabe qué parte suena y salta a la que se le pide', async () => {
    expect(parteEn(audio, 0)).toBe('situacion');
    expect(parteEn(audio, 39)).toBe('s1.0');
    expect(parteEn(audio, 119)).toBe('resumen');
    pintar({ ...d, audio });
    await act(async () => { irALaParte('s1.1'); });
    expect(estadoDeVoz().t).toBe(40);
    act(pausar);
  });

  it('«Ver» recorre la clase, se detiene en la pregunta y termina con el resumen', async () => {
    pintar(d);
    fireEvent.click(screen.getByRole('button', { name: /^Ver/ }));
    const v = within(await screen.findByRole('dialog', {}, { timeout: 5000 }));
    let pausas = 0;
    let vistas = 1;
    while (v.queryByRole('button', { name: 'Siguiente' })) {
      if (v.queryByText('Pausa para comprobar')) pausas += 1;
      fireEvent.click(v.getByRole('button', { name: 'Siguiente' }));
      vistas += 1;
      if (vistas > 60) break;
    }
    expect(pausas).toBe(d.pausas.length);
    expect(v.getByText('Terminaste la clase')).toBeTruthy();
  });

  it('«Ver» usa las láminas de la clase y cada una dice qué partes del audio acompaña', () => {
    const conLaminas = leerExperiencia({ ...exp, presentaciones: [{ tipo: 'clase', estilo: 'lamina', titulo: 'En láminas', despuesDe: 0, diapositivas: [
      { voz: 'bienvenida', titulo: 'Uno', puntos: ['a'] }, { voz: 's1.0', titulo: 'Dos', puntos: ['b'] }, { voz: 'resumen', titulo: 'Tres', puntos: ['c'] },
    ] }] });
    const laminas = pantallasDeClase(conLaminas).filter((p) => p.tipo === 'lamina');
    expect(laminas.map((p) => p.lamina.titulo)).toEqual(['Uno', 'Dos', 'Tres']);
    expect(laminas[0].voces).toContain('situacion');
    expect(laminas[1].voces).toEqual(expect.arrayContaining(['s1.0', 's1.1']));
    expect(laminas[1].voces).not.toContain('resumen');
  });
});
