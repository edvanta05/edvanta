/**
 * ============================================================
 *  programa.jsx — Encabezado y pie de los programas de Edvanta
 *
 *  Feliz Sin Tiroides y AtenFarmaClinic son programas de Edvanta, no
 *  sitios aparte: llevan el encabezado y el pie de edvanta.co, con la
 *  misma paleta, letra y botones. Lo propio de cada programa va en dos
 *  piezas:
 *
 *   BarraDePrograma  una línea bajo el encabezado: logotipo, nombre y
 *                    secciones. No se queda fija. En el celular las
 *                    secciones se deslizan de lado.
 *   PieDePrograma    una franja clara antes del pie de Edvanta: quién
 *                    lo hace, cómo escribir y su aviso. El pie es uno
 *                    solo, el del sitio.
 *
 *  Los estilos están en styles/edvanta-programas.css (.prg-).
 *  Las secciones y los contactos están en config/navProgramas.js.
 * ============================================================
 */

import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, AtSign, Mail, MessageCircle, Share2, Users } from 'lucide-react';
import { waLink } from '../../config/links';
import { trackEvent } from '../../utils/analytics';
import { llevaAvisoEnElPie } from '../../lib/salud/paginasDeSalud';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import '../../styles/edvanta-programas.css';

const sinAncla = (to) => to.split(/[?#]/)[0];

/**
 * La sección en la que se está: la de dirección más larga que coincide
 * (en /academia/retos/caminar es «Retos», no «Academia»). Las que
 * llevan ancla (#ebooks) son partes de otra página y nunca se marcan.
 */
export function seccionActiva(enlaces, pathname) {
  let actual = null;
  for (const l of enlaces) {
    if (l.to.includes('#')) continue;
    const base = sinAncla(l.to);
    const coincide = pathname === base || pathname.startsWith(`${base}/`);
    if (coincide && (!actual || base.length > sinAncla(actual.to).length)) actual = l;
  }
  return actual;
}

function Logo({ programa }) {
  // Sin imagen, la sigla del programa en una ficha de marca (Vida 360 Pro).
  if (!programa.logo) return <span className="prg-logo prg-logo--sigla" aria-hidden="true">{programa.sigla}</span>;
  return <img src={programa.logo} alt="" width="46" height="46" className={`prg-logo${programa.logoContenido ? ' prg-logo--cabe' : ''}`} />;
}

export function BarraDePrograma({ programa }) {
  const { pathname, hash } = useLocation();
  const activa = seccionActiva(programa.enlaces, pathname);
  const registrar = (to) => trackEvent('nav_click', { item: to, programa: programa.id });

  // En el celular, la sección actual queda a la vista dentro de la línea.
  const nav = useRef(null);
  useEffect(() => {
    const actual = nav.current?.querySelector('[aria-current]');
    if (actual) nav.current.scrollLeft = actual.offsetLeft - nav.current.offsetLeft - 60;
  }, [pathname]);

  // Un segundo clic en la misma ancla no cambia la dirección y no movería
  // la página: se baja a mano.
  const alPulsar = (l) => (e) => {
    registrar(l.to);
    const [ruta, ancla] = l.to.split('#');
    if (ancla && ruta === pathname && hash === `#${ancla}`) {
      const el = document.getElementById(ancla);
      if (el) { e.preventDefault(); el.scrollIntoView({ block: 'start' }); }
    }
  };

  // El nombre ya lleva al inicio del programa.
  const secciones = programa.enlaces.filter((l) => l.to !== programa.inicio);
  const { accion } = programa;

  return (
    <div className="prg-barra">
      <div className="prg-barra__in">
        <Link to={programa.inicio} className="prg-barra__marca" aria-current={pathname === programa.inicio ? 'page' : undefined}>
          <Logo programa={programa} />
          <span>{programa.nombre}</span>
        </Link>
        <nav ref={nav} className="prg-barra__nav" aria-label={`Secciones de ${programa.nombre}`}>
          {accion && (
            <Link to={accion.to} className="prg-barra__solo" onClick={() => registrar(accion.to)}>{accion.label}</Link>
          )}
          {secciones.map((l) => (
            <Link key={l.to} to={l.to} onClick={alPulsar(l)} aria-current={activa === l ? 'page' : undefined}>{l.label}</Link>
          ))}
        </nav>
        {accion && (
          <Link to={accion.to} className="prg-barra__ir" onClick={() => registrar(accion.to)}>
            {accion.label}<ArrowRight aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  );
}

/** El encabezado de Edvanta con la barra del programa debajo. */
export function EncabezadoDePrograma({ programa }) {
  return (
    <>
      <SiteHeader />
      <BarraDePrograma programa={programa} />
    </>
  );
}

/**
 * La franja del programa y el pie de Edvanta. `alContactar(canal)` deja
 * registrar cada contacto como lo hacía el pie anterior.
 */
export function PieDePrograma({ programa, id, aviso, alContactar }) {
  const pie = programa.pie;
  const avisar = (canal) => () => {
    trackEvent('program_contact_click', { programa: programa.id, canal });
    alContactar?.(canal);
  };
  const contactos = [
    pie.comunidad && { canal: 'comunidad', label: 'Comunidad', href: pie.comunidad, icon: Users },
    pie.whatsapp && { canal: 'whatsapp', label: 'WhatsApp', href: waLink(pie.whatsapp), icon: MessageCircle },
    pie.correo && { canal: 'correo', label: 'Correo', href: `mailto:${pie.correo}`, icon: Mail, propio: true },
    pie.instagram && { canal: 'instagram', label: 'Instagram', href: pie.instagram, icon: AtSign },
    pie.linkedin && { canal: 'linkedin', label: 'LinkedIn', href: pie.linkedin, icon: Share2 },
  ].filter(Boolean);
  // Las secciones ya están en la barra: aquí solo lo que no se ve en ella.
  const enBarra = new Set([...programa.enlaces.map((l) => l.to), programa.accion?.to]);
  const otros = pie.enlaces.filter((l) => !enBarra.has(l.to));
  // En las páginas de salud el aviso completo lo pone el pie (AvisoDeSalud).
  const { pathname } = useLocation();
  const textoDelAviso = llevaAvisoEnElPie(pathname) ? null : aviso || pie.aviso;

  return (
    <>
      <section id={id} aria-label={`Contacto de ${programa.nombre}`} className="prg-franja">
        <div className="prg-franja__in">
          <div>
            <div className="prg-franja__marca">
              <Logo programa={programa} />
              <span><b>{programa.nombre}</b><small>Un programa de Edvanta</small></span>
            </div>
            <p>{pie.texto}</p>
          </div>
          <div>
            <h2>Escríbenos</h2>
            <ul>
              {contactos.map(({ canal, label, href, icon: Icono, propio }) => (
                <li key={canal}>
                  <a href={href} onClick={avisar(canal)} {...(propio ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>
                    <Icono aria-hidden="true" />{label}
                  </a>
                </li>
              ))}
            </ul>
            {otros.length > 0 && (
              <ul className="prg-franja__mas">
                {otros.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}
              </ul>
            )}
          </div>
          {textoDelAviso && <p className="prg-franja__aviso"><strong>Aviso:</strong> {textoDelAviso}</p>}
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
