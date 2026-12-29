import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { __analitica, iniciarAnalitica, registrarEvento, registrarPagina } from '../lib/analitica';
import { rememberLeadEmail } from '../lib/leadIdentity';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const fetchFalso = vi.fn(() => Promise.resolve({ ok: true }));
const lotes = () => fetchFalso.mock.calls.map(([url, init]) => ({ url, ...JSON.parse(init.body) }));
const ir = (ruta) => window.history.pushState({}, '', ruta);

describe('rastreador propio del sitio', () => {
  beforeAll(() => {
    vi.useFakeTimers();
    globalThis.fetch = fetchFalso;
    iniciarAnalitica({ forzar: true });
  });
  afterAll(() => { vi.useRealTimers(); });
  beforeEach(() => {
    __analitica.enviar();
    fetchFalso.mockClear();
    Object.assign(__analitica.estado, { cola: [], pagina: null, pendiente: null, primeraCarga: true });
    localStorage.clear();
    sessionStorage.clear();
    ir('/');
  });

  it('sin permiso cuenta la visita sin identificador ni correo', () => {
    ir('/cursos?utm_source=brevo&utm_medium=email&utm_campaign=enero');
    registrarPagina('/cursos');
    vi.advanceTimersByTime(1000);
    registrarEvento('WhatsApp Click', { origen: 'flotante' });
    __analitica.enviar();
    const [lote] = lotes();
    expect(lote.url).toBe('/api/aula/analitica/eventos');
    expect(lote).toMatchObject({ p: false, v: null, o: { utm_source: 'brevo', utm_medium: 'email', utm_campaign: 'enero' } });
    expect(lote.id).toBeUndefined();
    expect(lote.s).toMatch(UUID);
    expect(lote.e.map((e) => [e.t, e.r])).toEqual([['pagina', '/cursos'], ['whatsapp_click', '/cursos']]);
    expect(localStorage.getItem('edv_visitante_v1')).toBeNull();
    expect(sessionStorage.getItem('edv_sesion_v1')).toContain(lote.s);
  });

  it('con permiso une la navegación al correo que dejó en un formulario', () => {
    localStorage.setItem('edvanta_analytics_consent', 'granted');
    registrarPagina('/empresas');
    vi.advanceTimersByTime(1000);
    rememberLeadEmail('  Ana@Correo.CO ');
    __analitica.enviar();
    const [lote] = lotes();
    expect(lote.p).toBe(true);
    expect(lote.v).toMatch(UUID);
    expect(lote.id).toEqual({ correo: 'ana@correo.co' });
    expect(lote.e.map((e) => e.t)).toEqual(['pagina', 'identificado']);
    expect(JSON.parse(localStorage.getItem('edv_visitante_v1')).id).toBe(lote.v);
  });

  it('no mide la administración ni la docencia', () => {
    registrarPagina('/aula/admin/analitica');
    vi.advanceTimersByTime(1000);
    ir('/aula/docente');
    registrarEvento('clic', {});
    __analitica.enviar();
    expect(fetchFalso).not.toHaveBeenCalled();
  });

  it('recoge los eventos de trackEvent y los clics que dicen algo', () => {
    window.dispatchEvent(new CustomEvent('edvanta:analytics', { detail: { event: 'catalogo_click', curso: 'farmacologia', page_path: '/cursos' } }));
    const enlace = (href, texto) => {
      const a = document.createElement('a');
      a.href = href;
      a.textContent = texto;
      a.addEventListener('click', (ev) => ev.preventDefault());
      document.body.appendChild(a);
      a.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      a.remove();
    };
    enlace('https://www.hotmart.com/producto', 'Comprar');
    enlace('mailto:hola@edvanta.co', 'Escríbenos');
    enlace('/descargas/guia.pdf', 'Descargar guía');
    enlace('https://edvanta.co/cursos', 'Interno');
    __analitica.enviar();
    const e = lotes().flatMap((l) => l.e);
    expect(e.map((x) => [x.t, x.d])).toEqual([
      ['catalogo_click', { curso: 'farmacologia' }],
      ['clic_externo', { destino: 'hotmart.com', texto: 'Comprar' }],
      ['correo_click', { texto: 'Escríbenos' }],
      ['descarga', { archivo: 'guia.pdf', destino: '/descargas/guia.pdf' }],
    ]);
  });

  it('cambiar el permiso empieza otra visita y borra el identificador al retirarlo', () => {
    localStorage.setItem('edvanta_analytics_consent', 'granted');
    registrarEvento('primero', {});
    __analitica.enviar();
    const antes = lotes()[0];
    localStorage.setItem('edvanta_analytics_consent', 'denied');
    window.dispatchEvent(new CustomEvent('edvanta:consentimiento'));
    registrarEvento('segundo', {});
    __analitica.enviar();
    const despues = lotes()[1];
    expect(despues.s).not.toBe(antes.s);
    expect(despues).toMatchObject({ p: false, v: null });
    expect(localStorage.getItem('edv_visitante_v1')).toBeNull();
  });

  it('manda en tandas: cada 5 segundos o al juntar 25 eventos', () => {
    registrarEvento('uno', {});
    expect(fetchFalso).not.toHaveBeenCalled();
    vi.advanceTimersByTime(5000);
    expect(fetchFalso).toHaveBeenCalledTimes(1);
    for (let i = 0; i < 25; i += 1) registrarEvento(`evento_${i}`, {});
    expect(fetchFalso).toHaveBeenCalledTimes(2);
    expect(lotes()[1].e).toHaveLength(25);
  });
});
