// Rediseño de las páginas de pacientes (dic-2026): lo que no se puede
// perder al cambiar el diseño: enlaces, anclas, precios, avisos y datos.
import { existsSync } from 'node:fs';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';
import ContigoHome from '../pages/contigo/ContigoHome.jsx';
import ContigoTiroides from '../pages/contigo/ContigoTiroides.jsx';
import ContigoPlanes from '../pages/contigo/ContigoPlanes.jsx';
import MiCuidado from '../pages/contigo/MiCuidado.jsx';
import FelizSinTiroides from '../pages/FelizSinTiroides.jsx';
import ComunidadesIndex from '../pages/ComunidadesIndex.jsx';
import BibliotecaSaludIndex from '../pages/BibliotecaSaludIndex.jsx';
import { CONTIGO_HERRAMIENTAS, CONTIGO_PLANES, CONTIGO_RUTAS_FUTURAS } from '../data/edvanta/contigo.js';
import { COMUNIDADES, META_COMUNIDADES } from '../data/comunidadesSalud.js';
import { BIBLIOTECA_SALUD, META_BIBLIOTECA } from '../data/salud/biblioteca.js';
import { ebooks } from '../data/fst.js';
import { rutaDeGuia } from '../data/guiasVenta.js';
import { FST_COMMUNITY_URL } from '../config/links.js';

const PAGINAS = {
  '/contigo': [ContigoHome, 'Tu salud merece un espacio que te acompañe'],
  '/contigo/tiroides': [ContigoTiroides, 'Tu tiroides, explicada con claridad'],
  '/contigo/planes': [ContigoPlanes, 'Educación, herramientas y acompañamiento por separado'],
  '/mi-cuidado': [MiCuidado, 'Tu espacio de cuidado'],
  '/feliz-sin-tiroides': [FelizSinTiroides, 'Únete a la comunidad de pacientes tiroideos más grande de habla hispana'],
  '/comunidades': [ComunidadesIndex, META_COMUNIDADES.h1],
  '/salud': [BibliotecaSaludIndex, META_BIBLIOTECA.h1],
};

function abrir(ruta) {
  const Pagina = PAGINAS[ruta.split(/[?#]/)[0]]?.[0] || MiCuidado;
  const { container } = render(
    <MemoryRouter initialEntries={[ruta]}>
      <AuthProvider><CartProvider><Pagina /></CartProvider></AuthProvider>
    </MemoryRouter>,
  );
  return container.querySelector('main');
}
const enlaces = (main) => [...main.querySelectorAll('a[href]')].map((a) => a.getAttribute('href'));

const fetchBase = global.fetch;
beforeEach(() => { global.fetch = vi.fn(() => Promise.reject(new Error('sin red'))); });
afterEach(() => { cleanup(); global.fetch = fetchBase; });

describe('todas las páginas de pacientes', () => {
  for (const [ruta, [, h1]] of Object.entries(PAGINAS)) {
    it(`${ruta}: un solo h1, títulos en orden, imágenes que existen y sin textos de maqueta`, () => {
      const main = abrir(ruta);
      const h1s = main.querySelectorAll('h1');
      expect(h1s).toHaveLength(1);
      expect(h1s[0].textContent.replace(/\s+/g, ' ')).toBe(h1);

      let previo = 1;
      for (const h of main.querySelectorAll('h1,h2,h3,h4')) {
        const nivel = Number(h.tagName[1]);
        expect(nivel - previo, h.textContent).toBeLessThanOrEqual(1);
        previo = nivel;
      }

      for (const img of main.querySelectorAll('img')) {
        expect(img.hasAttribute('alt'), img.src).toBe(true);
        if (img.closest('.pg')) expect(img.getAttribute('width') && img.getAttribute('height'), img.src).toBeTruthy();
        const archivos = [img.getAttribute('src'), ...(img.getAttribute('srcset') || '').split(',').map((x) => x.trim().split(' ')[0])].filter((x) => x?.startsWith('/'));
        for (const a of archivos) expect(existsSync(path.join(process.cwd(), 'public', a.split('?')[0])), a).toBe(true);
      }
      const hero = main.querySelector('img[fetchpriority="high"]');
      expect(hero.getAttribute('alt').length).toBeGreaterThan(20);
      expect(hero.getAttribute('loading')).toBe('eager');

      expect(main.textContent).not.toMatch(/Nombre Apellido|undefined|\[object/);
      expect(main.textContent).toMatch(/no (se comparten dosis|reemplaza|diagnostica|son consultorios|sustituye)/i);
      expect(enlaces(main).some((h) => /\.dc\.html/.test(h))).toBe(false);
    });
  }
});

describe('/contigo', () => {
  it('las cinco rutas en preparación llevan a su lista de interés', () => {
    const main = abrir('/contigo');
    const rutas = main.querySelector('#rutas');
    expect(CONTIGO_RUTAS_FUTURAS).toHaveLength(5);
    for (const r of CONTIGO_RUTAS_FUTURAS) {
      expect(enlaces(rutas)).toContain(`/contigo/${r.slug}/interes`);
    }
    expect(within(rutas).getAllByText('Avísame cuando abra')).toHaveLength(5);
    expect(enlaces(rutas)).toContain('/contigo/tiroides');
  });

  it('conserva las guías, lo gratis, la atención y la encuesta', () => {
    const main = abrir('/contigo');
    for (const id of ['guias', 'gratis', 'servicios', 'mi-cuidado', 'encuesta']) expect(main.querySelector(`#${id}`), id).toBeTruthy();
    expect(enlaces(main)).toEqual(expect.arrayContaining(['/recurso/levotiroxina', '/descargo-medico', '#guias', '#rutas']));
  });
});

describe('/contigo/tiroides', () => {
  it('elegir una herramienta cambia la vista de ejemplo y el enlace', () => {
    const main = abrir('/contigo/tiroides');
    const [primera, segunda] = CONTIGO_HERRAMIENTAS;
    const boton = within(main).getByRole('button', { name: new RegExp(segunda.titulo) });
    expect(enlaces(main)).toContain(primera.to);
    fireEvent.click(boton);
    expect(boton.getAttribute('aria-pressed')).toBe('true');
    expect(enlaces(main)).toContain(segunda.to);
    expect(main.querySelector('.ph2 > .on h3').textContent).toBe(segunda.titulo);
    expect(within(main).getByText('Vista de ejemplo')).toBeTruthy();
    expect(enlaces(main)).toEqual(expect.arrayContaining(['/fst-app', '/mi-cuidado', FST_COMMUNITY_URL, '/enfermedades/hipotiroidismo']));
  });
});

describe('/contigo/planes', () => {
  it('muestra las cinco propuestas con el precio y el estado de los datos', () => {
    const main = abrir('/contigo/planes');
    const tabla = main.querySelector('#planes');
    const filas = tabla.querySelectorAll('ul > li');
    expect(filas).toHaveLength(CONTIGO_PLANES.length);
    for (const p of CONTIGO_PLANES) {
      const fila = [...filas].find((li) => li.querySelector('h3').textContent === p.nombre);
      expect(fila, p.nombre).toBeTruthy();
      const cifra = p.precio.match(/^\$[\d.]+ COP/)?.[0] || p.precio;
      expect(fila.querySelector('.num').textContent).toContain(cifra);
      expect(fila.textContent).toContain(p.nota);
      expect(fila.querySelector('small').textContent).toBe(p.estado === 'disponible' ? 'Disponible' : 'En preparación');
      for (const x of p.incluye) expect(main.textContent).toContain(x);
    }
    expect(tabla.textContent).toMatch(/precios de prueba\. Hoy no se cobran/);
    expect(main.querySelector('#interes form')).toBeTruthy();
    expect(main.querySelector('#interes .pg form')).toBeNull();
  });
});

describe('/mi-cuidado', () => {
  it('lleva a las cuatro herramientas y conserva los estados sin abrir', () => {
    const main = abrir('/mi-cuidado');
    expect(enlaces(main)).toEqual(expect.arrayContaining([
      ...CONTIGO_HERRAMIENTAS.slice(0, 4).map((h) => h.to), '/fst-app', '/mi-cuidado/plan', '/mi-cuidado/suscripcion',
    ]));
    expect(main.textContent).toMatch(/Si tienes una urgencia, acude a un servicio de salud/);
  });
  it('/mi-cuidado/suscripcion mantiene el formulario y no anuncia cobros', () => {
    const main = abrir('/mi-cuidado/suscripcion');
    expect(main.querySelector('form')).toBeTruthy();
    expect(main.textContent).toMatch(/No hay cobros/);
  });
  it('/mi-cuidado/plan dice que aún no está disponible', () => {
    expect(abrir('/mi-cuidado/plan').textContent).toMatch(/Mi plan todavía no está disponible/);
  });
});

describe('/feliz-sin-tiroides', () => {
  it('conserva las anclas, todo el catálogo a la venta y no muestra precios', () => {
    const main = abrir('/feliz-sin-tiroides');
    for (const id of ['comunidad', 'ebooks', 'guia-gratis', 'atencion']) expect(main.querySelector(`#${id}`), id).toBeTruthy();
    const venta = ebooks.filter((e) => e.featured || e.checkoutUrl || e.hotmartUrl);
    const tarjetas = main.querySelectorAll('#ebooks .shg > a');
    expect(tarjetas).toHaveLength(venta.length);
    for (const e of venta) if (rutaDeGuia(e.id)) expect(enlaces(main)).toContain(rutaDeGuia(e.id));
    expect(main.querySelectorAll('#ebooks .shg > a:not([hidden])')).toHaveLength(4);
    fireEvent.click(within(main).getByRole('button', { name: /Ver todo el catálogo \(\d+\)/ }));
    expect(main.querySelectorAll('#ebooks .shg > a[hidden]')).toHaveLength(0);
    expect(main.querySelector('#ebooks').textContent).not.toMatch(/\$|USD|COP/);
    expect(main.querySelector('#guia-gratis form')).toBeTruthy();
    expect(enlaces(main).some((h) => h.startsWith('https://wa.me/573006332244'))).toBe(true);
  });
});

describe('/comunidades', () => {
  it('deja en la página todos los grupos con su inscripción y su WhatsApp', () => {
    const main = abrir('/comunidades');
    const hrefs = enlaces(main);
    for (const c of COMUNIDADES) expect(hrefs, c.slug).toEqual(expect.arrayContaining([c.ruta, `${c.ruta}#inscripcion`, c.entrar]));
    expect(main.querySelectorAll('#lista > .wrap > ul > li:not([hidden])')).toHaveLength(12);
    fireEvent.click(within(main).getByRole('button', { name: /Mostrar más/ }));
    expect(main.querySelectorAll('#lista > .wrap > ul > li:not([hidden])')).toHaveLength(COMUNIDADES.length);
    expect(within(main).getByText(`${COMUNIDADES.length} grupos de apoyo`)).toBeTruthy();
  });
  it('busca sin tildes y orienta cuando no hay grupo', () => {
    const main = abrir('/comunidades');
    const campo = within(main).getByRole('searchbox');
    fireEvent.change(campo, { target: { value: 'migrana' } });
    const vistos = [...main.querySelectorAll('#lista > .wrap > ul > li:not([hidden]) b')].map((b) => b.textContent);
    expect(vistos).toContain('Migraña');
    expect(vistos.length).toBeLessThan(COMUNIDADES.length);
    fireEvent.change(campo, { target: { value: 'zzzz' } });
    expect(screen.getByText('Aún no hay un grupo con ese nombre')).toBeTruthy();
  });
});

describe('/salud', () => {
  it('conserva los 200 enlaces, muestra 18 y filtra por colección y por texto', () => {
    const main = abrir('/salud');
    const visibles = () => [...main.querySelectorAll('#lista > .wrap > ul > li:not([hidden])')];
    const hrefs = enlaces(main);
    for (const a of BIBLIOTECA_SALUD) expect(hrefs).toContain(`/salud/${a.slug}`);
    expect(visibles()).toHaveLength(18);
    fireEvent.click(within(main).getByRole('button', { name: /Vitaminas y minerales/ }));
    fireEvent.click(within(main).getByRole('button', { name: /Mostrar más/ }));
    expect(visibles()).toHaveLength(BIBLIOTECA_SALUD.filter((a) => a.categoria === 'vitamina').length);
    fireEvent.click(within(main).getByRole('button', { name: 'Manzanilla' }));
    expect(visibles().some((li) => li.querySelector('a').getAttribute('href') === '/salud/manzanilla')).toBe(true);
    fireEvent.change(within(main).getByRole('searchbox'), { target: { value: 'zzzz' } });
    expect(visibles()).toHaveLength(0);
    expect(within(main).getByText('No encontramos ese tema')).toBeTruthy();
  });
});
