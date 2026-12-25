/**
 * Las guías por condición (/contigo/diabetes, /contigo/cancer…): contenido
 * completo, enlaces que existen, herramientas que calculan bien y noindex
 * mientras no tengan revisión clínica.
 */
import { existsSync, readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext.jsx';
import { CartProvider } from '../context/CartContext.jsx';
import ContigoCondicion from '../pages/contigo/ContigoCondicion.jsx';
import {
  CONDICIONES, etapaRenal, rangoPresion, riesgoRenal, robotsDeCondicion, zonaDe,
} from '../data/edvanta/condiciones/index.js';
import { CONTIGO_RUTAS, CONTIGO_RUTAS_FUTURAS } from '../data/edvanta/contigo.js';
import { comunidadDeSlug } from '../data/comunidadesSalud.js';
import { cuerpoDeCondicion } from '../../scripts/lib/contenido-condiciones.mjs';

const lista = Object.values(CONDICIONES);
const rutaDe = (c) => CONTIGO_RUTAS.find((r) => r.id === c.id);

function abrir(c) {
  const { container } = render(
    <MemoryRouter initialEntries={[rutaDe(c).to]}>
      <AuthProvider><CartProvider>
        <Routes><Route path="/contigo/:ruta" element={<ContigoCondicion />} /></Routes>
      </CartProvider></AuthProvider>
    </MemoryRouter>,
  );
  return container.querySelector('main');
}

afterEach(cleanup);

describe('contenido de las rutas por condición', () => {
  it('las cinco rutas tienen su guía', () => {
    expect(lista.map((c) => c.id).sort()).toEqual(CONTIGO_RUTAS_FUTURAS.map((r) => r.id).sort());
  });

  it('título y descripción caben sin recorte', () => {
    for (const c of lista) {
      expect(c.seo.title.length, c.seo.title).toBeLessThanOrEqual(60);
      expect(c.seo.description.length, c.seo.description).toBeLessThanOrEqual(155);
    }
  });

  it('artículos, comunidades y fuentes existen', () => {
    for (const c of lista) {
      const slugs = [...c.articulos, ...c.medicamentos.flatMap((g) => g.items)].map(([, s]) => s);
      const sueltos = c.explora.items.map((x) => x.to).filter((x) => x?.startsWith('/articulos/')).map((x) => x.slice(11));
      for (const s of [...slugs, ...sueltos]) expect(existsSync(`public/articulos/articulos_edvanta/salud/${s}.md`), s).toBe(true);
      for (const s of c.comunidades) expect(comunidadDeSlug(s), s).toBeTruthy();
      expect(c.fuentes.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('sin revisión clínica no se indexa; con revisor y fecha, sí', () => {
    for (const c of lista) {
      expect(robotsDeCondicion({ ...c, revisor: null, reviewedAt: null })).toBe('noindex,follow');
      expect(robotsDeCondicion({ ...c, revisor: 'Quien revisa', reviewedAt: '2027-01-10' })).toBe('index,follow');
    }
  });

  it('el HTML del servidor lleva el mismo contenido', () => {
    for (const c of lista) {
      const html = cuerpoDeCondicion(c, rutaDe(c));
      expect(html).not.toMatch(/undefined|\[object/);
      expect(html.match(/<h1>/g)).toHaveLength(1);
      for (const t of c.alarma.items) expect(html).toContain(t);
    }
  });
});

describe('cálculos de las herramientas', () => {
  it('glucosa y HbA1c: cada límite cae en su rango', () => {
    const [a1c, ayunas] = CONDICIONES.diabetes.herramienta.pruebas;
    const tonos = (p, v) => v.map((x) => zonaDe(p, x).tono);
    expect(tonos(a1c, [5.6, 5.7, 6.4, 6.5])).toEqual(['verde', 'ambar', 'ambar', 'rojo']);
    expect(tonos(ayunas, [69, 70, 99, 100, 125, 126])).toEqual(['naranja', 'verde', 'verde', 'ambar', 'ambar', 'rojo']);
  });

  it('TFG: categorías G1 a G5 y mapa de riesgo de KDIGO', () => {
    expect([90, 89, 60, 59, 45, 44, 30, 29, 15, 14].map((x) => etapaRenal(x).id)).toEqual(['G1', 'G2', 'G2', 'G3a', 'G3a', 'G3b', 'G3b', 'G4', 'G4', 'G5']);
    const mapa = [95, 70, 50, 35, 20, 10].map((t) => ['A1', 'A2', 'A3'].map((a) => riesgoRenal(t, a).tono));
    expect(mapa).toEqual([
      ['verde', 'ambar', 'naranja'], ['verde', 'ambar', 'naranja'], ['ambar', 'naranja', 'rojo'],
      ['naranja', 'rojo', 'rojo'], ['rojo', 'rojo', 'rojo'], ['rojo', 'rojo', 'rojo'],
    ]);
  });

  it('presión en casa: manda la cifra más alta', () => {
    const t = (s, d) => rangoPresion(s, d).tono;
    expect([t(119, 69), t(120, 60), t(110, 70), t(134, 84), t(135, 80), t(120, 85), t(180, 80), t(150, 110)])
      .toEqual(['verde', 'ambar', 'ambar', 'ambar', 'naranja', 'naranja', 'rojo', 'rojo']);
  });
});

describe('la página', () => {
  for (const c of lista) {
    it(`${rutaDe(c).to}: títulos en orden, imagen, robots y revisión en curso`, () => {
      const main = abrir(c);
      expect(main.querySelectorAll('h1')).toHaveLength(1);
      let previo = 1;
      for (const h of main.querySelectorAll('h1,h2,h3')) {
        expect(Number(h.tagName[1]) - previo, h.textContent).toBeLessThanOrEqual(1);
        previo = Number(h.tagName[1]);
      }
      for (const img of main.querySelectorAll('img')) expect(existsSync(`public${img.getAttribute('src')}`)).toBe(true);
      for (const a of main.querySelectorAll('a[href^="#"]')) expect(main.querySelector(a.getAttribute('href')), a.getAttribute('href')).toBeTruthy();
      expect(document.head.querySelector('meta[name="robots"]').content).toBe(robotsDeCondicion(c));
      if (!c.revisor) expect(main.textContent).toMatch(/revisión clínica completa de esta página está en curso/);
      expect(main.querySelector('a[href="tel:123"]')).toBeTruthy();
      expect(main.querySelector('form.pr-add')).toBeTruthy();
      expect(main.textContent).not.toMatch(/undefined|\[object/);
    });
  }

  it('semáforo: sin respuesta no dice verde; una señal grave manda a urgencias', () => {
    const panel = within(abrir(CONDICIONES.respiratoria).querySelector('#herramienta'));
    expect(panel.getByRole('status').textContent).toMatch(/Marca lo que sientes/);
    fireEvent.click(panel.getByLabelText(/Nada de esto/));
    expect(panel.getByRole('status').textContent).toMatch(/^Verde/);
    fireEvent.click(panel.getByLabelText(/despiertan de noche/));
    expect(panel.getByRole('status').textContent).toMatch(/^Amarillo/);
    fireEvent.click(panel.getByLabelText(/labios o las uñas/));
    expect(panel.getByRole('status').textContent).toMatch(/^Rojo.*123/);
  });

  it('presión: avisa si las cifras están al revés', () => {
    const panel = within(abrir(CONDICIONES.cardiovascular).querySelector('#herramienta'));
    fireEvent.change(panel.getByLabelText(/sistólica/), { target: { value: '90' } });
    fireEvent.change(panel.getByLabelText(/diastólica/), { target: { value: '120' } });
    expect(panel.getByRole('status').textContent).toMatch(/Revisa las cifras/);
  });

  it('mitos: recorre las frases y cuenta los aciertos', () => {
    const c = CONDICIONES.diabetes;
    const panel = within(abrir(c).querySelector('#mitos'));
    for (const m of c.mitos) {
      fireEvent.click(panel.getByRole('button', { name: m.cierto ? 'Es verdad' : 'Es un mito' }));
      fireEvent.click(panel.getByRole('button', { name: /Siguiente frase|Ver mi resultado/ }));
    }
    expect(panel.getByRole('heading', { name: 'Acertaste 5 de 5' })).toBeTruthy();
  });

  it('lista para la consulta: copia lo marcado y lo propio', async () => {
    const writeText = vi.fn(() => Promise.resolve());
    vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } });
    const panel = within(abrir(CONDICIONES.diabetes).querySelector('#consulta'));
    fireEvent.click(panel.getByLabelText(/meta de hemoglobina/));
    fireEvent.change(panel.getByLabelText('Agrega tu pregunta'), { target: { value: '¿Puedo viajar?' } });
    fireEvent.click(panel.getByRole('button', { name: 'Agregar la pregunta' }));
    fireEvent.click(panel.getByRole('button', { name: /Copiar mi lista \(2\)/ }));
    await panel.findByText(/Lista copiada/);
    expect(writeText.mock.calls[0][0]).toMatch(/1\. .*hemoglobina[\s\S]*2\. ¿Puedo viajar\?/);
    vi.unstubAllGlobals();
  });

  it('lo que se marca no se guarda, no se envía ni se mide', () => {
    for (const f of ['HerramientaRuta', 'PiezasRuta']) {
      const codigo = readFileSync(`src/components/contigo/${f}.jsx`, 'utf8');
      expect(codigo).not.toMatch(/localStorage|sessionStorage|fetch\(|trackEvent|supabase/);
    }
  });
});
