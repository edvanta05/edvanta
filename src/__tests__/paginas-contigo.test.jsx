// Subpáginas de Edvanta Contigo con el diseño nuevo (dic-2026): lo que
// no se puede perder al cambiar el diseño (títulos, enlaces, formularios,
// avisos) y lo que cuida la velocidad (héroes sin foto, listas que cargan
// después, contigo.css fuera de la carga de todo el sitio).
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';
import ContigoHome from '../pages/contigo/ContigoHome.jsx';
import ContigoRutas from '../pages/contigo/ContigoRutas.jsx';
import ContigoAltoCosto from '../pages/contigo/ContigoAltoCosto.jsx';
import ContigoAltoCostoDatos from '../pages/contigo/ContigoAltoCostoDatos.jsx';
import ContigoGuias from '../pages/contigo/ContigoGuias.jsx';
import ContigoInteres from '../pages/contigo/ContigoInteres.jsx';
import ContigoProfesionales from '../pages/contigo/ContigoProfesionales.jsx';
import ContigoPerfil from '../pages/contigo/ContigoPerfil.jsx';
import ContigoReservar from '../pages/contigo/ContigoReservar.jsx';
import ContigoRedProfesional from '../pages/contigo/ContigoRedProfesional.jsx';
import ContigoEnPreparacion from '../pages/contigo/ContigoEnPreparacion.jsx';
import { CONTIGO_PLANES, CONTIGO_RUTAS_FUTURAS, RED_PROFESIONAL } from '../data/edvanta/contigo.js';
import { ARTICULOS_CONDICIONES } from '../data/articulosCondiciones.js';
import { ARTICULOS_ALTO_COSTO } from '../data/articulosAltoCosto.js';

const PAGINAS = [
  ['/contigo/rutas', '/contigo/rutas', ContigoRutas, 'Una condición puede necesitar más de una ruta'],
  ['/contigo/alto-costo', '/contigo/alto-costo', ContigoAltoCosto, 'Si tu tratamiento es de alto costo, no tienes que entenderlo solo'],
  ['/contigo/alto-costo/mis-datos', '/contigo/alto-costo/mis-datos', ContigoAltoCostoDatos, 'Mis datos y autorizaciones'],
  ['/contigo/tiroides/guias', '/contigo/tiroides/guias', ContigoGuias, 'Recursos para leer en casa y llevar a la consulta'],
  ['/contigo/diabetes/interes', '/contigo/:ruta/interes', ContigoInteres, 'Diabetes: una ruta en preparación'],
  ['/contigo/profesionales', '/contigo/profesionales', ContigoProfesionales, 'Acompañamiento con profesionales verificados'],
  ['/contigo/profesionales/alguien', '/contigo/profesionales/:slug', ContigoPerfil, 'Este perfil todavía no está publicado'],
  ['/contigo/servicios/consulta-farmaceutica/reservar', '/contigo/servicios/:slug/reservar', ContigoReservar, 'Consulta farmacéutica individual'],
  ['/contigo/red-profesional', '/contigo/red-profesional', ContigoRedProfesional, 'Una red que empieza por verificar, no por publicar'],
  ['/contigo/red-profesional/postulacion', '/contigo/red-profesional/postulacion', ContigoRedProfesional, 'Enviar mi solicitud de vinculación'],
];

function abrir(ruta, patron, Pagina, props = {}) {
  const { container } = render(
    <MemoryRouter initialEntries={[ruta]}>
      <AuthProvider><CartProvider>
        <Routes><Route path={patron} element={<Pagina {...props} />} /></Routes>
      </CartProvider></AuthProvider>
    </MemoryRouter>,
  );
  return container.querySelector('main');
}
const enlaces = (raiz) => [...raiz.querySelectorAll('a[href]')].map((a) => a.getAttribute('href'));

const fetchBase = global.fetch;
beforeEach(() => { global.fetch = vi.fn(() => Promise.reject(new Error('sin red'))); });
afterEach(() => { cleanup(); global.fetch = fetchBase; });

describe('subpáginas de Contigo con el diseño nuevo', () => {
  for (const [ruta, patron, Pagina, h1] of PAGINAS) {
    it(`${ruta}: diseño nuevo, un solo h1, títulos en orden e imágenes que existen`, () => {
      const main = abrir(ruta, patron, Pagina);
      expect(main.querySelector('.pg.pc'), 'contenedor del diseño').toBeTruthy();
      // Nada de las piezas anteriores (contigo.css ya no se carga en el sitio).
      expect(main.querySelector('[class*="contigo-"]')).toBeNull();

      const h1s = main.querySelectorAll('h1');
      expect(h1s).toHaveLength(1);
      expect(h1s[0].textContent.replace(/\s+/g, ' ').trim()).toBe(h1);

      let previo = 1;
      for (const h of main.querySelectorAll('h1,h2,h3,h4')) {
        const nivel = Number(h.tagName[1]);
        expect(nivel - previo, h.textContent).toBeLessThanOrEqual(1);
        previo = nivel;
      }

      for (const img of main.querySelectorAll('img')) {
        expect(img.hasAttribute('alt'), img.src).toBe(true);
        expect(img.getAttribute('width') && img.getAttribute('height'), img.src).toBeTruthy();
        const archivos = [img.getAttribute('src'), ...(img.getAttribute('srcset') || '').split(',').map((x) => x.trim().split(' ')[0])].filter((x) => x?.startsWith('/'));
        for (const a of archivos) expect(existsSync(path.join(process.cwd(), 'public', a)), a).toBe(true);
        // Solo la foto del héroe se pide de inmediato.
        if (img.getAttribute('fetchpriority') !== 'high') expect(img.getAttribute('loading'), img.src).toBe('lazy');
      }
      expect(main.textContent).not.toMatch(/undefined|\[object|Nombre Apellido/);
    });
  }
});

describe('/contigo/rutas', () => {
  it('las cinco rutas en preparación llevan a su lista de interés y la abierta a tiroides', () => {
    const main = abrir('/contigo/rutas', '/contigo/rutas', ContigoRutas);
    const futuras = main.querySelector('#en-preparacion');
    for (const r of CONTIGO_RUTAS_FUTURAS) expect(enlaces(futuras)).toContain(`/contigo/${r.slug}/interes`);
    expect(enlaces(futuras)).not.toContain('/contigo/rutas');
    expect(enlaces(main)).toEqual(expect.arrayContaining(['/contigo/tiroides', '/contigo/alto-costo', '/contigo']));
    expect(main.textContent).toMatch(/no es una consulta médica/);
  });
});

describe('/contigo/alto-costo', () => {
  it('foto del héroe liviana en el celular y registro que no envía si la API no está activa', () => {
    const main = abrir('/contigo/alto-costo', '/contigo/alto-costo', ContigoAltoCosto);
    const foto = main.querySelector('img[fetchpriority="high"]');
    expect(foto.getAttribute('loading')).toBe('eager');
    expect(foto.getAttribute('srcset')).toMatch(/-600\.webp 600w/);
    const registro = main.querySelector('#registro');
    expect(registro.closest('.pg'), 'el formulario va fuera de .pg').toBeNull();
    expect(within(registro).getByRole('button', { name: /Registrarme en Contigo Alto Costo/ }).disabled).toBe(true);
    expect(enlaces(main)).toEqual(expect.arrayContaining(['#registro', '/privacidad']));
  });

  it('las guías y las fichas llegan después de la página, con su número', async () => {
    const main = abrir('/contigo/alto-costo', '/contigo/alto-costo', ContigoAltoCosto);
    await waitFor(() => expect(main.querySelectorAll('#fichas li')).toHaveLength(ARTICULOS_ALTO_COSTO.length));
    expect(main.querySelectorAll('#medicamentos li')).toHaveLength(ARTICULOS_CONDICIONES.length);
    expect(main.textContent).toContain(`Son ${ARTICULOS_ALTO_COSTO.length} fichas`);
    expect(enlaces(main)).toContain(`/articulos/${ARTICULOS_CONDICIONES[0].slug}`);
    expect(main.querySelector('#medicamentos ul').getAttribute('aria-busy')).toBe('false');
  });

  it('la página no importa los datos de artículos al cargar', () => {
    const fuente = readFileSync(path.join(process.cwd(), 'src/pages/contigo/ContigoAltoCosto.jsx'), 'utf8');
    expect(fuente).not.toMatch(/^import .*articulos(AltoCosto|Condiciones)/m);
    expect(fuente).toMatch(/import\('\.\.\/\.\.\/data\/articulosAltoCosto'\)/);
  });
});

describe('/contigo/alto-costo/mis-datos', () => {
  it('muestra lo guardado, las autorizaciones y la supresión', async () => {
    global.fetch = vi.fn(() => Promise.resolve({
      ok: true,
      json: () => Promise.resolve({
        ok: true,
        datos: { nombre: 'Ana', email: 'ana@ejemplo.co', rol: 'paciente', autorizaciones: { datos_personales: true, contenido: true } },
      }),
    }));
    const main = abrir('/contigo/alto-costo/mis-datos?t=abc', '/contigo/alto-costo/mis-datos', ContigoAltoCostoDatos);
    await waitFor(() => expect(main.querySelector('.pc-dl')).toBeTruthy());
    expect(main.querySelector('.pc-dl').textContent).toContain('Ana');
    const caja = main.querySelector('.pc-form__caja');
    expect(caja.closest('.pg')).toBeNull();
    expect(within(caja).getAllByRole('checkbox').length).toBeGreaterThan(0);
    expect(within(caja).getByRole('button', { name: 'Guardar cambios' })).toBeTruthy();
    expect(within(caja).getByRole('button', { name: /Eliminar todos mis datos/ })).toBeTruthy();
  });

  it('un enlace inválido se avisa', async () => {
    const main = abrir('/contigo/alto-costo/mis-datos?t=x', '/contigo/alto-costo/mis-datos', ContigoAltoCostoDatos);
    await waitFor(() => expect(within(main).getByRole('alert')).toBeTruthy());
  });
});

describe('formularios de interés y postulación', () => {
  it('/contigo/:ruta/interes conserva el formulario de novedades fuera de .pg', () => {
    const main = abrir('/contigo/diabetes/interes', '/contigo/:ruta/interes', ContigoInteres);
    const novedades = main.querySelector('#novedades');
    expect(novedades.querySelector('form')).toBeTruthy();
    expect(novedades.querySelector('form').closest('.pg')).toBeNull();
    expect(enlaces(main)).toEqual(expect.arrayContaining(['#novedades', '/contigo/rutas', '/contigo/tiroides']));
    expect(main.textContent).toMatch(/no reserva un cupo ni genera un cobro/);
  });

  it('/contigo/servicios/:slug/reservar dice que el precio es de ejemplo y recoge interés', () => {
    const main = abrir('/contigo/servicios/consulta-farmaceutica/reservar', '/contigo/servicios/:slug/reservar', ContigoReservar);
    expect(main.textContent).toMatch(/precio de ejemplo, no un cobro activo/);
    expect(main.querySelector('#interes form')).toBeTruthy();
    expect(screen.getByText('No incluye')).toBeTruthy();
  });

  it('/contigo/red-profesional muestra los pasos y la postulación su formulario', () => {
    let main = abrir('/contigo/red-profesional', '/contigo/red-profesional', ContigoRedProfesional);
    expect(main.querySelectorAll('.pc-pasos li')).toHaveLength(RED_PROFESIONAL.pasos.length);
    expect(enlaces(main)).toContain('/contigo/red-profesional/postulacion');
    cleanup();
    main = abrir('/contigo/red-profesional/postulacion', '/contigo/red-profesional/postulacion', ContigoRedProfesional);
    expect(main.querySelector('#solicitud form')).toBeTruthy();
    expect(main.textContent).toMatch(/no habilita atención automáticamente/);
  });
});

describe('espacios en preparación', () => {
  it('/operacion/contigo ya no se cae y pone su título', () => {
    const main = abrir('/operacion/contigo', '/operacion/contigo', ContigoEnPreparacion, {
      titulo: 'Operación de Edvanta Contigo',
      descripcion: 'La gestión de contenidos, cupos, pagos y permisos se habilitará con la operación del piloto.',
      breadcrumb: [{ label: 'Operación' }],
    });
    expect(main.querySelector('h1').textContent).toBe('Operación de Edvanta Contigo');
    expect(document.title).toContain('Operación de Edvanta Contigo');
    expect(main.textContent).toMatch(/No mostramos pacientes, citas/);
  });
});

describe('/contigo: paneles de atención, herramientas y planes', () => {
  it('cada panel abre su contenido con el diseño nuevo y los mismos enlaces', () => {
    const main = abrir('/contigo', '/contigo', ContigoHome);
    const servicios = main.querySelector('#servicios');
    fireEvent.click(within(servicios).getByRole('button', { name: /Planes/ }));
    let panel = within(servicios).getByRole('region');
    expect(panel.querySelector('.pg.pc')).toBeTruthy();
    for (const p of CONTIGO_PLANES.slice(0, 3)) expect(enlaces(panel)).toContain(p.cta.to);
    expect(enlaces(panel)).toContain('/contigo/planes');

    fireEvent.click(within(servicios).getByRole('button', { name: /Mi cuidado/ }));
    panel = within(servicios).getByRole('region');
    expect(enlaces(panel)).toEqual(expect.arrayContaining(['/mi-cuidado', '/fst-app/levotiroxina', '/fst-app/citas']));

    fireEvent.click(within(servicios).getByRole('button', { name: /Preguntas frecuentes/ }));
    panel = within(servicios).getByRole('region');
    expect(panel.querySelectorAll('details').length).toBeGreaterThan(3);
    expect(main.querySelector('[class*="contigo-"]:not(.contigo-page)')).toBeNull();
  });
});

describe('velocidad', () => {
  it('contigo.css ya no se carga con todo el sitio', () => {
    const main = readFileSync(path.join(process.cwd(), 'src/main.jsx'), 'utf8');
    expect(main).not.toMatch(/styles\/contigo\.css/);
  });
});
