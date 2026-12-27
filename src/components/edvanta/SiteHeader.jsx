/**
 * ============================================================
 *  SiteHeader.jsx — Encabezado único de edvanta.co
 *
 *  Diseño de dic-2026, igual en todas las páginas de Edvanta:
 *
 *    Franja azul   Profesionales · Pacientes · Instituciones, y a la
 *                  derecha Verificar certificado y Contacto.
 *    Barra blanca  logo, «Explorar» con su menú, buscador con
 *                  sugerencias, carrito, cuenta y aula virtual.
 *
 *  Los enlaces salen de config/navEdvanta.js. Las clases son las del
 *  diseño (styles/edvanta-sitio.css, dentro de .pg) y lo propio de este
 *  encabezado está en styles/edvanta-encabezado.css.
 *
 *  El inicio lo trae ya escrito en el HTML (scripts/lib/enlaces-del-inicio.mjs)
 *  para que no salte al cargar la aplicación. Una prueba compara los dos
 *  (inicio-nuevo.test.jsx): si cambias la estructura aquí, cámbiala allá.
 *
 *  Feliz Sin Tiroides y AtenFarmaClinic también lo usan, con la barra de
 *  su programa debajo (components/edvanta/programa.jsx). Solo las
 *  aplicaciones (Vida 360, Mi espacio, los workspace y el aula) llevan
 *  el suyo.
 * ============================================================
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BadgeCheck, ChevronDown, GraduationCap, LayoutGrid, MessageCircle, ShoppingBag, UserRound, UserRoundPlus,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { trackEvent } from '../../utils/analytics';
import { EXPLORAR, EXPLORAR_MAS, PUBLICOS_NAV, contextoDe } from '../../config/navEdvanta';
import { PUBLICOS, PUBLICO_POR_DEFECTO, panelDe } from '../../config/publicos';
import GlobalSearch from './GlobalSearch';
import { FranjaPromo } from './promo';

const medir = (item) => () => trackEvent('nav_click', { item });

/** Lo que ofrece la barra según el público: su panel y su registro. */
const delPublico = (contexto) => PUBLICOS[contexto] || PUBLICOS[PUBLICO_POR_DEFECTO];

function MenuExplorar({ contexto, conSesion, pathname }) {
  const actual = (to) => (to === pathname ? 'page' : undefined);
  // El público de la página va primero.
  const mas = [...EXPLORAR_MAS].sort((a, b) => (b.id === contexto) - (a.id === contexto));
  return (
    <nav className="menu" id="menu-explorar" aria-label="Explorar">
      {EXPLORAR.map((col) => (
        <div key={col.title}>
          <b>{col.title}</b>
          {col.items.map(({ label, to, icon: Icono }) => (
            <Link key={to} to={to} onClick={medir(to)} aria-current={actual(to)}><Icono className="i" aria-hidden="true" /><span>{label}</span></Link>
          ))}
        </div>
      ))}
      <div className="mas">
        {mas.map((g) => (
          <div key={g.id}>
            <b>{g.title}</b>
            {g.items.map((l) => <Link key={l.to} to={l.to} onClick={medir(l.to)} aria-current={actual(l.to)}>{l.label}</Link>)}
          </div>
        ))}
      </div>
      {/* En el celular la cuenta no cabe en la barra: va aquí. */}
      <div className="cuenta">
        <b>Tu cuenta</b>
        {conSesion ? (
          <Link to="/cuenta" onClick={medir('mi_cuenta')}><UserRound className="i" aria-hidden="true" /><span>Mi cuenta</span></Link>
        ) : (
          <>
            <Link to={`/cuenta?publico=${contexto}`} onClick={medir('acceder')}><UserRound className="i" aria-hidden="true" /><span>Iniciar sesión</span></Link>
            <Link to={delPublico(contexto).registro} onClick={medir('registro')}>
              <UserRoundPlus className="i" aria-hidden="true" /><span>{delPublico(contexto).registroTexto}</span>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default function SiteHeader() {
  const { user } = useAuth();
  const { count } = useCart();
  const { pathname, search } = useLocation();
  // Solo hay un panel abierto a la vez: el menú o el buscador.
  const [panel, setPanel] = useState(null);
  const boton = useRef(null);
  const contexto = contextoDe(pathname);
  const menu = panel === 'menu';

  useEffect(() => { setPanel(null); }, [pathname, search]);

  useEffect(() => {
    if (!menu) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setPanel(null);
      boton.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menu]);

  const alternarMenu = () => {
    if (!menu) trackEvent('nav_click', { item: 'explorar_open' });
    setPanel(menu ? null : 'menu');
  };
  const alBuscar = useCallback((abierto) => setPanel(abierto ? 'buscar' : null), []);
  // Un enlace a una sección de la misma página no cambia la ruta: se cierra igual.
  const alElegir = (e) => { if (e.target.closest('.menu a')) setPanel(null); };

  return (
    <>
      {/* La oferta vigente (se apaga sola al vencer). */}
      <FranjaPromo />
      <div className="pg encabezado">
        <nav className="util" aria-label="Públicos y servicios">
          <div className="wrap">
            {PUBLICOS_NAV.map((p) => (
              <Link
                key={p.id}
                to={p.to}
                onClick={medir(`publico_${p.id}`)}
                className={contexto === p.id ? 'cur' : undefined}
                aria-current={contexto === p.id ? 'true' : undefined}
              >
                {p.label}
              </Link>
            ))}
            <Link className="r hm" to="/certificados" onClick={medir('/certificados')}><BadgeCheck className="i" aria-hidden="true" />Verificar certificado</Link>
            <Link className="hm" to="/contacto" onClick={medir('/contacto')}><MessageCircle className="i" aria-hidden="true" />Contacto</Link>
          </div>
        </nav>
        <header className="bar">
          <div className="wrap" onClick={alElegir}>
            <Link className="logo" to="/" aria-label="Edvanta, ir al inicio">
              <img src="/img/logo-edvanta.svg" width="142" height="77" alt="Edvanta" />
            </Link>
            <button ref={boton} className="exp" type="button" aria-expanded={menu} aria-controls="menu-explorar" onClick={alternarMenu}>
              <LayoutGrid className="i" aria-hidden="true" /><span>Explorar</span><ChevronDown className="i" aria-hidden="true" />
            </button>
            <GlobalSearch abierto={panel === 'buscar'} onCambiar={alBuscar} />
            <Link className="ctn" to="/carrito" onClick={medir('carrito')} aria-label={count > 0 ? `Ver carrito, ${count} ${count === 1 ? 'artículo' : 'artículos'}` : 'Ver carrito'}>
              <ShoppingBag className="i" aria-hidden="true" />
              {count > 0 && <span className="num-carrito">{count}</span>}
            </Link>
            <Link className="log" to={user ? '/cuenta' : `/cuenta?publico=${contexto}`} onClick={medir(user ? 'mi_cuenta' : 'acceder')}>{user ? 'Mi cuenta' : 'Iniciar sesión'}</Link>
            {/* Cada público a su espacio: el aula, el campus o Mi cuidado. */}
            <Link className="btn v" to={panelDe(delPublico(contexto), Boolean(user))} onClick={medir(`panel_${contexto}`)}>
              <GraduationCap className="i" aria-hidden="true" />
              {user ? delPublico(contexto).panelTextoConSesion : delPublico(contexto).panelTexto}
            </Link>
            {menu && <MenuExplorar contexto={contexto} conSesion={Boolean(user)} pathname={pathname} />}
          </div>
        </header>
        {panel && <button className="veil" type="button" tabIndex={-1} aria-label="Cerrar" onClick={() => setPanel(null)} />}
      </div>
    </>
  );
}
