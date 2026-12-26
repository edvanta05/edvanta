/**
 * La cabecera de la ficha de curso desde el HTML (24-dic-2026).
 *
 * PageSpeed medía 2,3 s de LCP en el celular en las fichas de BPM y de
 * diabetes: la API las servía como texto simple y la aplicación, al
 * montar, cambiaba la primera pantalla entera por el encabezado y el
 * héroe. Ahora scripts/prerenderizar-desde-api.mjs les pone la cabecera
 * que dibuja la misma ficha (src/ssr/cabeceraDeCurso.jsx).
 *
 * Lo que se vigila:
 *  - que esa cabecera sea la del primer renderizado de React en el
 *    navegador: mismas etiquetas, clases, textos, enlaces y foto, con un
 *    solo h1. Si alguien cambia el héroe, la cabecera estática cambia con
 *    él, porque es el mismo componente;
 *  - que la página final conserve el texto de la API debajo, sin la miga
 *    ni el h1 repetidos, con el estilo crítico de las fichas y sus hojas;
 *  - que ante una página con otra forma no se toque nada.
 *
 * Fixtures: la ficha pública de BPM (curso propio, con foto de escuela y
 * certificado de pago) y la de asistente administrativo (de otra
 * plataforma), tomadas del HTML de producción el 24-dic-2026; y la de
 * manipulación de alimentos (foto ancha), del 11-dic-2026.
 */
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { CartProvider } from '../context/CartContext.jsx';
import { AuthProvider } from '../context/AuthContext';
import { ProfessionalProvider } from '../context/ProfessionalContext';
import FichaDeCurso from '../pages/FichaDeCurso';
import { cabeceraDeCurso, cabeceraDeFicha } from '../ssr/cabeceraDeCurso.jsx';
import {
  FUENTES, carasDeFuentes, conCabeceraDeCurso, datosDeLaPagina, fuentesDespuesDeLaFicha, hojasDeLaFicha, prioridadDeLaFoto, textoDe,
} from '../../scripts/lib/cabecera-de-curso.mjs';
import { cargarDespuesDePintar } from '../../scripts/lib/js-despues-de-pintar.mjs';
import { cuerpoDeCurso } from '../../api/lib/html-de-ficha.js';
import { nombreDeCurso } from '../lib/slug';
import bpm from './fixtures/ficha-bpm.json';
import asistente from './fixtures/ficha-asistente-administrativo.json';
import manipulacion from './fixtures/ficha-manipulacion-de-alimentos.json';

const CASOS = [
  ['BPM (propio, foto de escuela)', 'curso-de-buenas-practicas-de-manufactura-bpm', bpm.data],
  ['manipulación de alimentos (propio, foto ancha)', 'curso-de-manipulacion-de-alimentos', manipulacion.data],
  ['asistente administrativo (otra plataforma)', 'curso-de-asistente-administrativo', asistente.data],
  // Con calificaciones publicadas: la API las deja en la ficha (las estrellas
  // de los datos estructurados) y la fila sale ya en el HTML.
  ['BPM con calificaciones publicadas', 'curso-de-buenas-practicas-de-manufactura-bpm', { ...bpm.data, valoraciones: { total: 3, promedio: 4.7 } }],
];

function conDatos(slug, ficha) {
  document.getElementById('datos-iniciales')?.remove();
  const s = document.createElement('script');
  s.type = 'application/json';
  s.id = 'datos-iniciales';
  s.textContent = JSON.stringify({ tipo: 'ficha', ref: slug, data: ficha });
  document.head.appendChild(s);
}

/** Lo que se ve y se enlaza: etiquetas, clases, atributos que importan y textos. */
const ATRIBUTOS = ['href', 'src', 'srcset', 'sizes', 'media', 'width', 'height', 'alt', 'aria-label', 'aria-current', 'type', 'role', 'placeholder'];
function forma(raiz) {
  const salida = [];
  const paso = (nodo) => {
    for (const h of nodo.childNodes) {
      if (h.nodeType === 3) {
        const t = h.textContent.replace(/\s+/g, ' ').trim();
        if (t) salida.push(`«${t}»`);
      } else if (h.nodeType === 1) {
        const clases = (h.getAttribute('class') || '').trim().split(/\s+/).filter(Boolean).sort().join('.');
        const attrs = ATRIBUTOS.filter((a) => h.hasAttribute(a)).map((a) => ` ${a}="${h.getAttribute(a)}"`).join('');
        salida.push(`<${h.tagName.toLowerCase()}${clases ? `.${clases}` : ''}${attrs}>`);
        paso(h);
        salida.push(`</${h.tagName.toLowerCase()}>`);
      }
    }
  };
  paso(raiz);
  return salida;
}

/** La parte de arriba de lo que montó React: hasta antes de la barra de secciones. */
function arribaDe(contenedor) {
  const copia = contenedor.cloneNode(true);
  const barra = copia.querySelector('main.pg.cu > .u-b');
  if (!barra) return null;
  // Dentro de main, todo desde la barra; fuera, el pie.
  for (const n of [barra, copia.querySelector('main.pg.cu')]) {
    while (n.nextSibling) n.nextSibling.remove();
  }
  barra.remove();
  return copia;
}

describe('la cabecera estática es el primer renderizado de la ficha', () => {
  const fetchOriginal = globalThis.fetch;
  beforeEach(() => {
    window.scrollTo = vi.fn();
    globalThis.IntersectionObserver = class { observe() {} disconnect() {} unobserve() {} };
    // La API no responde: se compara lo que la ficha pinta con lo del HTML.
    globalThis.fetch = vi.fn(() => new Promise(() => {}));
  });
  afterEach(() => {
    globalThis.fetch = fetchOriginal;
    document.getElementById('datos-iniciales')?.remove();
  });

  it.each(CASOS)('%s', (_n, slug, ficha) => {
    conDatos(slug, ficha);
    const estatica = cabeceraDeCurso(slug);
    expect(estatica).toBeTruthy();
    expect(estatica.match(/<h1\b/g)).toHaveLength(1);

    const { container } = render(
      <MemoryRouter initialEntries={[`/${slug}`]}>
        <CartProvider>
          <AuthProvider>
            <ProfessionalProvider>
              <div className="edvanta-theme">
                <FichaDeCurso key={slug} modo="publico" slugPublico={slug} />
              </div>
            </ProfessionalProvider>
          </AuthProvider>
        </CartProvider>
      </MemoryRouter>,
    );
    const montada = arribaDe(container);
    expect(montada).toBeTruthy();

    const html = document.createElement('div');
    html.innerHTML = `${estatica}</main></div></div>`;
    expect(forma(html)).toEqual(forma(montada));
    expect(html.querySelectorAll('h1')).toHaveLength(1);
    expect(html.querySelector('main.pg.cu > section.u-h h1.h1.md')).toBeTruthy();
  });

  it('la fila de la calificación sale con lo que contó el servidor, antes de las opiniones', () => {
    const [, slug, ficha] = CASOS[3];
    conDatos(slug, ficha);
    const html = document.createElement('div');
    html.innerHTML = `${cabeceraDeCurso(slug)}</main></div></div>`;
    const fila = html.querySelector('section.u-h .u-ra a[href="#opiniones"]');
    expect(fila).toBeTruthy();
    expect(fila.textContent).toContain('4,7');
    expect(fila.textContent).toContain('3 opiniones');
    // Va antes de los botones: es lo que los empujaba al llegar.
    expect(fila.closest('.tx').innerHTML.indexOf('u-ra')).toBeLessThan(fila.closest('.tx').innerHTML.indexOf('class="act"'));
  });

  it('sin calificaciones publicadas no hay fila', () => {
    conDatos(CASOS[0][1], bpm.data);
    expect(cabeceraDeCurso(CASOS[0][1])).not.toContain('u-ra');
  });

  it('sin datos de esa ficha en el HTML no hay cabecera', () => {
    conDatos('curso-de-otra-cosa', asistente.data);
    expect(cabeceraDeCurso('curso-de-buenas-practicas-de-manufactura-bpm')).toBeNull();
  });

  it('cabeceraDeFicha rechaza lo que no tiene la forma de la ficha', () => {
    expect(cabeceraDeFicha('<div class="edvanta-theme"><div class="min-h-screen bg-white"><main class="pg u-no"><h1>No encontramos este curso.</h1></main></div></div>')).toBeNull();
    expect(cabeceraDeFicha('<p>otra cosa</p>')).toBeNull();
  });
});

/* ── La página que se guarda ─────────────────────────────────── */

const VIEJO = cargarDespuesDePintar('<head><script type="module" crossorigin src="/assets/index-VIEJO111.js"></script></head>');
const NUEVO = cargarDespuesDePintar('<head><script type="module" crossorigin src="/assets/index-NUEVO222.js"></script></head>');
const cargador = (html) => /<script>\(function\(\)[\s\S]*?<\/script>/.exec(html)[0];
const HOJAS = ['/assets/index-AAAA1111.css', '/assets/instituciones-BBBB2222.css', '/assets/edvanta-curso-CCCC3333.css', '/assets/BotonesDeCompra-DDDD4444.css'];

/** Las fuentes tal como las escribe index.html, que es la plantilla de la API. */
const ESTILO_DE_FUENTES = FUENTES.exec(readFileSync('index.html', 'utf8'))[0];

/** Una ficha como la arma la API (api/routes/paginas-publicas.js). */
function paginaDeLaApi(slug, ficha) {
  const datos = JSON.stringify({ tipo: 'ficha', ref: slug, data: ficha }).replace(/</g, '\\u003c');
  return '<!DOCTYPE html><html lang="es-CO"><head><title>Curso | Edvanta</title>'
    + `<link rel="canonical" href="https://edvanta.co/${slug}" />`
    + ESTILO_DE_FUENTES
    + cargador(VIEJO)
    + '<style id="critico">.plantilla-vieja{color:red}</style><script>window.hojaEdvanta="/assets/index-AAAA1111.css"</script>'
    + '<noscript><link rel="stylesheet" href="/assets/index-AAAA1111.css"></noscript>'
    + '</head><body>'
    + `<div id="root">${cuerpoDeCurso(ficha, { nombre: nombreDeCurso(ficha.titulo), emisor: 'Edvanta' })}</div>`
    + `<script type="application/json" id="datos-iniciales">${datos}</script>`
    + '</body></html>';
}

describe('la ficha que se guarda en dist', () => {
  afterEach(() => { document.getElementById('datos-iniciales')?.remove(); });

  it.each(CASOS)('%s: una sola cabecera, el texto de la API debajo y el estilo de las fichas', (_n, slug, ficha) => {
    const api = paginaDeLaApi(slug, ficha);
    const datos = datosDeLaPagina(api);
    expect(datos?.ref).toBe(slug);
    conDatos(slug, datos.data);
    const final = conCabeceraDeCurso(api, {
      cabecera: cabeceraDeCurso(slug), critico: '.curso{color:blue}', hojas: HOJAS, cargador: cargador(NUEVO),
    });
    expect(final).toBeTruthy();

    const doc = new DOMParser().parseFromString(final, 'text/html');
    // Un h1 y una miga: los del héroe.
    expect(doc.querySelectorAll('h1')).toHaveLength(1);
    expect(doc.querySelector('#root .edvanta-theme > .min-h-screen > main.pg.cu > section.u-h h1.h1.md')).toBeTruthy();
    expect(doc.querySelectorAll('[aria-label="Ruta de navegación"]')).toHaveLength(1);
    expect(doc.querySelector('.pg.encabezado header.bar')).toBeTruthy();
    // El texto de la API sigue, debajo de la cabecera.
    const prosa = doc.querySelector('main.pg.cu .ed-prose');
    expect(prosa.textContent).toContain('Preguntas frecuentes');
    expect(prosa.textContent).toContain('Ver todos los cursos');
    // El resumen no se repite justo debajo del héroe.
    const lead = textoDe(doc.querySelector('.u-h p.ld').innerHTML);
    const primero = prosa.firstElementChild;
    expect(primero.tagName === 'P' && textoDe(primero.innerHTML) === lead).toBe(false);
    if (textoDe(ficha.resumen) !== lead) expect(prosa.textContent).toContain(ficha.resumen.slice(0, 40));
    // La foto no pide prioridad alta en el HTML (en el celular va debajo del texto).
    expect(final).not.toContain('fetchpriority="high"');
    // El estilo crítico de las fichas, sus cuatro hojas en orden y el guion de este build.
    expect(final).toContain('<style id="critico">.curso{color:blue}</style>');
    expect(final).not.toContain('plantilla-vieja');
    expect(final).toContain(`window.hojaEdvanta=${JSON.stringify(HOJAS)}`);
    expect([...doc.querySelectorAll('noscript')].map((n) => n.innerHTML).join('')).toContain(HOJAS[3]);
    expect(final).toContain('/assets/index-NUEVO222.js');
    expect(final).not.toContain('/assets/index-VIEJO111.js');
    // Inter y Manrope, después de que React pinte la ficha (y sin JavaScript, desde el principio).
    expect(final).not.toContain(ESTILO_DE_FUENTES);
    expect(final).toContain('document.querySelector("main.pg.cu .u-b")');
    expect([...doc.querySelectorAll('noscript')].map((n) => n.innerHTML).join('')).toContain("@font-face{font-family:'Inter'");
    // Lo demás, igual: los datos para la aplicación y el canonical.
    expect(final).toContain('<script type="application/json" id="datos-iniciales">');
    expect(final).toContain(`<link rel="canonical" href="https://edvanta.co/${slug}" />`);
  });

  it('una página con otra forma no se toca', () => {
    conDatos(CASOS[0][1], bpm.data);
    const opciones = { cabecera: cabeceraDeCurso(CASOS[0][1]), critico: '.c{}', hojas: HOJAS, cargador: cargador(NUEVO) };
    const api = paginaDeLaApi(CASOS[0][1], bpm.data);
    expect(conCabeceraDeCurso(api.replace('<div id="root"><main class="mx-auto', '<div id="root"><main class="otra'), opciones)).toBeNull();
    expect(conCabeceraDeCurso(api.replace('<style id="critico">', '<style>'), opciones)).toBeNull();
    expect(conCabeceraDeCurso(api.replace(cargador(VIEJO), ''), opciones)).toBeNull();
    expect(conCabeceraDeCurso(api.replace(ESTILO_DE_FUENTES, ''), opciones)).toBeNull();
    expect(conCabeceraDeCurso(api.replace('<h1>', '<h2>').replace('</h1>', '</h2>'), opciones)).toBeNull();
    expect(conCabeceraDeCurso(api, { ...opciones, cabecera: null })).toBeNull();
    expect(conCabeceraDeCurso(api, { ...opciones, hojas: [] })).toBeNull();
  });

  it('a la foto se le quita la prioridad alta, y va baja si el escritorio la precarga', () => {
    const img = '<img class="ph" src="/a.webp" srcSet="/a-640.webp 640w, /a.webp 820w" sizes="(max-width: 900px) 100vw, 60vw" width="820" height="815" alt="x" fetchpriority="high" decoding="async"/>';
    const sin = img.replace(' fetchpriority="high"', '');
    expect(prioridadDeLaFoto(img)).toBe(sin);
    const precarga = (href, media = 'not all and (max-width: 900px)') => `<link rel="preload" as="image" href="${href}" imagesrcset="/a-640.webp 640w, /a.webp 820w" imagesizes="(max-width: 900px) 100vw, 60vw" media="${media}" fetchpriority="high">`;
    expect(prioridadDeLaFoto(img, precarga('/a.webp'))).toBe(sin.replace('<img class="ph"', '<img class="ph" fetchpriority="low"'));
    // Solo si la precarga es de esa misma foto y solo para pantallas anchas.
    expect(prioridadDeLaFoto(img, precarga('/otra.webp'))).toBe(sin);
    expect(prioridadDeLaFoto(img, precarga('/a.webp', '(max-width: 900px)'))).toBe(sin);
    expect(prioridadDeLaFoto(img, '<link rel="preload" as="image" href="/a.webp">')).toBe(sin);
  });

  it('con la precarga del escritorio en la página, la foto va con prioridad baja', () => {
    const [, slug, ficha] = CASOS[0];
    const api = paginaDeLaApi(slug, ficha);
    conDatos(slug, ficha);
    const cabecera = cabeceraDeCurso(slug);
    const foto = /<img class="ph"[^>]*?\ssrc="([^"]+)"[^>]*?srcSet="([^"]+)"[^>]*?sizes="([^"]+)"/.exec(cabecera);
    expect(foto).not.toBeNull();
    const conPrecarga = api.replace('</head>', `<link rel="preload" as="image" href="${foto[1]}" imagesrcset="${foto[2]}" imagesizes="${foto[3]}" media="not all and (max-width: 900px)" fetchpriority="high"></head>`);
    const final = conCabeceraDeCurso(conPrecarga, { cabecera, critico: '.c{}', hojas: HOJAS, cargador: cargador(NUEVO) });
    const doc = new DOMParser().parseFromString(final, 'text/html');
    expect(doc.querySelector('.u-h img.ph').getAttribute('fetchpriority')).toBe('low');
    expect(doc.querySelectorAll('img[fetchpriority="high"]')).toHaveLength(0);
  });
});

describe('las fuentes llegan después de la ficha de React', () => {
  const css = "@font-face{font-family:'Inter';src:url(/fuentes/inter-es.woff2)}";
  const guion = /<script>([\s\S]*?)<\/script>/.exec(fuentesDespuesDeLaFicha(css))[1];
  const puestas = () => [...document.head.querySelectorAll('style#fuentes')].map((n) => n.textContent);
  afterEach(() => {
    document.head.querySelectorAll('style#fuentes').forEach((n) => n.remove());
    document.body.innerHTML = '';
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it('no se aplican con la cabecera del HTML; sí cuando React pinta la ficha, un cuadro después', async () => {
    vi.useFakeTimers();
    const cuadros = [];
    vi.stubGlobal('requestAnimationFrame', (fn) => cuadros.push(fn));
    // eslint-disable-next-line no-new-func
    new Function(guion)();
    // La cabecera estática (sin barra de secciones) no las dispara.
    document.body.innerHTML = '<div id="root"><main class="pg cu"><section class="u-h"><h1>x</h1></section></main></div>';
    await Promise.resolve();
    expect(cuadros).toHaveLength(0);
    // La ficha de React trae la barra.
    document.querySelector('main').insertAdjacentHTML('beforeend', '<div class="u-b"></div>');
    await Promise.resolve();
    expect(cuadros).toHaveLength(1);
    expect(puestas()).toEqual([]);
    cuadros.shift()();
    vi.advanceTimersByTime(1);
    expect(puestas()).toEqual([css]);
    // Una sola vez.
    vi.advanceTimersByTime(8000);
    expect(puestas()).toEqual([css]);
  });

  it('si la ficha de React no llega, se aplican a los 8 s', () => {
    vi.useFakeTimers();
    // eslint-disable-next-line no-new-func
    new Function(guion)();
    vi.advanceTimersByTime(7999);
    expect(puestas()).toEqual([]);
    vi.advanceTimersByTime(1);
    expect(puestas()).toEqual([css]);
  });
});

describe('las fuentes se bajan temprano y se aplican juntas', () => {
  const css = ESTILO_DE_FUENTES.replace(/^<style>\s*|\s*<\/style>$/g, '').replace(/\s*\n\s*/g, '');
  const guion = /<script>([\s\S]*?)<\/script>/.exec(fuentesDespuesDeLaFicha(css))[1];
  let creadas;
  let anadidas;
  beforeEach(() => {
    vi.useFakeTimers();
    creadas = [];
    anadidas = [];
    vi.stubGlobal('requestAnimationFrame', (fn) => setTimeout(fn, 16));
    vi.stubGlobal('fetch', vi.fn((url) => Promise.resolve({ ok: true, status: 200, arrayBuffer: () => Promise.resolve(`bytes de ${url}`) })));
    vi.stubGlobal('FontFace', class {
      constructor(familia, datos, descriptores) { Object.assign(this, { familia, datos, descriptores }); creadas.push(this); }
      load() { return Promise.resolve(this); }
    });
    Object.defineProperty(document, 'fonts', { configurable: true, value: { add: (c) => anadidas.push(c) } });
  });
  afterEach(() => {
    delete document.fonts;
    document.head.querySelectorAll('style#fuentes').forEach((n) => n.remove());
    document.body.innerHTML = '';
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });
  const vaciar = async () => { for (let i = 0; i < 6; i += 1) await Promise.resolve(); };

  it('las reglas de index.html se entienden: Inter y Manrope, un archivo cada una', () => {
    expect(carasDeFuentes(css)).toEqual([
      { f: 'Inter', u: '/fuentes/inter-es.woff2', w: '100 900', s: 'normal', d: 'swap' },
      { f: 'Manrope', u: '/fuentes/manrope-es.woff2', w: '200 800', s: 'normal', d: 'swap' },
    ]);
    // Lo que no tiene esa forma se aplica como hoja, como antes.
    expect(carasDeFuentes("@font-face{font-family:X;src:local('Arial'),url(/a.woff2)}")).toBeNull();
    expect(carasDeFuentes('')).toBeNull();
  });

  it('sin Resource Timing se piden con el evento load, con prioridad baja; se aplican las dos juntas al pintar la ficha', async () => {
    vi.stubGlobal('PerformanceObserver', undefined);
    // eslint-disable-next-line no-new-func
    new Function(guion)();
    vi.advanceTimersByTime(100);
    expect(fetch).not.toHaveBeenCalled();
    window.dispatchEvent(new Event('load'));
    vi.advanceTimersByTime(1);
    expect(fetch.mock.calls).toEqual([['/fuentes/inter-es.woff2', { priority: 'low' }], ['/fuentes/manrope-es.woff2', { priority: 'low' }]]);
    await vaciar();
    expect(creadas).toHaveLength(0);
    document.body.innerHTML = '<div id="root"><main class="pg cu"><section class="u-h"><h1>x</h1></section><div class="u-b"></div></main></div>';
    await vaciar();
    vi.advanceTimersByTime(17);
    await vaciar();
    expect(creadas.map((c) => [c.familia, c.datos, c.descriptores])).toEqual([
      ['Inter', 'bytes de /fuentes/inter-es.woff2', { weight: '100 900', style: 'normal', display: 'swap' }],
      ['Manrope', 'bytes de /fuentes/manrope-es.woff2', { weight: '200 800', style: 'normal', display: 'swap' }],
    ]);
    expect(anadidas).toEqual(creadas);
    expect(document.querySelector('style#fuentes')).toBeNull();
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it('se piden en cuanto llega el código de la aplicación, no con el primer pintado', () => {
    let alObservar = null;
    vi.stubGlobal('PerformanceObserver', Object.assign(class {
      constructor(fn) { this.fn = fn; }
      observe(o) { if (o.type === 'resource') alObservar = this.fn; }
      disconnect() { alObservar = null; }
    }, { supportedEntryTypes: ['paint', 'resource'] }));
    // eslint-disable-next-line no-new-func
    new Function(guion)();
    const llega = (name) => alObservar({ getEntries: () => [{ name }] }, { disconnect() { alObservar = null; } });
    llega('https://edvanta.co/assets/index-JPJeY1OW.css');
    llega('https://edvanta.co/img/logo-edvanta.svg');
    vi.advanceTimersByTime(1);
    expect(fetch).not.toHaveBeenCalled();
    llega('https://edvanta.co/assets/index-D6grzImV.js');
    vi.advanceTimersByTime(1);
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it('con Resource Timing, el evento load no las pide: en una carga rápida llega antes del primer pintado', () => {
    vi.stubGlobal('PerformanceObserver', Object.assign(class {
      observe() {}
      disconnect() {}
    }, { supportedEntryTypes: ['paint', 'resource'] }));
    // eslint-disable-next-line no-new-func
    new Function(guion)();
    window.dispatchEvent(new Event('load'));
    vi.advanceTimersByTime(1);
    expect(fetch).not.toHaveBeenCalled();
  });

  it('si la descarga falla, se aplican como hoja (como antes)', async () => {
    fetch.mockImplementation(() => Promise.resolve({ ok: false, status: 404 }));
    vi.stubGlobal('PerformanceObserver', undefined);
    // eslint-disable-next-line no-new-func
    new Function(guion)();
    window.dispatchEvent(new Event('load'));
    vi.advanceTimersByTime(1);
    vi.advanceTimersByTime(8000);
    await vaciar();
    expect(anadidas).toHaveLength(0);
    expect(document.querySelectorAll('style#fuentes')).toHaveLength(1);
  });

  it('sin la ficha de React, a los 8 s, aunque no se hubieran pedido', async () => {
    // eslint-disable-next-line no-new-func
    new Function(guion)();
    vi.advanceTimersByTime(8000);
    await vaciar();
    expect(fetch).toHaveBeenCalledTimes(2);
    expect(anadidas).toHaveLength(2);
  });
});

describe('las hojas de la ficha se leen del build', () => {
  const codigo = (lista, deps) => `const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=${JSON.stringify(lista)})))=>i.map(i=>d[i]);`
    + `var x=(0,_.lazy)(()=>r(()=>import(\`./FichaDeCurso-AbCd1234.js\`),__vite__mapDeps([${deps}])));`;

  it('desde PaginaPublica, en su orden y solo las hojas', () => {
    const lista = ['assets/FichaDeCurso-AbCd1234.js', 'assets/index-AAAA1111.css', 'assets/x-1.js', 'assets/instituciones-BBBB2222.css', 'assets/edvanta-curso-CCCC3333.css', 'assets/BotonesDeCompra-DDDD4444.css'];
    const archivos = [
      // El archivo principal también importa la ficha, pero sin nombrar su propia hoja.
      { nombre: 'index-ZZZZ9999.js', codigo: codigo(lista, '0,2,3,4') },
      { nombre: 'PaginaPublica-YYYY8888.js', codigo: codigo(lista, '0,1,2,3,4,5') },
    ];
    expect(hojasDeLaFicha(archivos)).toEqual(HOJAS);
    expect(hojasDeLaFicha([archivos[0]])).toBeNull();
    expect(hojasDeLaFicha([])).toBeNull();
  });

  it('el estilo crítico de las fichas existe y trae el héroe', () => {
    const archivo = 'src/styles/critico/curso.css';
    expect(existsSync(archivo)).toBe(true);
    const css = readFileSync(archivo, 'utf8');
    for (const selector of ['.u-h', '.u-dw', '.u-d', '.u-mg', '.u-lk', '.ph', '.encabezado', '.ed-prose']) {
      expect(css, selector).toContain(selector);
    }
  });
});
