/**
 * Páginas de instituciones y de Edvanta (diseño de diciembre de 2026).
 * Comprueban lo que no puede perderse al cambiar el dibujo: un solo h1,
 * las anclas a las que otras páginas enlazan, la ficha SEO, y que los
 * formularios y la vacante sigan enviando a su API.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Instituciones from '../pages/edvanta/Instituciones';
import MarketingServicios from '../pages/edvanta/MarketingServicios';
import EmpresasTalento from '../pages/empresas/EmpresasTalento';
import Alianzas from '../pages/edvanta/Alianzas';
import SobreEdvanta from '../pages/edvanta/SobreEdvanta';
import Contacto from '../pages/edvanta/Contacto';
import PaqueteInstitucional from '../pages/edvanta/PaqueteInstitucional';
import { PAQUETES, paquetePorSlug } from '../data/edvanta/servicios';
import { SERVICIOS_MARKETING } from '../data/edvanta/marketing';
import { ALIANZAS, CONTACTO, SOBRE_EDVANTA } from '../data/edvanta/paginasInstitucionales';
import { ESCUELAS } from '../data/edvanta/escuelas';

vi.mock('../components/edvanta/SiteHeader', () => ({ default: () => null }));
vi.mock('../components/edvanta/SiteFooter', () => ({ default: () => null }));

const PUBLIC = join(__dirname, '..', '..', 'public');
const PAGINAS = [
  ['/instituciones', Instituciones, 'Capacitación farmacéutica para empresas e instituciones'],
  ['/empresas/marketing', MarketingServicios, 'Marketing y comunicación para empresas'],
  ['/empresas/recluta-talento-farmaceutico', EmpresasTalento, 'Recluta los mejores talentos para tu empresa'],
  ['/alianzas', Alianzas, ALIANZAS.titulo],
  ['/sobre-edvanta', SobreEdvanta, SOBRE_EDVANTA.titulo],
  ['/contacto', Contacto, CONTACTO.titulo],
];

let envios;
const abrir = (Pagina, ruta) => render(<MemoryRouter initialEntries={[ruta]}><Pagina /></MemoryRouter>);
const escribir = (raiz, nombre, value) => fireEvent.change(raiz.querySelector(`[name="${nombre}"]`), { target: { value } });

beforeEach(() => {
  envios = [];
  Element.prototype.scrollIntoView = vi.fn();
  vi.stubGlobal('fetch', vi.fn(async (url, op) => {
    if (op?.method === 'POST') {
      envios.push({ url: String(url), datos: JSON.parse(op.body) });
      return { ok: true, status: 201, json: async () => ({ ok: true }) };
    }
    return { ok: true, status: 200, json: async () => ({ data: [] }) };
  }));
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe('lo común a las seis páginas', () => {
  it.each(PAGINAS)('%s: un h1, títulos en orden, canónica y fotos con alt', (ruta, Pagina, h1) => {
    const { container } = abrir(Pagina, ruta);
    const titulos = [...container.querySelectorAll('h1')];
    expect(titulos).toHaveLength(1);
    expect(titulos[0].textContent).toBe(h1);
    const niveles = [...container.querySelectorAll('h1, h2, h3')].map((h) => Number(h.tagName[1]));
    niveles.forEach((n, i) => { if (i) expect(n - niveles[i - 1]).toBeLessThanOrEqual(1); });
    expect(document.head.querySelector('link[rel="canonical"]').href).toBe(`https://edvanta.co${ruta}`);

    const imagenes = [...container.querySelectorAll('main img')];
    imagenes.forEach((img) => {
      expect(img.getAttribute('alt'), img.src).toBeTruthy();
      expect(existsSync(join(PUBLIC, img.getAttribute('src'))), img.src).toBe(true);
      expect(img.getAttribute('width') && img.getAttribute('height'), img.src).toBeTruthy();
    });
    // Solo la foto del héroe tiene prioridad; las demás esperan.
    expect(imagenes.filter((i) => i.getAttribute('fetchpriority') === 'high')).toHaveLength(1);
    expect(imagenes.slice(1).every((i) => i.getAttribute('loading') === 'lazy')).toBe(true);
  });

  it.each(PAGINAS)('%s: cada enlace #ancla lleva a algo que existe', (ruta, Pagina) => {
    const { container } = abrir(Pagina, ruta);
    container.querySelectorAll('a[href^="#"]').forEach((a) => {
      expect(container.querySelector(a.getAttribute('href')), a.getAttribute('href')).toBeTruthy();
    });
  });

  it('las fotos nuevas son livianas', () => {
    const dir = join(PUBLIC, 'img/instituciones');
    readdirSync(dir).forEach((f) => expect(statSync(join(dir, f)).size, f).toBeLessThan(60 * 1024));
  });

  it('los formularios compartidos no quedan dentro de .pg, que les borra el borde', () => {
    PAGINAS.forEach(([ruta, Pagina]) => {
      const { container, unmount } = abrir(Pagina, ruta);
      expect(container.querySelector('.pg form'), ruta).toBeNull();
      unmount();
    });
  });
});

describe('/instituciones', () => {
  it('conserva las anclas a las que enlazan otras páginas', () => {
    const { container } = abrir(Instituciones, '/instituciones');
    ['oferta', 'paquetes', 'servicios', 'catalogo', 'areas', 'solicitar-propuesta', ...PAQUETES.map((p) => p.slug)]
      .forEach((id) => expect(container.querySelectorAll(`[id="${id}"]`), id).toHaveLength(1));
  });

  it('el selector abre un paquete a la vez y enlaza a su página', () => {
    const { container } = abrir(Instituciones, '/instituciones');
    const botones = [...container.querySelectorAll('.ix li > button')];
    expect(botones).toHaveLength(PAQUETES.length);
    fireEvent.click(screen.getByRole('button', { name: /Biblioteca Contigo Acceso institucional|Biblioteca ContigoAcceso institucional/ }));
    const abiertos = botones.filter((b) => b.getAttribute('aria-expanded') === 'true');
    expect(abiertos.map((b) => b.querySelector('b').textContent)).toEqual(['Biblioteca Contigo']);
    PAQUETES.forEach((p) => expect(container.querySelector(`a[href="/instituciones/paquetes/${p.slug}"]`), p.slug).toBeTruthy());
  });

  it('un enlace a #programa-a-pacientes llega con ese paquete abierto', () => {
    const { container } = abrir(Instituciones, '/instituciones#programa-a-pacientes');
    expect(container.querySelector('.ix button[aria-expanded="true"] b').textContent).toBe('Programa a pacientes');
  });

  it('Cotizar deja el paquete elegido en el formulario, que valida y envía', async () => {
    const { container } = abrir(Instituciones, '/instituciones');
    fireEvent.click(screen.getByRole('button', { name: 'Cotizar Biblioteca Contigo' }));
    const form = container.querySelector('#solicitar-propuesta form');
    expect(form.querySelector('[name="paquete"]').value).toBe('biblioteca-contigo');

    fireEvent.submit(form);
    expect(within(form).getByRole('alert').textContent).toMatch(/al menos un perfil/);
    expect(envios).toHaveLength(0);

    escribir(form, 'institucion', 'Institución de prueba');
    escribir(form, 'correo', 'a@b.co');
    fireEvent.click(form.querySelector('[data-perfiles] input'));
    fireEvent.submit(form);
    await waitFor(() => expect(screen.getByText('Recibimos tu solicitud')).toBeTruthy());
    expect(envios[0].url).toMatch(/\/api\/aula\/solicitudes$/);
    expect(envios[0].datos).toMatchObject({ tipo: 'propuesta', referencia: 'biblioteca-contigo', institucion: 'Institución de prueba' });
  });
});

describe('Programa a pacientes', () => {
  const p = paquetePorSlug('programa-a-pacientes');

  it('muestra niveles, recorrido, muestra y límites, y su formulario lo identifica', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/instituciones/paquetes/programa-a-pacientes']}>
        <Routes><Route path="/instituciones/paquetes/:slug" element={<PaqueteInstitucional />} /></Routes>
      </MemoryRouter>,
    );
    expect(container.querySelector('h1').textContent).toBe(p.heroTitle);
    ['niveles', 'recorrido', 'muestra', 'limites', 'solicitar-propuesta'].forEach((id) => expect(container.querySelector(`#${id}`), id).toBeTruthy());
    expect(container.querySelector('#muestra a').getAttribute('href')).toBe('/contigo/diabetes');
    expect(container.querySelector('form [name="paquete"]').value).toBe('programa-a-pacientes');
    expect(container.textContent).not.toMatch(/por participante/);
  });

  it('su formulario pregunta por pacientes, sin exigir perfiles de capacitación', async () => {
    const { container } = abrir(Instituciones, '/instituciones');
    fireEvent.click(screen.getByRole('button', { name: 'Cotizar Programa a pacientes' }));
    const form = container.querySelector('#solicitar-propuesta form');
    expect(form.querySelector('[data-perfiles]')).toBeNull();
    expect(within(form).getByLabelText(/Número aproximado de pacientes/)).toBeTruthy();
    escribir(form, 'institucion', 'Institución de prueba');
    escribir(form, 'correo', 'a@b.co');
    fireEvent.submit(form);
    await waitFor(() => expect(screen.getByText('Recibimos tu solicitud')).toBeTruthy());
    expect(envios[0].datos).toMatchObject({ referencia: 'programa-a-pacientes', areas: [], perfiles: [] });
  });

  it('solo ofrece el nivel educativo mientras no haya un prestador habilitado', () => {
    expect(p.niveles.filter((n) => n.estado === 'a_solicitud').map((n) => n.nombre)).toEqual(['Educación']);
    expect(p.notaNiveles).toMatch(/prestador de salud habilitado/);
  });

  it('la dirección antigua redirige en los dos servidores', () => {
    const raiz = join(__dirname, '..', '..');
    expect(readFileSync(join(raiz, 'nginx.conf'), 'utf8')).toMatch(/paquetes\/ruta-contigo \{ return 301 [^;]*programa-a-pacientes/);
    expect(readFileSync(join(raiz, 'amplify.jsonc'), 'utf8')).toMatch(/paquetes\/ruta-contigo": \{\s*"to": "\/instituciones\/paquetes\/programa-a-pacientes"/);
  });
});

describe('/empresas/marketing', () => {
  it('enlaza los seis servicios y su formulario envía el elegido', async () => {
    const { container } = abrir(MarketingServicios, '/empresas/marketing');
    SERVICIOS_MARKETING.forEach((s) => expect(container.querySelector(`#servicios a[href="/empresas/marketing/${s.slug}"]`), s.slug).toBeTruthy());
    const form = container.querySelector('#solicitar-propuesta form');
    escribir(form, 'paquete', 'comunicacion-cientifica');
    fireEvent.submit(form);
    await waitFor(() => expect(envios).toHaveLength(1));
    expect(envios[0].datos).toMatchObject({ tipo: 'propuesta', referencia: 'comunicacion-cientifica' });
  });
});

describe('/empresas/recluta-talento-farmaceutico', () => {
  it('«Publicar vacante gratis» abre el formulario, que pide lo mínimo y publica', async () => {
    const { container } = abrir(EmpresasTalento, '/empresas/recluta-talento-farmaceutico');
    expect(container.querySelector('#vacante form')).toBeNull();
    fireEvent.click(screen.getByRole('link', { name: 'Publicar vacante gratis' }));
    const form = container.querySelector('#vacante form');
    fireEvent.submit(form);
    expect(within(form).getByRole('status').textContent).toMatch(/al menos el cargo/);
    fireEvent.change(within(form).getByLabelText('Cargo *'), { target: { value: 'Regente' } });
    fireEvent.change(within(form).getByLabelText('Contacto *'), { target: { value: 'a@b.co' } });
    fireEvent.submit(form);
    await waitFor(() => expect(envios).toHaveLength(1));
    expect(envios[0].url).toMatch(/\/api\/community\/jobs$/);
    expect(envios[0].datos).toMatchObject({ cargo: 'Regente', contacto: 'a@b.co' });
  });

  it('el perfil de muestra se rotula como ejemplo y no usa un nombre inventado', () => {
    abrir(EmpresasTalento, '/empresas/recluta-talento-farmaceutico');
    const perfil = screen.getByRole('group', { name: 'Ejemplo de perfil en el directorio' });
    expect(within(perfil).getByText('Ejemplo')).toBeTruthy();
    expect(within(perfil).getByText('Nombre Apellido')).toBeTruthy();
  });
});

describe('Edvanta', () => {
  it('/contacto: canales, todos los atajos y el formulario', async () => {
    const { container } = abrir(Contacto, '/contacto');
    expect(container.querySelector('a[href="mailto:contacto@edvanta.co"]')).toBeTruthy();
    expect(screen.getByText('300 633 2244').closest('a').getAttribute('href')).toMatch(/573006332244/);
    CONTACTO.atajos.forEach((a) => expect(container.querySelector(`#atajos a[href="${a.to}"]`), a.to).toBeTruthy());
    const form = container.querySelector('#formulario form');
    escribir(form, 'mensaje', 'Hola');
    fireEvent.submit(form);
    await waitFor(() => expect(envios).toHaveLength(1));
    expect(envios[0].datos).toMatchObject({ tipo: 'contacto', referencia: 'contacto-general', mensaje: 'Hola' });
  });

  it('/alianzas y /sobre-edvanta dicen todo lo que está en los datos', () => {
    const alianzas = abrir(Alianzas, '/alianzas').container;
    [...ALIANZAS.paraQuien, ALIANZAS.condiciones, ALIANZAS.comoEmpezar, ...ALIANZAS.formas.map((f) => f.d), ...ALIANZAS.disponible.map((d) => d.desc)]
      .forEach((t) => expect(alianzas.textContent).toContain(t));
    cleanup();
    const sobre = abrir(SobreEdvanta, '/sobre-edvanta').container;
    [SOBRE_EDVANTA.lead, SOBRE_EDVANTA.autoraTexto, ...SOBRE_EDVANTA.principios.map((p) => p.d), ...ESCUELAS.map((e) => e.resumen)]
      .forEach((t) => expect(sobre.textContent).toContain(t));
  });

  it('no se cuelan emojis en las páginas', () => {
    ['edvanta/Instituciones', 'edvanta/MarketingServicios', 'empresas/EmpresasTalento', 'edvanta/Alianzas', 'edvanta/SobreEdvanta', 'edvanta/Contacto']
      .forEach((f) => expect(readFileSync(join(__dirname, `../pages/${f}.jsx`), 'utf8')).not.toMatch(/\p{Extended_Pictographic}/u));
  });
});
