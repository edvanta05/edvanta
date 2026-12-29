/**
 * Cada texto que Studio deja cambiar se ve de verdad en su página: se marca
 * cada hoja editable, se publica (respuesta simulada de /api/contenido) y se
 * busca la marca en la página pintada o en su <head>.
 */
import { cleanup, render, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { CartProvider } from '../context/CartContext';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { hojasDeFicha } from '../../api/lib/estudio/ficha.js';
import { cambiosDeFicha } from '../../api/lib/aula/studio/contenidos.js';
import { ponerRuta } from '../../api/lib/estudio/rutas.js';
import { fichasDe, textosDeRuta } from '../studio/catalogo/fichas.js';
import { olvidarContenido } from '../lib/contenidoStudio';
import ComunidadDetalle from '../pages/ComunidadDetalle';
import HerramientaLandingPage from '../pages/HerramientaLandingPage';
import GuiaVenta from '../pages/GuiaVenta';
import CasoClinicoPagina from '../pages/CasoClinicoPagina';
import EnfermedadPage from '../pages/EnfermedadPage';
import MedicamentoFicha from '../pages/MedicamentoFicha';
import BibliotecaSaludArticulo from '../pages/BibliotecaSaludArticulo';
import RutaProfesionalPage from '../pages/RutaProfesionalPage';
import PaqueteInstitucional from '../pages/edvanta/PaqueteInstitucional';
import CapacitacionArea from '../pages/edvanta/CapacitacionArea';
import VisitaMedica from '../pages/edvanta/VisitaMedica';
import Escuela from '../pages/edvanta/Escuela';
import MarketingServicio from '../pages/edvanta/MarketingServicio';
import MarketingPrograma from '../pages/edvanta/MarketingPrograma';
import MarketingEscuela from '../pages/edvanta/MarketingEscuela';
import PaginaEditorial from '../pages/edvanta/PaginaEditorial';
import AulaDeHerramientas from '../pages/contigo/AulaDeHerramientas';
import ContigoAltoCosto from '../pages/contigo/ContigoAltoCosto';
import EbookVenta from '../pages/ebooks/EbookVenta';

vi.mock('../components/edvanta/SiteHeader', () => ({ default: () => null }));
vi.mock('../components/edvanta/SiteFooter', () => ({ default: () => null }));

// categoría → [ruta del sitio, página]
const PAGINAS = {
  'Comunidades de pacientes': ['/comunidades/:slug', ComunidadDetalle],
  Herramientas: ['/herramientas/:slug', HerramientaLandingPage],
  'Guías de venta': ['/guia/:slug', GuiaVenta],
  Ebooks: ['/ebooks/:slug', EbookVenta],
  'Casos clínicos': ['/casos-clinicos/:slug', CasoClinicoPagina],
  Enfermedades: ['/enfermedades/:slug', EnfermedadPage],
  'Fichas de medicamentos': ['/medicamentos/:slug', MedicamentoFicha],
  'Biblioteca de salud': ['/salud/:slug', BibliotecaSaludArticulo],
  'Rutas de cuidado': ['/mi-cuidado/ruta/:ruta', AulaDeHerramientas],
  Programas: ['/contigo/alto-costo', ContigoAltoCosto],
  Paquetes: ['/instituciones/paquetes/:slug', PaqueteInstitucional],
  'Áreas de capacitación': ['/empresas/:slug', CapacitacionArea],
  'Visita médica': ['/instituciones/visitadores-medicos', VisitaMedica],
  Escuelas: ['/escuelas/:slug', Escuela],
  Servicios: ['/empresas/marketing/:servicio', MarketingServicio],
  'Programas propuestos': ['/escuelas/marketing-y-comunicacion-farmaceutica/programas/:slug', MarketingPrograma],
  Escuela: ['/escuelas/marketing-y-comunicacion-farmaceutica', MarketingEscuela],
  'Políticas editoriales': ['/:slug', PaginaEditorial],
};
// Las preguntas del caso salen al empezarlo, no en la portada.
const ALTERNAS = { 'Casos clínicos': /^(preguntas|claves)\b/ };

const letras = (n) => { let s = ''; do { s = String.fromCharCode(97 + (n % 26)) + s; n = Math.floor(n / 26); } while (n); return s; };
let respuesta;
let ruta;
beforeEach(() => {
  olvidarContenido();
  Element.prototype.scrollIntoView = vi.fn();
  window.matchMedia ??= () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
  vi.stubGlobal('IntersectionObserver', class { observe() {} unobserve() {} disconnect() {} });
  vi.stubGlobal('fetch', vi.fn(async (url) => {
    const u = String(url);
    if (u.includes('/api/learning-paths/')) return { ok: true, status: 200, json: async () => ({ data: ruta }) };
    if (u.includes('/api/contenido/')) return { ok: true, status: 200, json: async () => ({ contenido: respuesta }) };
    return { ok: true, status: 200, json: async () => ({ data: [], courses: [], cursos: [] }), text: async () => '' };
  }));
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); document.head.innerHTML = ''; });

async function probar(ficha, [camino, Pagina], alternas) {
  const { datos } = await ficha.cargar();
  const hojas = hojasDeFicha(datos).filter((h) => h.clase === 'texto' && h.texto.trim());
  let nuevo = datos;
  hojas.forEach((h, i) => { nuevo = ponerRuta(nuevo, h.ruta, `${h.texto} zq${letras(i)}q`); });
  respuesta = { tipo: ficha.tipo, formato: 'ficha', slug: ficha.slug, ruta: ficha.ruta, seo: {}, cambios: cambiosDeFicha(datos, nuevo), publicadoEn: '2026-12-28T00:00:00Z' };
  const r = render(<CartProvider><MemoryRouter initialEntries={[ficha.ruta]}><Routes><Route path={camino} element={<Pagina slug={camino === '/:slug' ? ficha.slug : undefined} />} /></Routes></MemoryRouter></CartProvider>);
  const buscar = () => {
    const html = document.documentElement.outerHTML;
    return [...new Set(hojas.filter((h, i) => !html.includes(`zq${letras(i)}q`) && !alternas?.test(h.ruta)).map((h) => h.ruta.replace(/\.\d+/g, '[]')))];
  };
  await waitFor(() => expect(document.documentElement.outerHTML).toMatch(/zq[a-z]+q/), { timeout: 5000 });
  // El título y la descripción se escriben en un efecto, un instante después del
  // cuerpo: con el equipo ocupado, mirar una sola vez daba un faltante falso.
  await waitFor(() => expect(buscar()).toEqual([]), { timeout: 2000 }).catch(() => {});
  const faltan = buscar();
  r.unmount();
  return faltan;
}

describe('los textos de Studio se ven en su página', () => {
  for (const tipo of ['comunidad', 'herramienta', 'guia', 'caso_clinico', 'contigo', 'institucion', 'escuela', 'marketing', 'landing']) {
    it(tipo, async () => {
      const fichas = await fichasDe(tipo);
      const salida = {};
      for (const categoria of new Set(fichas.map((f) => f.categoria))) {
        const grupo = fichas.filter((f) => f.categoria === categoria);
        for (const f of [grupo[0], grupo[Math.floor(grupo.length / 2)], grupo.at(-1)]) {
          const faltan = await probar(f, PAGINAS[categoria], ALTERNAS[categoria]);
          if (faltan.length) salida[f.ruta] = faltan;
        }
      }
      expect(salida).toEqual({});
    }, 60000);
  }

  it('ruta de aprendizaje', async () => {
    ruta = { slug: 'datos', name: 'Ruta de datos', summary: 'Resumen', audience: 'Para quien analiza', outcomes: ['Leer un tablero'], level: 'foundation', career: { name: 'Datos', slug: 'datos' }, steps: [{ id: 1, step_order: 1, title: 'Primer paso', description: 'Qué se hace', step_type: 'learning', courses: [] }] };
    const ficha = { tipo: 'ruta', slug: 'rutas/datos', ruta: '/rutas/datos', cargar: async () => ({ datos: textosDeRuta(ruta) }) };
    expect(await probar(ficha, ['/rutas/:slug', RutaProfesionalPage])).toEqual([]);
  });
});
