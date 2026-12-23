/**
 * El héroe de cada página, pintado con su propio componente de React
 * (23-dic-2026).
 *
 * Por qué existe: en el celular, lo que Google cronometra (el LCP) casi
 * siempre es la foto o el titular del héroe. Si eso lo pinta la
 * aplicación, el navegador no se entera de que existe hasta que React
 * monta, y el reloj se va a tres segundos o más. Si en cambio va escrito
 * en el HTML, se pinta de inmediato.
 *
 * La trampa está en que no baste con escribir «algo» parecido: si lo del
 * HTML y lo que pinta React no coinciden, React mueve el elemento al
 * montar y Google lo cuenta como uno nuevo, tarde. Por eso aquí no se
 * copia el marcado a mano: se carga el componente de verdad y se le pide
 * su HTML. Los dos lados salen de la misma fuente y no pueden
 * desajustarse.
 *
 * Vite hace el trabajo de entender JSX y los estilos; las bibliotecas que
 * no son ESM (react-router-dom, lucide-react) se importan normalmente.
 */
import { createElement as h, Fragment } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import * as lucide from 'lucide-react';

const MODULOS = [
  '/src/components/edvanta/piezasCatalogo.jsx',
  '/src/components/edvanta/instituciones.jsx',
  '/src/components/edvanta/heroes.jsx',
  '/src/components/edvanta/comunidadWebinars.jsx',
  '/src/components/edvanta/biblioteca.jsx',
];

/** Un icono de lucide por su nombre, o nada si no existe. */
export const icono = (nombre) => (nombre && lucide[nombre]) || undefined;

/**
 * Un título partido en dos tonos: ['Cursos de Edvanta ', 'y recomendados']
 * pinta el segundo trozo dentro de <em>, como en las páginas.
 */
export const titulo = (t) => (Array.isArray(t)
  ? h(Fragment, null, t[0], t[1] ? h('em', null, t[1]) : null, t[2] || null)
  : t);

/** Cambia los nombres de icono por el componente, donde los haya. */
function conIconos(props, piezas) {
  const salida = { ...props };
  if (typeof salida.icono === 'string') salida.icono = icono(salida.icono);
  if (Array.isArray(salida.puntos)) {
    salida.puntos = salida.puntos.map((p) => (typeof p.icono === 'string' ? { ...p, icono: icono(p.icono) } : p));
  }
  if (salida.ficha && typeof salida.ficha.icono === 'string') {
    salida.ficha = { ...salida.ficha, icono: icono(salida.ficha.icono) };
  }
  if (Array.isArray(salida.titulo)) salida.titulo = titulo(salida.titulo);
  // Los botones del héroe: en los datos son una lista; aquí se vuelven
  // los mismos <Boton> que pinta la página, para que ocupen igual.
  if (Array.isArray(salida.acciones) && piezas?.Boton) {
    const { Boton } = piezas;
    salida.acciones = h(Fragment, null, ...salida.acciones.map((a, i) => h(
      Boton,
      { key: a.texto || i, ...(a.to ? { to: a.to } : {}), ...(a.href ? { href: a.href } : {}), ...(a.tono ? { tono: a.tono } : {}), ...(a.externo ? { externo: true } : {}), ...(a.icono ? { icono: icono(a.icono) } : {}) },
      a.texto,
    )));
  }
  return salida;
}

/**
 * Abre Vite una sola vez y devuelve `pintar(componente, props)`.
 * Hay que llamar a `cerrar()` al terminar o el proceso no acaba.
 */
export async function abrirHeroes() {
  // El carrito y la sesión leen el almacenamiento del navegador al
  // construirse. Aquí no hay navegador y no hay nada que recordar: un
  // almacenamiento vacío basta y el encabezado sale como lo ve quien
  // llega por primera vez, que es justo lo que va en el HTML.
  if (typeof globalThis.localStorage === 'undefined') {
    const vacio = { getItem: () => null, setItem: () => {}, removeItem: () => {}, key: () => null, clear: () => {}, length: 0 };
    globalThis.localStorage = vacio;
    globalThis.sessionStorage = vacio;
  }
  const { createServer } = await import('vite');
  const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
  const piezas = {};
  // El encabezado va en el HTML por la misma razón que el héroe: si
  // aparece al montar React, empuja la página hacia abajo y eso cuenta
  // como un salto (medido el 23-dic-2026: 51 px en el celular, un CLS
  // de 0,22 en el vademécum). El pie no: está fuera de la pantalla, no
  // mueve nada visible, y escribirlo cargaba el HTML con cerca de mil
  // líneas que retrasaban el primer pintado.
  let Marco = null;
  try {
    const [cab, auth, carrito] = await Promise.all([
      vite.ssrLoadModule('/src/components/edvanta/SiteHeader.jsx'),
      vite.ssrLoadModule('/src/context/AuthContext.jsx'),
      vite.ssrLoadModule('/src/context/CartContext.jsx'),
    ]);
    Marco = {
      Cabecera: cab.default || cab.SiteHeader,
      Auth: auth.AuthProvider,
      Carrito: carrito.CartProvider,
    };
  } catch (e) {
    console.warn(`Héroes: sin encabezado en el HTML (${e.message.split('\n')[0]})`);
  }
  for (const ruta of MODULOS) {
    try {
      Object.assign(piezas, await vite.ssrLoadModule(ruta));
    } catch (e) {
      console.warn(`Héroes: no se pudo leer ${ruta} (${e.message.split('\n')[0]})`);
    }
  }
  // React avisa de useLayoutEffect en el servidor; aquí no afecta y
  // llenaría la salida del build de ruido.
  const avisar = console.error;
  const callar = (...a) => { if (!String(a[0] || '').includes('useLayoutEffect')) avisar(...a); };

  return {
    componentes: Object.keys(piezas),
    /**
     * El HTML del héroe. Con `ruta`, lo envuelve en el encabezado y el
     * pie del sitio, para que la página no se mueva cuando React monte.
     */
    pintar(nombre, props, { ruta = null, dentro = '' } = {}) {
      const Pieza = piezas[nombre];
      if (!Pieza) throw new Error(`Héroes: no existe el componente «${nombre}»`);
      console.error = callar;
      try {
        const heroe = h(Pieza, conIconos(props, piezas));
        if (!ruta || !Marco) return renderToStaticMarkup(h(MemoryRouter, null, heroe));
        const { Cabecera, Auth, Carrito } = Marco;
        const cuerpo = h(Auth, null, h(Carrito, null,
          h(Cabecera, null),
          h('main', null, h('div', { className: 'pg' }, heroe, h('div', { dangerouslySetInnerHTML: { __html: dentro } })))));
        return renderToStaticMarkup(h(MemoryRouter, { initialEntries: [ruta] }, cuerpo));
      } finally {
        console.error = avisar;
      }
    },
    cerrar: () => vite.close(),
  };
}
