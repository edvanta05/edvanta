import { existsSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import * as datos from '../data/coleccion';
import { PRECIOS_GUIAS } from '../data/preciosGuias';
import { seccionDeRuta } from '../components/edvanta/embudo';
import ColeccionLanding from '../pages/ColeccionLanding';

const { GRUPOS, GUIAS, NECESIDADES, PRODUCTO_TIKTOK, enlaceDePago } = datos;
window.scrollTo = vi.fn();
const pintar = (ruta = '/coleccion') => render(<MemoryRouter initialEntries={[ruta]}><ColeccionLanding /></MemoryRouter>);

afterEach(cleanup);

describe('Landing /coleccion', () => {
  it('muestra 11 guías, cada una una vez, y las recomendaciones existen', () => {
    const claves = GRUPOS.flatMap((g) => g.guias);
    expect(claves).toHaveLength(11);
    expect(new Set(claves)).toEqual(new Set(Object.keys(GUIAS)));
    for (const n of NECESIDADES) for (const g of n.guias) expect(GUIAS[g], g).toBeTruthy();
    for (const g of Object.values(GUIAS).filter((x) => x.portada)) expect(existsSync(`public/img/portadas/${g.portada}-400.webp`), g.portada).toBe(true);
  });

  it('muestra el precio de Hotmart y lleva al pago en la misma pestaña', () => {
    pintar();
    const precio = `$${PRECIOS_GUIAS['coleccion-bienestar-tiroideo'].valor.toLocaleString('es-CO')}`;
    const boton = screen.getByRole('link', { name: `Comprar las 11 guías por ${precio}` });
    expect(boton.getAttribute('href')).toContain('https://pay.hotmart.com/C99303085S');
    expect(boton.getAttribute('target')).toBeNull();
  });

  it('el enlace de pago dice qué botón y qué anuncio vendió', () => {
    const u = new URL(enlaceDePago('hero', '?utm_source=tiktok&utm_campaign=Colección Dic&utm_content=Video 01&ttclid=ABC'));
    expect(u.searchParams.get('src')).toBe('edv-coleccion-bienestar-tiroideo-landing-hero');
    expect(u.searchParams.get('sck')).toBe('tiktok_coleccion-dic_video-01');
    expect(u.searchParams.get('ttclid')).toBe('ABC');
    expect(new URL(enlaceDePago('hero')).searchParams.has('sck')).toBe(false);
  });

  it('cambia la recomendación según lo que la persona elige', () => {
    pintar();
    fireEvent.click(screen.getByRole('button', { name: 'Prepararme para el yodo' }));
    expect(screen.getByText(/medicina nuclear/)).toBeTruthy();
  });

  it('no promete resultados de salud y aclara que no reemplaza al médico', () => {
    const { LIMITE, ...resto } = datos;
    const texto = JSON.stringify(resto);
    expect(texto).not.toMatch(/\bcura(r|s|n)?\b|\bsana(r|s|n)?\b|baja(r)? de peso|adelgaza|elimina|garantizad|100 ?%/i);
    expect(LIMITE).toMatch(/no vas a encontrar curas/);
    expect(texto).toMatch(/no reemplaza/);
  });

  it('a TikTok no le llega la condición de salud', () => {
    expect(JSON.stringify(PRODUCTO_TIKTOK)).not.toMatch(/tiroid|hashimoto|yodo/i);
  });

  it('no lleva el embudo general del sitio', () => expect(seccionDeRuta('/coleccion')).toBeNull());
});

describe('Píxel de TikTok', () => {
  const pixeles = () => document.querySelectorAll('script[src*="analytics.tiktok.com"]');
  const montar = async (ruta, id = 'CTESTPIXEL1234567890') => {
    vi.stubEnv('VITE_TIKTOK_PIXEL_ID', id);
    vi.resetModules();
    const { default: AnalyticsConsent } = await import('../components/AnalyticsConsent');
    const router = await import('react-router-dom');
    render(<router.MemoryRouter initialEntries={[ruta]}><AnalyticsConsent /></router.MemoryRouter>);
  };
  beforeEach(() => { localStorage.clear(); pixeles().forEach((s) => s.remove()); delete window.ttq; });
  afterEach(() => vi.unstubAllEnvs());

  it('no carga nada hasta que la persona acepta; después mide la vista', async () => {
    await montar('/coleccion');
    expect(pixeles()).toHaveLength(0);
    fireEvent.click(screen.getByRole('button', { name: 'Aceptar' }));
    await waitFor(() => expect(pixeles()).toHaveLength(1));
    expect(window.ttq.map((e) => e.slice(0, 2))).toEqual([['page'], ['track', 'ViewContent']]);
  });

  it('con «Solo necesarias» no se carga', async () => {
    await montar('/coleccion');
    fireEvent.click(screen.getByRole('button', { name: 'Solo necesarias' }));
    await new Promise((r) => setTimeout(r, 30));
    expect(pixeles()).toHaveLength(0);
  });

  it('quien ya aceptó la analítica debe aceptar aparte la de anuncios', async () => {
    localStorage.setItem('edvanta_analytics_consent', 'granted');
    await montar('/coleccion');
    expect(pixeles()).toHaveLength(0);
    expect(screen.getByText(/TikTok/)).toBeTruthy();
  });

  it('no sale en otras páginas, aunque haya permiso', async () => {
    localStorage.setItem('edvanta_analytics_consent', 'granted');
    localStorage.setItem('edvanta_ads_consent', 'granted');
    await montar('/guia/coleccion-bienestar-tiroideo');
    await new Promise((r) => setTimeout(r, 30));
    expect(pixeles()).toHaveLength(0);
  });
});
