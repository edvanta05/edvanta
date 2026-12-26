import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cargarDespuesDePintar } from '../../scripts/lib/js-despues-de-pintar.mjs';

const HTML = `<!DOCTYPE html>
<html><head>
    <title>X</title>
    <script type="application/ld+json">{"a":1}</script>
    <script type="module" crossorigin src="/assets/index-ABC123.js"></script>
    <link rel="modulepreload" crossorigin href="/assets/react-dom-1.js">
    <link rel="modulepreload" crossorigin href="/assets/supabase-2.js">
    <link rel="stylesheet" crossorigin href="/assets/index-9.css">
  </head><body><div id="root"><main><h1>Texto</h1></main></div></body></html>`;

// Rendimiento (3-dic-2026): el JavaScript no compite con el texto de la página.
describe('la aplicación se pide después de pintar', () => {
  const s = cargarDespuesDePintar(HTML);
  it('quita del encabezado las precargas y la etiqueta de la aplicación', () => {
    expect(s).not.toContain('<link rel="modulepreload"');
    expect(s).not.toContain('<script type="module" crossorigin src=');
  });
  it('pide los trozos compartidos a la vez que la aplicación, no después', () => {
    // Antes bajaban en una segunda tanda, cuando el navegador terminaba
    // de leer el archivo principal: en /contigo costaba unos 270 ms.
    expect(s).toContain('["/assets/react-dom-1.js","/assets/supabase-2.js"]');
    expect(s).toContain('p.rel="modulepreload"');
    // Y solo dentro del guion, nunca como etiqueta suelta en el encabezado.
    expect(s.indexOf('p.rel="modulepreload"')).toBeGreaterThan(s.indexOf('<script>(function()'));
  });
  it('la pide con un guion que espera a que se vea la página, con dos respaldos', () => {
    expect(s).toContain('s.src="/assets/index-ABC123.js"');
    expect(s).toContain('requestAnimationFrame');
    expect(s).toContain('addEventListener("load",function(){if(!q||document.visibilityState!=="visible"||v())c()})');
    expect(s).toContain('document.addEventListener("DOMContentLoaded",function(){if(v())c()})');
    expect(s).toContain('setTimeout(c,4000)');
  });
  it('conserva la hoja de estilos, los datos estructurados y el texto', () => {
    expect(s).toContain('<link rel="stylesheet" crossorigin href="/assets/index-9.css">');
    expect(s).toContain('<script type="application/ld+json">{"a":1}</script>');
    expect(s).toContain('<h1>Texto</h1>');
  });
  it('no cambia una página sin la etiqueta esperada', () => {
    expect(cargarDespuesDePintar('<html><head></head><body></body></html>')).toBe('<html><head></head><body></body></html>');
  });
  it('no toca una dirección rara', () => {
    const raro = HTML.replace('/assets/index-ABC123.js', '//otro.sitio/x.js');
    expect(cargarDespuesDePintar(raro)).toBe(raro);
  });
});

/**
 * El guion, ejecutado: qué pide y cuándo (24-dic-2026). Con «dos cuadros
 * desde el <head>» la aplicación salía a veces antes de la primera letra;
 * ahora espera al primer pintado con contenido que anuncia el navegador.
 */
describe('el guion de carga, en marcha', () => {
  const guion = /<script>([\s\S]*?)<\/script>/.exec(cargarDespuesDePintar(HTML).split('<title>X</title>')[1])[1];
  const pedidos = () => [...document.head.querySelectorAll('link[rel="stylesheet"],script[type="module"]')]
    .map((n) => n.getAttribute('href') || n.getAttribute('src'));

  // La página trae su texto en #root, salvo donde se dice otra cosa.
  beforeEach(() => { document.body.innerHTML = '<div id="root"><main><h1>Título</h1></main></div>'; });
  afterEach(() => {
    document.head.innerHTML = '';
    document.body.innerHTML = '';
    delete window.hojaEdvanta;
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  /** Un PerformanceObserver de mentira que guarda a quién avisar. */
  function conPaintTiming() {
    const avisos = [];
    class Observador {
      static supportedEntryTypes = ['paint', 'largest-contentful-paint'];
      constructor(fn) { this.fn = fn; avisos.push(this); }
      observe(o) { this.opciones = o; }
      disconnect() { this.desconectado = true; }
    }
    vi.stubGlobal('PerformanceObserver', Observador);
    return avisos;
  }
  const lista = (...nombres) => ({ getEntriesByName: (n) => (nombres.includes(n) ? [{ name: n }] : []) });

  it('no pide nada antes del primer pintado con contenido', () => {
    vi.useFakeTimers();
    const avisos = conPaintTiming();
    window.hojaEdvanta = '/assets/index-9.css';
    // eslint-disable-next-line no-new-func
    new Function(guion)();
    expect(avisos[0].opciones).toEqual({ type: 'paint', buffered: true });
    avisos[0].fn(lista('first-paint'), avisos[0]);
    vi.advanceTimersByTime(10);
    expect(pedidos()).toEqual([]);
    avisos[0].fn(lista('first-contentful-paint'), avisos[0]);
    expect(pedidos()).toEqual([]);
    vi.advanceTimersByTime(1);
    expect(avisos[0].desconectado).toBe(true);
    expect(pedidos()).toEqual(['/assets/index-9.css', '/assets/index-ABC123.js']);
  });

  it('pide varias hojas en su orden, una sola vez', () => {
    vi.useFakeTimers();
    const avisos = conPaintTiming();
    window.hojaEdvanta = ['/assets/index-9.css', '/assets/instituciones-1.css', '/assets/edvanta-curso-2.css'];
    // eslint-disable-next-line no-new-func
    new Function(guion)();
    avisos[0].fn(lista('first-contentful-paint'), avisos[0]);
    vi.advanceTimersByTime(4000);
    window.dispatchEvent(new Event('load'));
    expect(pedidos()).toEqual(['/assets/index-9.css', '/assets/instituciones-1.css', '/assets/edvanta-curso-2.css', '/assets/index-ABC123.js']);
  });

  it('sin Paint Timing vuelve a los dos cuadros, y a los 4 s pide de todos modos', () => {
    vi.useFakeTimers();
    vi.stubGlobal('PerformanceObserver', undefined);
    const cuadros = [];
    vi.stubGlobal('requestAnimationFrame', (fn) => cuadros.push(fn));
    // eslint-disable-next-line no-new-func
    new Function(guion)();
    cuadros.shift()();
    cuadros.shift()();
    vi.advanceTimersByTime(1);
    expect(pedidos()).toEqual(['/assets/index-ABC123.js']);
  });

  it('«load» no se adelanta al primer pintado si la pestaña está a la vista', () => {
    // En una carga rápida «load» llega antes que el texto (Lighthouse, 24-dic-2026).
    vi.useFakeTimers();
    const avisos = conPaintTiming();
    // eslint-disable-next-line no-new-func
    new Function(guion)();
    window.dispatchEvent(new Event('load'));
    vi.advanceTimersByTime(10);
    expect(pedidos()).toEqual([]);
    avisos[0].fn(lista('first-contentful-paint'), avisos[0]);
    vi.advanceTimersByTime(1);
    expect(pedidos()).toEqual(['/assets/index-ABC123.js']);
  });

  it('en segundo plano o en una precarga, «load» sí pide la aplicación', () => {
    vi.useFakeTimers();
    conPaintTiming();
    const visibilidad = vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('hidden');
    // eslint-disable-next-line no-new-func
    new Function(guion)();
    window.dispatchEvent(new Event('load'));
    expect(pedidos()).toEqual(['/assets/index-ABC123.js']);
    visibilidad.mockRestore();
  });

  it('sin Paint Timing, «load» pide la aplicación como antes', () => {
    vi.useFakeTimers();
    vi.stubGlobal('PerformanceObserver', undefined);
    vi.stubGlobal('requestAnimationFrame', () => {});
    // eslint-disable-next-line no-new-func
    new Function(guion)();
    window.dispatchEvent(new Event('load'));
    expect(pedidos()).toEqual(['/assets/index-ABC123.js']);
  });

  it('una página sin contenido (respaldo de la SPA) pide la aplicación al terminar de leer el HTML', () => {
    // /cuenta, /carrito y /aula llegan con <div id="root"></div>: no hay pintado que esperar.
    vi.useFakeTimers();
    conPaintTiming();
    document.body.innerHTML = '<div id="root"></div>';
    // eslint-disable-next-line no-new-func
    new Function(guion)();
    expect(pedidos()).toEqual([]);
    document.dispatchEvent(new Event('DOMContentLoaded'));
    expect(pedidos()).toEqual(['/assets/index-ABC123.js']);
  });

  it('con contenido, DOMContentLoaded no la pide antes del pintado', () => {
    vi.useFakeTimers();
    conPaintTiming();
    // eslint-disable-next-line no-new-func
    new Function(guion)();
    document.dispatchEvent(new Event('DOMContentLoaded'));
    expect(pedidos()).toEqual([]);
  });

  it('si el navegador nunca pinta (pestaña en segundo plano), lo pide a los 4 s', () => {
    vi.useFakeTimers();
    conPaintTiming();
    // eslint-disable-next-line no-new-func
    new Function(guion)();
    vi.advanceTimersByTime(3999);
    expect(pedidos()).toEqual([]);
    vi.advanceTimersByTime(1);
    expect(pedidos()).toEqual(['/assets/index-ABC123.js']);
  });
});
