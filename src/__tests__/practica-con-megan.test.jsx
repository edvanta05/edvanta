/** La práctica de inglés con Megan: pregunta con su voz, reconoce la forma de la clase y no promete más de lo que hace. */
import { existsSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';

const red = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn() }));
vi.mock('../aula/api', async (real) => ({ ...(await real()), get: red.get, post: red.post }));

import { InvitacionAPracticar } from '../aula/avatar/PracticaConMegan';
import { conversacionesDe, formasDe, revisar } from '../aula/avatar/practica';
import { enIngles } from '../aula/avatar/voz';
import todas from '../aula/avatar/practica-ingles.json';

const CURSO = 'Curso de Inglés A1 para Químicos Farmacéuticos';
const PRIMERA = "Hi, I'm a pharmacist: preséntate en tu trabajo";
const sonadas = [];

beforeEach(() => {
  sonadas.length = 0;
  red.get.mockReset().mockResolvedValue({ modo: 'busqueda' }); red.post.mockReset();
  vi.stubGlobal('Audio', class { constructor(u) { this.u = u; this.paused = true; } play() { sonadas.push([this.u, this.playbackRate]); return Promise.resolve(); } pause() {} });
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

const abrir = async (title = PRIMERA, extra = {}) => {
  const r = render(<InvitacionAPracticar curso={CURSO} clase={{ id: 9, title, ...extra }} courseId={5} />);
  fireEvent.click(await screen.findByRole('button', { name: /Practicar la conversación|Repasar la unidad/ }));
  return r;
};
const responder = (t) => { fireEvent.change(screen.getByRole('textbox'), { target: { value: t } }); fireEvent.click(screen.getByRole('button', { name: 'Enviar la respuesta' })); };

describe('las conversaciones', () => {
  it('hay una por clase, con su grabación y el movimiento de la boca, y el repaso ofrece las cinco', () => {
    const con = Object.values(todas).filter((c) => c.turnos);
    expect(con).toHaveLength(60);
    for (const c of con) {
      expect(c.turnos).toHaveLength(5);
      for (const t of [...c.turnos, c.cierre]) {
        expect(existsSync(`public/audio/ingles/megan/${t.a}.mp3`), t.t).toBe(true);
        expect(t.b).toMatch(/^\d{8,}$/);
      }
    }
    const repaso = Object.keys(todas).find((t) => todas[t].llave === '4.6');
    expect(conversacionesDe(todas, repaso).map((c) => c.llave)).toEqual(['4.1', '4.2', '4.3', '4.4', '4.5']);
    expect(conversacionesDe(todas, 'Otra clase')).toBeNull();
  });

  it('reconoce la forma de la clase, con o sin contracción, y no juzga lo demás', () => {
    expect(revisar('I am a pharmacist', "I'm a …")).toBe('forma');
    expect(revisar('im pharmacist', "I'm a …")).toBe('otra');
    expect(revisar("No, it isn't.", 'Yes, it is. / No, it isn’t.')).toBe('forma');
    expect(revisar('It is laura at gmail dot com', "It's … at … dot com.")).toBe('forma');
    expect(revisar('Gómez, G-O-M-E-Z', 'Deletreas tu apellido.')).toBe('libre');
    expect(revisar('Thirty tablets', '…')).toBe('libre');
    expect(formasDe('Repites tu nombre completo.')).toEqual([]);
  });

  it('distingue una frase en inglés para no leerla con voz en español', () => {
    expect(enIngles('What do you do?')).toBe(true);
    expect(enIngles('Escribe la frase correcta.')).toBe(false);
  });
});

describe('la práctica', () => {
  it('pregunta con su voz, sugiere la forma y sigue con la respuesta', async () => {
    await abrir();
    const d = screen.getByRole('dialog');
    expect(d.textContent).toContain('Tutora virtual');
    expect(d.textContent).toContain('no califica tu pronunciación');
    expect(screen.getByText("Hi! I'm Megan. What's your name?")).toBeTruthy();
    expect(sonadas).toHaveLength(1);
    fireEvent.click(screen.getByRole('button', { name: 'Más lento' }));
    expect(sonadas[1][1]).toBe(0.75);
    responder('My name is Laura');
    fireEvent.click(screen.getByRole('button', { name: 'Seguir con mi respuesta' }));
    expect(screen.getByText('Nice to meet you! What do you do?')).toBeTruthy();
    responder('I am a pharmacist');
    expect(screen.getByText('Usaste la forma de la clase.')).toBeTruthy();
    await waitFor(() => expect(screen.getByText('Great! Where do you work?')).toBeTruthy(), { timeout: 2500 });
    fireEvent.keyDown(d, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  const terminar = async () => {
    await abrir();
    for (let i = 0; i < 5; i += 1) { responder('Hmm'); fireEvent.click(screen.getByRole('button', { name: 'Seguir con mi respuesta' })); }
    expect(screen.getByText('Terminaste la conversación')).toBeTruthy();
  };
  it('sin IA no ofrece corregir', async () => {
    await terminar();
    expect(screen.queryByRole('button', { name: /que la corrija/ })).toBeNull();
  });
  it('con IA corrige la respuesta que se le pida', async () => {
    red.get.mockResolvedValue({ modo: 'ia' });
    red.post.mockResolvedValue({ modo: 'ia', texto: 'Escribe: I am Laura.', clases: [], puntos: [] });
    await terminar();
    fireEvent.click((await screen.findAllByRole('button', { name: /que la corrija/ }))[0]);
    expect(await screen.findByText('Escribe: I am Laura.')).toBeTruthy();
    expect(red.post.mock.calls[0][1].pregunta.length).toBeLessThanOrEqual(600);
  });

  it('no aparece en otros cursos ni en una clase de pago sin abrir', async () => {
    const a = render(<InvitacionAPracticar curso="Curso de BPM" clase={{ id: 1, title: PRIMERA }} />);
    const b = render(<InvitacionAPracticar curso={CURSO} clase={{ id: 1, title: PRIMERA, requierePago: true }} />);
    await new Promise((r) => { setTimeout(r, 50); });
    expect(a.container.innerHTML + b.container.innerHTML).toBe('');
  });
});
