/**
 * ============================================================
 *  instituciones.jsx — Piezas de las páginas de instituciones y
 *  de Edvanta (diseño de diciembre de 2026)
 *
 *  Botones, migas y héroes con las clases de edvanta-sitio.css. Van
 *  siempre dentro de un contenedor .pg. Los formularios compartidos
 *  van fuera, en <CajaFormulario>: el reinicio de .pg les quita el
 *  borde y el relleno a los campos.
 * ============================================================
 */

import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import '../../styles/edvanta-instituciones.css';

const FOTOS = '/img/instituciones';

/** Enlace interno, externo o botón, según lo que reciba. */
function Accion({ to, href, externo = false, children, ...rest }) {
  if (to) return <Link to={to} {...rest}>{children}</Link>;
  if (href) return <a href={href} {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>{children}</a>;
  return <button type="button" {...rest}>{children}</button>;
}

/** Botón con la flecha en su círculo. tono: p (lleno), s (borde), w (blanco). */
export function Boton({ tono = 'p', className = '', children, ...rest }) {
  return (
    <Accion className={`bt ${tono} ${className}`.trim()} {...rest}>
      {children}
      <i aria-hidden="true"><ArrowRight className="i" /></i>
    </Accion>
  );
}

/** El círculo con flecha al final de una fila. */
export const Flecha = () => <span className="ra" aria-hidden="true"><ArrowRight className="i" /></span>;

export function Migas({ items }) {
  return (
    <nav aria-label="Ruta de navegación" className="in-mig">
      <ol>
        {items.map((it) => (
          <li key={it.label}>
            {it.to ? <Link to={it.to}>{it.label}</Link> : <span aria-current="page">{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Texto({ icono: Icono, etiqueta, titulo, talla = '', lead, acciones, puntos = [] }) {
  return (
    <div className="tx">
      <span className="ey"><Icono className="i" aria-hidden="true" />{etiqueta}</span>
      <h1 className={`h1 ${talla}`.trim()}>{titulo}</h1>
      <p className="ld">{lead}</p>
      <div className="act">{acciones}</div>
      {puntos.length > 0 && (
        <ul className="pf">
          {puntos.map(({ icono: P, texto }) => <li key={texto}><P className="i" aria-hidden="true" />{texto}</li>)}
        </ul>
      )}
    </div>
  );
}

/**
 * Héroe con la foto de fondo. `foto` es el nombre del archivo: hay tres
 * versiones (1920, 1280 y un recorte de 800 para el celular, donde la
 * foto va debajo del texto y el lado vacío sobraría).
 */
export function HeroeFoto({ fondo = 'l', angosto = false, foto, alt, migas, ...texto }) {
  return (
    <section className={`ha in-h ${fondo}${angosto ? ' nr' : ''}`}>
      <picture>
        <source media="(max-width: 900px)" srcSet={`${FOTOS}/${foto}-800.webp`} width="800" height="615" />
        <img
          className="ph"
          src={`${FOTOS}/${foto}.webp`}
          srcSet={`${FOTOS}/${foto}-1280.webp 1280w, ${FOTOS}/${foto}.webp 1920w`}
          sizes="100vw"
          width="1920"
          height="815"
          alt={alt}
          decoding="async"
          fetchpriority="high"
        />
      </picture>
      <div className="wrap"><Texto {...texto} /></div>
      <Migas items={migas} />
    </section>
  );
}

/** Héroe a dos columnas, con la foto en su marco y una ficha encima. */
export function HeroeMarco({ foto, alt, ancho, alto, ficha, migas, ...texto }) {
  const { icono: Icono, linea, destacado } = ficha;
  return (
    <section className="hb in-h">
      <Migas items={migas} />
      <div className="wrap">
        <Texto {...texto} />
        <div className="bx">
          <img
            src={`${FOTOS}/${foto}.webp`}
            srcSet={`${FOTOS}/${foto}-640.webp 640w, ${FOTOS}/${foto}.webp ${ancho}w`}
            sizes="(max-width: 900px) 88vw, 580px"
            width={ancho}
            height={alto}
            alt={alt}
            decoding="async"
            fetchpriority="high"
          />
          <div className="fl"><Icono className="i" aria-hidden="true" /><span><small>{linea}</small><strong>{destacado}</strong></span></div>
        </div>
      </div>
    </section>
  );
}

/** Foto de apoyo, con su versión de 640 px. */
export function Foto({ foto, alt = '', ancho = 960, alto = 768, sizes = '(max-width: 1080px) 90vw, 560px', ...rest }) {
  return (
    <img
      src={`${FOTOS}/${foto}.webp`}
      srcSet={`${FOTOS}/${foto}-640.webp 640w, ${FOTOS}/${foto}.webp ${ancho}w`}
      sizes={sizes}
      width={ancho}
      height={alto}
      loading="lazy"
      decoding="async"
      alt={alt}
      {...rest}
    />
  );
}

/** Título de un bloque propio (fuera de .pg). */
export function Titulo({ children, desc, id }) {
  return (
    <div className="in-tit">
      <h2 id={id}>{children}</h2>
      {desc && <p>{desc}</p>}
    </div>
  );
}

/** Caja blanca para un formulario compartido, con el aspecto nuevo. */
export function CajaFormulario({ titulo, desc, nivel: Nivel = 'h2', children }) {
  return (
    <div className="in-form in-pieza">
      {titulo && <Nivel>{titulo}</Nivel>}
      {desc && <p>{desc}</p>}
      {children}
    </div>
  );
}

/** Tarjetas que enlazan. Cada una: { to, titulo, desc, icono, cta }. */
export function Tarjetas({ items }) {
  return (
    <ul className={`in-tar${items.length === 5 ? ' in-tar--cinco' : ''}`}>
      {items.map(({ to, titulo, desc, icono: Icono, cta }) => (
        <li key={to}>
          <Link to={to}>
            {Icono && <Icono className="in-ic" strokeWidth={1.65} aria-hidden="true" />}
            <h3>{titulo}</h3>
            <p>{desc}</p>
            {cta && <span className="in-ver">{cta}<ArrowRight aria-hidden="true" /></span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
