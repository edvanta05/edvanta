import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// El código de la ficha no hace falta aquí: solo que se pida.
vi.mock('../pages/PaginaPublica', () => ({ default: () => null }));
vi.mock('../pages/FichaDeCurso', () => ({ default: () => null }));

const ORIGEN = 'https://edvanta.co';
const respuesta = (cuerpo, ok = true) => Promise.resolve({ ok, json: () => Promise.resolve(cuerpo) });
const enlace = (href, extra = {}) => Object.assign(document.createElement('a'), { href, ...extra });

let m;
beforeEach(async () => {
  vi.resetModules();
  globalThis.fetch = vi.fn(() => respuesta({ ok: true, data: { url: '/curso-de-bpm', titulo: 'BPM' }, relacionados: [] }));
  m = await import('../lib/precargaDeFichas.js');
});
afterEach(() => {
  vi.useRealTimers();
  document.body.innerHTML = '';
});

describe('qué enlaces son fichas', () => {
  it('la dirección pública /curso-de-…, sin consulta ni barra final', () => {
    expect(m.refDeEnlace(enlace('/curso-de-bpm'), ORIGEN)).toBe('curso-de-bpm');
    expect(m.refDeEnlace(enlace('/Curso-De-BPM/?utm_source=x#temario'), ORIGEN)).toBe('curso-de-bpm');
    expect(m.refDeEnlace(enlace('https://edvanta.co/curso-de-bpm'), ORIGEN)).toBe('curso-de-bpm');
  });
  it('no: otro sitio, otras rutas, pestaña nueva o descarga', () => {
    expect(m.refDeEnlace(enlace('https://otro.com/curso-de-bpm'), ORIGEN)).toBeNull();
    expect(m.refDeEnlace(enlace('/cursos'), ORIGEN)).toBeNull();
    expect(m.refDeEnlace(enlace('/curso/53'), ORIGEN)).toBeNull();
    expect(m.refDeEnlace(enlace('/aula/curso-de-bpm'), ORIGEN)).toBeNull();
    expect(m.refDeEnlace(enlace('/curso-de-bpm', { target: '_blank' }), ORIGEN)).toBeNull();
    const d = enlace('/curso-de-bpm'); d.setAttribute('download', '');
    expect(m.refDeEnlace(d, ORIGEN)).toBeNull();
    expect(m.refDeEnlace(null, ORIGEN)).toBeNull();
  });
});

describe('cuándo se pide por adelantado', () => {
  it('no con ahorro de datos ni en 2G', () => {
    expect(m.puedePrecargar({ connection: { saveData: true, effectiveType: '4g' } })).toBe(false);
    expect(m.puedePrecargar({ connection: { effectiveType: '2g' } })).toBe(false);
    expect(m.puedePrecargar({ connection: { effectiveType: 'slow-2g' } })).toBe(false);
  });
  it('sí en 3G, 4G o sin datos de la conexión', () => {
    expect(m.puedePrecargar({ connection: { effectiveType: '3g' } })).toBe(true);
    expect(m.puedePrecargar({ connection: { effectiveType: '4g', saveData: false } })).toBe(true);
    expect(m.puedePrecargar({})).toBe(true);
  });
});

describe('los datos pedidos por adelantado', () => {
  it('la ficha usa la misma respuesta, una sola vez', async () => {
    m.precargarFicha('curso-de-bpm');
    m.precargarFicha('curso-de-bpm');
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch.mock.calls[0][0]).toBe('/api/ficha/curso-de-bpm');
    const r = await m.tomarFicha('curso-de-bpm');
    expect(r.ok).toBe(true);
    expect(r.j.data.titulo).toBe('BPM');
    expect(fetch).toHaveBeenCalledTimes(1);
    // Ya gastada: abrirla otra vez la pide de nuevo.
    await m.tomarFicha('curso-de-bpm');
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it('ya llegados, se pueden pintar sin esperar; antes no', async () => {
    m.precargarFicha('curso-de-bpm');
    expect(m.fichaYaPedida('curso-de-bpm')).toBeNull();
    await new Promise((r) => setTimeout(r, 0));
    expect(m.fichaYaPedida('curso-de-bpm')?.data.titulo).toBe('BPM');
  });

  it('una respuesta con error no se pinta como ficha', async () => {
    fetch.mockImplementationOnce(() => respuesta({ ok: false, error: 'No encontramos este curso.' }, false));
    m.precargarFicha('curso-de-nada');
    const r = await m.tomarFicha('curso-de-nada');
    expect(r.ok).toBe(false);
    expect(m.fichaYaPedida('curso-de-nada')).toBeNull();
  });

  it('valen un minuto', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    m.precargarFicha('curso-de-bpm');
    vi.setSystemTime(Date.now() + 61_000);
    await m.tomarFicha('curso-de-bpm');
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it('sin red no queda nada guardado', async () => {
    fetch.mockImplementationOnce(() => Promise.reject(new TypeError('sin red')));
    m.precargarFicha('curso-de-bpm');
    await new Promise((r) => setTimeout(r, 0));
    await m.tomarFicha('curso-de-bpm');
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});

describe('en la página', () => {
  // Lo que se decide después de mirar la lista de cursos en vivo (import dinámico).
  const esperar = async () => { await import('../data/edvanta/productos'); await new Promise((r) => setTimeout(r, 0)); };

  it('al pasar el puntero o tocar un enlace a una ficha se piden sus datos', async () => {
    const quitar = m.instalarPrecargaDeFichas(document);
    document.body.innerHTML = '<a href="/curso-de-bpm"><span>BPM</span></a><a href="/cursos">Todos</a>';
    document.querySelector('a[href="/cursos"]').dispatchEvent(new Event('pointerover', { bubbles: true }));
    document.querySelector('span').dispatchEvent(new Event('touchstart', { bubbles: true }));
    await vi.waitFor(() => expect(fetch).toHaveBeenCalledTimes(1));
    expect(fetch.mock.calls[0][0]).toBe('/api/ficha/curso-de-bpm');
    await esperar();
    expect(fetch).toHaveBeenCalledTimes(1);
    quitar();
  });

  it('el curso en vivo tiene dirección /curso-… pero no es una ficha', async () => {
    const quitar = m.instalarPrecargaDeFichas(document);
    document.body.innerHTML = '<a href="/curso-de-operacion-segura-del-servicio-farmaceutico">En vivo</a>';
    document.querySelector('a').dispatchEvent(new Event('focusin', { bubbles: true }));
    await esperar(); await esperar();
    expect(fetch).not.toHaveBeenCalled();
    quitar();
  });

  it('los enlaces a la vista se miran solo 3 s después de que la ruta pintó lo suyo', () => {
    vi.useFakeTimers();
    const observados = [];
    vi.stubGlobal('IntersectionObserver', class {
      observe(a) { observados.push(a.getAttribute('href')); }
      disconnect() {}
    });
    try {
      document.body.innerHTML = '<a href="/curso-de-bpm">BPM</a><a href="/cursos">Todos</a>';
      const quitar = m.instalarPrecargaDeFichas(document);
      // Cargada la página pero con el HTML de respaldo: todavía no.
      vi.advanceTimersByTime(10_000);
      expect(observados).toEqual([]);
      m.avisarRutaLista();
      vi.advanceTimersByTime(m.ESPERA_TRAS_PINTAR_MS - 1);
      expect(observados).toEqual([]);
      // Después, cuando el navegador está libre (sin requestIdleCallback, 1,5 s).
      vi.advanceTimersByTime(1 + 1500);
      expect(observados).toEqual(['/curso-de-bpm']);
      quitar();
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('con ahorro de datos no se escucha nada', async () => {
    const antes = Object.getOwnPropertyDescriptor(navigator, 'connection');
    Object.defineProperty(navigator, 'connection', { configurable: true, value: { saveData: true } });
    try {
      m.instalarPrecargaDeFichas(document);
      document.body.innerHTML = '<a href="/curso-de-bpm">BPM</a>';
      document.querySelector('a').dispatchEvent(new Event('pointerover', { bubbles: true }));
      await esperar(); await esperar();
      expect(fetch).not.toHaveBeenCalled();
    } finally {
      if (antes) Object.defineProperty(navigator, 'connection', antes); else delete navigator.connection;
    }
  });
});
