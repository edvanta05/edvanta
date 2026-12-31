import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';
import { buscarGuias, COLECCION_TIROIDES, GUIA_GRATIS, PUBLICOS_DE_GUIAS } from '../data/edvanta/landingGuias';
import { guiaPorSlug } from '../data/guiasVenta';
import Guias from '../pages/edvanta/Guias';

const abrir = (ruta) => render(<MemoryRouter initialEntries={[ruta]}><AuthProvider><CartProvider><Guias /></CartProvider></AuthProvider></MemoryRouter>);
Element.prototype.scrollIntoView = () => {}; // jsdom no lo trae
const { pacientes, profesionales } = PUBLICOS_DE_GUIAS;

describe('/guias: guías y kits', () => {
  it('cada guía tiene página, precio y portada', () => {
    for (const i of [...pacientes.items, ...profesionales.items]) {
      if (i.guia) expect(guiaPorSlug(i.guia), i.guia).toBeTruthy();
      expect(i.valor, i.clave).toBeGreaterThan(0);
      expect(existsSync(`public${i.portada}`), i.clave).toBe(true);
    }
    for (const p of [COLECCION_TIROIDES, GUIA_GRATIS]) expect(existsSync(`public${p.portada}`)).toBe(true);
  });

  it('cada necesidad lleva a algo del catálogo', () => {
    for (const p of [pacientes, profesionales]) {
      for (const n of p.necesidades) expect(p.items.some((i) => (n.kit ? i.kit === n.kit : i.guia === n.guia)), n.necesidad).toBe(true);
    }
  });

  it('las sugerencias del buscador encuentran algo', () => {
    for (const p of [pacientes, profesionales]) for (const s of p.sugerencias) expect(buscarGuias(p.items, s).length, s).toBeGreaterThan(0);
    expect(buscarGuias(pacientes.items, 'zzz')).toHaveLength(0);
  });

  it('abre para pacientes y cambia con el selector', () => {
    abrir('/guias');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('hipotiroidismo');
    fireEvent.click(screen.getByRole('button', { name: 'Soy químico farmacéutico' }));
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('químicos farmacéuticos');
  });

  it('los enlaces antiguos a los kits siguen abriendo los kits, con su pedido', () => {
    for (const ancla of ['#profesionales', '#lista', '#kit-calidad-farmaceutica']) {
      const { unmount } = abrir(`/guias${ancla}`);
      expect(screen.getAllByRole('link', { name: /^Pedir .* por WhatsApp$/ }).length, ancla).toBeGreaterThan(0);
      unmount();
    }
  });

  it('tocar una necesidad muestra su guía', () => {
    const { container } = abrir('/guias#pacientes');
    fireEvent.click(screen.getByRole('button', { name: 'Me acaban de diagnosticar' }));
    expect(within(container.querySelector('.res')).getByRole('heading').textContent).toBe('Hipotiroidismo: qué hacer primero');
  });
});
