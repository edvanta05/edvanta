/**
 * ============================================================
 *  instituciones.jsx — Piezas compartidas de las páginas públicas
 *  (diseño de diciembre de 2026)
 *
 *  Botones, migas y héroes con las clases de edvanta-sitio.css. Las
 *  usan instituciones, recursos, cursos, carrera y comunidad. Van
 *  siempre dentro de un contenedor .pg. Los formularios compartidos
 *  van fuera, en <CajaFormulario>: el reinicio de .pg les quita el
 *  borde y el relleno a los campos.
 * ============================================================
 */

import { useId } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Search } from 'lucide-react';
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

export function Migas({ items, etiqueta = 'Ruta de navegación' }) {
  return (
    <nav aria-label={etiqueta} className="in-mig">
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

/**
 * Buscador grande del héroe. Filtra la lista de la misma página: cada
 * tecla llama a `onCambio` y enviar lleva a `destino`.
 * `sugerencias` son textos que se buscan con un toque.
 */
export function BuscadorHeroe({ etiqueta, ejemplo = etiqueta, valor, onCambio, sugerencias = [], destino = 'lista', nombre }) {
  const id = useId();
  const ir = () => document.getElementById(destino)?.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  });
  return (
    <>
      <form className="fld" role="search" onSubmit={(e) => { e.preventDefault(); ir(); }}>
        <Search className="i" aria-hidden="true" />
        <input
          id={id}
          type="search"
          name={nombre}
          aria-label={etiqueta}
          placeholder={ejemplo}
          value={valor}
          onChange={(e) => onCambio(e.target.value)}
          autoComplete="off"
        />
        <button type="submit" className="go" aria-label="Ver resultados"><ArrowDown className="i" /></button>
      </form>
      {sugerencias.length > 0 && (
        <div className="pop" role="group" aria-label="Búsquedas sugeridas">
          {sugerencias.map((texto) => (
            <button key={texto} type="button" onClick={() => { onCambio(texto); ir(); }}>
              <Search className="i" aria-hidden="true" />{texto}
            </button>
          ))}
        </div>
      )}
    </>
  );
}

/** Ficha blanca sobre la foto: { icono, linea, destacado }. */
function Ficha({ icono: Icono, linea, destacado }) {
  return <div className="fl"><Icono className="i" aria-hidden="true" /><span><small>{linea}</small><strong>{destacado}</strong></span></div>;
}

function Texto({ icono: Icono, etiqueta, titulo, talla = '', lead, buscador, acciones, puntos = [] }) {
  return (
    <div className="tx">
      <span className="ey"><Icono className="i" aria-hidden="true" />{etiqueta}</span>
      <h1 className={`h1 ${talla}`.trim()}>{titulo}</h1>
      <p className="ld">{lead}</p>
      {buscador && <BuscadorHeroe {...buscador} />}
      {acciones && <div className="act">{acciones}</div>}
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
 * `carpeta` dice dónde está; `buscador` pone el buscador grande y
 * `ficha`, el dato sobre la foto.
 */
export function HeroeFoto({
  fondo = 'l', angosto = false, carpeta = FOTOS, foto, alt, migas, ficha, ...texto
}) {
  return (
    <section className={`ha in-h ${fondo}${angosto ? ' nr' : ''}${texto.buscador ? ' sr' : ''}`}>
      <picture>
        <source media="(max-width: 900px)" srcSet={`${carpeta}/${foto}-800.webp`} width="800" height="615" />
        <img
          className="ph"
          src={`${carpeta}/${foto}.webp`}
          srcSet={`${carpeta}/${foto}-1280.webp 1280w, ${carpeta}/${foto}.webp 1920w`}
          sizes="100vw"
          width="1920"
          height="815"
          alt={alt}
          decoding="async"
          fetchpriority="high"
        />
      </picture>
      <div className="wrap">
        <Texto {...texto} />
        {ficha && <Ficha {...ficha} />}
      </div>
      {migas && <Migas items={migas} />}
    </section>
  );
}

/** Héroe a dos columnas, con la foto en su marco y una ficha encima. */
export function HeroeMarco({ carpeta = FOTOS, foto, alt, ancho, alto, ficha, migas, ...texto }) {
  return (
    <section className="hb in-h">
      {migas && <Migas items={migas} />}
      <div className="wrap">
        <Texto {...texto} />
        <div className="bx">
          <img
            src={`${carpeta}/${foto}.webp`}
            srcSet={`${carpeta}/${foto}-640.webp 640w, ${carpeta}/${foto}.webp ${ancho}w`}
            sizes="(max-width: 900px) 88vw, 580px"
            width={ancho}
            height={alto}
            alt={alt}
            decoding="async"
            fetchpriority="high"
          />
          {ficha && <Ficha {...ficha} />}
        </div>
      </div>
    </section>
  );
}

/** Foto de apoyo, con su versión de 640 px. */
export function Foto({ carpeta = FOTOS, foto, alt = '', ancho = 960, alto = 768, sizes = '(max-width: 1080px) 90vw, 560px', ...rest }) {
  return (
    <img
      src={`${carpeta}/${foto}.webp`}
      srcSet={`${carpeta}/${foto}-640.webp 640w, ${carpeta}/${foto}.webp ${ancho}w`}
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
