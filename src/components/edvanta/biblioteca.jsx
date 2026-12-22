/**
 * ============================================================
 *  biblioteca.jsx — Piezas de las páginas de la biblioteca
 *  (artículos, recursos, guías, ofertas, noticias, herramientas,
 *  búsqueda y directorios; diseño de diciembre de 2026)
 *
 *  Se apoyan en edvanta-sitio.css y en instituciones.jsx. Lo propio
 *  está en styles/edvanta-biblioteca.css.
 * ============================================================
 */

import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import { Boton } from './instituciones';
import '../../styles/edvanta-biblioteca.css';

export const FOTOS_RECURSOS = '/img/recursos';

/** Sin tildes ni mayúsculas, para buscar. */
export const plano = (t) => String(t ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** ¿Están todas las palabras de la búsqueda en el texto? */
export function coincide(texto, busqueda) {
  const palabras = plano(busqueda).split(/\s+/).filter(Boolean);
  const t = plano(texto);
  return palabras.every((p) => t.includes(p));
}

export function Pagina({ children }) {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}

/** Contenedor del diseño, con los ajustes de estas páginas. */
export function Pg({ children, className = '', ...resto }) {
  return <div className={`pg bp ${className}`.trim()} {...resto}>{children}</div>;
}

export function BotonMas({ onClick, faltan, children = 'Mostrar más' }) {
  return (
    <div className="bp-mas">
      <button type="button" className="bt s" onClick={onClick}>
        {children}{faltan ? ` (${faltan})` : ''}
        <i aria-hidden="true"><ChevronDown className="i" /></i>
      </button>
    </div>
  );
}

/** Nada que mostrar, siempre con una salida. */
export function SinResultados({ titulo, texto, cta = 'Ver todo', nivel: Nivel = 'h3', ...accion }) {
  return (
    <div className="no0" role="status">
      <Nivel>{titulo}</Nivel>
      {texto && <p>{texto}</p>}
      <Boton {...accion}>{cta}</Boton>
    </div>
  );
}

/**
 * Artículos en dos columnas. Los que pasan de `visibles` quedan ocultos,
 * no se quitan: sus enlaces siguen en la página para los buscadores.
 */
export function ListaArticulos({ items, visibles = Infinity, conCategoria = true }) {
  return (
    <ul>
      {items.map((a, i) => {
        const fuera = i >= visibles;
        return (
          <li key={a.slug} hidden={fuera}>
            <Link to={`/articulos/${a.slug}`}>
              <b>{a.title}</b>
              {!fuera && <small>{[conCategoria && a.category, a.readingTime && `${a.readingTime} de lectura`].filter(Boolean).join(' · ')}</small>}
              {!fuera && a.description && <em>{a.description}</em>}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Filas con texto y flecha: { to | href, titulo, desc, icono }. */
export function Filas({ items }) {
  return (
    <ul>
      {items.map(({ to, href, titulo, desc, icono: I }) => {
        const dentro = (
          <>
            {I && <span className="ci"><I className="i" aria-hidden="true" /></span>}
            <b>{titulo}</b>
            {desc && <em>{desc}</em>}
            <span className="ra" aria-hidden="true"><ArrowRight className="i" /></span>
          </>
        );
        return (
          <li key={(to || href) + titulo}>
            {to ? <Link to={to}>{dentro}</Link> : <a href={href} target="_blank" rel="noopener noreferrer">{dentro}</a>}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Grupos que se abren con un toque. Su contenido siempre está en la
 * página: { titulo, nota, cuerpo, abierto }.
 */
export function Plegables({ items, nivel: Nivel = 'h3' }) {
  return (
    <div className="bp-ple">
      {items.map(({ titulo, nota, cuerpo, abierto }) => (
        <details key={titulo} open={abierto || undefined}>
          <summary>
            <Nivel>{titulo}</Nivel>
            {nota && <small>{nota}</small>}
            <ChevronDown className="i" aria-hidden="true" />
          </summary>
          <div>{cuerpo}</div>
        </details>
      ))}
    </div>
  );
}

/** Texto a la izquierda y contenido a la derecha. */
export function Dos({ titulo, desc, children, extra }) {
  return (
    <div className="wrap bp-dos">
      <div className="s2h">
        <h2>{titulo}</h2>
        {desc && <p>{desc}</p>}
        {extra}
      </div>
      <div>{children}</div>
    </div>
  );
}

/**
 * Lista de dos columnas para dentro de .dr3. Cada elemento:
 * { clave, to | href, titulo, dato, desc, nota, pie, afiliado }.
 * `pie` va aparte del enlace principal (otra fuente, por ejemplo).
 */
export function Lista({ items, visibles = Infinity }) {
  return (
    <ul>
      {items.map(({ clave, to, href, titulo, dato, desc, nota, pie, afiliado }, i) => {
        const dentro = (
          <>
            <b>{titulo}</b>
            {dato && <small>{dato}</small>}
            {desc && <em>{desc}</em>}
            {nota && <em className="bp-dato">{nota}</em>}
          </>
        );
        return (
          <li key={clave} hidden={i >= visibles} className={pie ? 'con-pie' : undefined}>
            {to && <Link to={to}>{dentro}</Link>}
            {!to && href && <a href={href} target="_blank" rel={`noopener noreferrer${afiliado ? ' sponsored' : ''}`}>{dentro}</a>}
            {!to && !href && <div className="bp-fijo">{dentro}</div>}
            {pie}
          </li>
        );
      })}
    </ul>
  );
}

/** Pestañas que filtran: [{ id, label, total }]. */
export function Pestanas({ etiqueta, items, activa, onCambio, children }) {
  return (
    <div className="tb2" role="group" aria-label={etiqueta}>
      {items.map(({ id, label, total }) => (
        <button key={id} type="button" className={activa === id ? 'on' : undefined} aria-pressed={activa === id} onClick={() => onCambio(id)}>
          {label}{total !== undefined && <em>{total}</em>}
        </button>
      ))}
      {children}
    </div>
  );
}
