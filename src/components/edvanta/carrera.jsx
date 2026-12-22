/**
 * ============================================================
 *  carrera.jsx — Piezas de carrera, empleo, comunidad y webinars
 *
 *  Se suman a instituciones.jsx (héroes, botones, fotos). Todas usan
 *  las clases de edvanta-sitio.css y van dentro de <Pg>. Los
 *  formularios van fuera, en <CajaFormulario>.
 * ============================================================
 */

import { Link } from 'react-router-dom';
import { Check, Plus } from 'lucide-react';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import { Boton, BuscadorHeroe, Flecha, Migas } from './instituciones';
import '../../styles/edvanta-carrera.css';

/** Página completa: encabezado, contenido y pie. */
export function Pagina({ children }) {
  return (
    <>
      <SiteHeader />
      <main className="ca-main">{children}</main>
      <SiteFooter />
    </>
  );
}

export const Pg = ({ className = '', children, ...rest }) => (
  <div className={`pg ${className}`.trim()} {...rest}>{children}</div>
);

/** El título en azul con la última parte en violeta. */
export const Dos = ({ a, b }) => <>{a} <em>{b}</em></>;

/**
 * Héroe con la foto en su marco, para fotos que solo existen en un
 * tamaño (HeroeMarco pide además la versión de 640 px).
 */
export function HeroeSimple({
  src, alt, ancho, alto, foco, ficha, migas, icono: Icono, etiqueta, titulo, talla = '', lead, buscador, acciones, puntos = [],
}) {
  const FichaIcono = ficha?.icono;
  return (
    <section className="hb in-h">
      {migas && <Migas items={migas} />}
      <div className="wrap">
        <div className="tx">
          <span className="ey"><Icono className="i" aria-hidden="true" />{etiqueta}</span>
          <h1 className={`h1 ${talla}`.trim()}>{titulo}</h1>
          {lead && <p className="ld">{lead}</p>}
          {buscador && <BuscadorHeroe {...buscador} />}
          {acciones && <div className="act">{acciones}</div>}
          {puntos.length > 0 && (
            <ul className="pf">
              {puntos.map(({ icono: P, texto }) => <li key={texto}><P className="i" aria-hidden="true" />{texto}</li>)}
            </ul>
          )}
        </div>
        <div className="bx">
          <img className="ca-foto" style={foco ? { '--foco': foco } : undefined} src={src} width={ancho} height={alto} alt={alt} decoding="async" fetchpriority="high" />
          {ficha && (
            <div className="fl">
              <FichaIcono className="i" aria-hidden="true" />
              <span><small>{ficha.linea}</small><strong>{ficha.destacado}</strong></span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** Título de sección de las páginas sin diseño propio (más pequeño que .s2h). */
export function Encabezado({ titulo, desc, id, children }) {
  return (
    <div className={`ca-tit${children ? ' ca-tit--fila' : ''}`}>
      <div>
        <h2 id={id}>{titulo}</h2>
        {desc && <p>{desc}</p>}
      </div>
      {children}
    </div>
  );
}

/** Recorrido de pasos del diseño. Cada uno: { titulo, desc, to, cta }. */
export function Recorrido({ titulo, desc, pasos, oscuro = false, children }) {
  return (
    <section className={`s2 pt${oscuro ? ' dk' : ''}`} style={{ '--n': pasos.length }}>
      <div className="wrap">
        <div className="s2h"><h2>{titulo}</h2>{desc && <p>{desc}</p>}</div>
        <ol>
          {pasos.map((p, i) => {
            const dentro = (
              <>
                <i aria-hidden="true">{i + 1}</i>
                <h3>{p.titulo}</h3>
                <p>{p.desc}</p>
                {p.cta && <span className="ul">{p.cta}</span>}
              </>
            );
            return <li key={p.titulo}>{p.to ? <Link to={p.to}>{dentro}</Link> : <div>{dentro}</div>}</li>;
          })}
        </ol>
        {children}
      </div>
    </section>
  );
}

/** Pestañas subrayadas. opciones: [{ id, label, n }]. */
export function Pestanas({ etiqueta, opciones, valor, onCambio }) {
  return (
    <div className="tb2 ca-tb" role="group" aria-label={etiqueta}>
      {opciones.map((o) => (
        <button key={o.id} type="button" aria-pressed={valor === o.id} className={valor === o.id ? 'on' : undefined} onClick={() => onCambio(o.id)}>
          {o.label}{o.n !== undefined && <em>{o.n}</em>}
        </button>
      ))}
    </div>
  );
}

/** Filtros en forma de ficha. */
export function Chips({ etiqueta, opciones, valor, onCambio }) {
  return (
    <div className="ca-chips" role="group" aria-label={etiqueta}>
      {opciones.map((o) => (
        <button key={o.id} type="button" aria-pressed={valor === o.id} onClick={() => onCambio(o.id)}>{o.label}</button>
      ))}
    </div>
  );
}

/**
 * Filas que enlazan. Cada una: { to | href, titulo, sub, desc, nota, meta, oculto }.
 * Las ocultas siguen en la página, para que los buscadores las lean.
 */
export function Filas({ items, dos = true, nivel: Nivel = 'h3' }) {
  return (
    <ul className={`ca-fil${dos ? ' ca-fil--dos' : ''}`}>
      {items.map((it) => {
        const dentro = (
          <>
            <span>
              <Nivel>{it.titulo}</Nivel>
              {it.sub && <em>{it.sub}</em>}
              {it.desc && <p>{it.desc}</p>}
              {it.nota && <p className="ca-ojo">{it.nota}</p>}
              {it.meta && <small>{it.meta}</small>}
            </span>
            {(it.to || it.href) && <Flecha />}
          </>
        );
        return (
          <li key={it.id || it.to || it.href || it.titulo} hidden={it.oculto || undefined}>
            {it.to && <Link to={it.to} onClick={it.onClick}>{dentro}</Link>}
            {it.href && <a href={it.href} target="_blank" rel={it.rel || 'noopener noreferrer'}>{dentro}</a>}
            {!it.to && !it.href && <div>{dentro}</div>}
          </li>
        );
      })}
    </ul>
  );
}

/** Lista con marcas. */
export function Lista({ items, dos = false, icono: Icono = Check, className = '' }) {
  return (
    <ul className={`ca-chk${dos ? ' ca-chk--dos' : ''} ${className}`.trim()}>
      {items.map((t) => <li key={t}><Icono className="i" aria-hidden="true" /><span>{t}</span></li>)}
    </ul>
  );
}

/** Lista numerada. Acepta textos o { titulo, desc }. */
export function Numerada({ items }) {
  return (
    <ol className="ca-num">
      {items.map((p) => (typeof p === 'string'
        ? <li key={p}><span>{p}</span></li>
        : <li key={p.titulo}><div><h3>{p.titulo}</h3><p>{p.desc}</p></div></li>))}
    </ol>
  );
}

/** Preguntas que se abren. items: [[pregunta, respuesta]] o [{ q, a }]. */
export function Preguntas({ items }) {
  return (
    <div className="ca-faq">
      {items.map((it) => {
        const [q, a] = Array.isArray(it) ? it : [it.q, it.a];
        return (
          <details key={q}>
            <summary>{q}<Plus className="i" aria-hidden="true" /></summary>
            <p>{a}</p>
          </details>
        );
      })}
    </div>
  );
}

/** Franja final con una acción. */
export function Cierre({ titulo, desc, children }) {
  return (
    <section className="s2 te in-cie">
      <div className="wrap">
        <div className="s2h"><h2>{titulo}</h2>{desc && <p>{desc}</p>}</div>
        <div className="act">{children}</div>
      </div>
    </section>
  );
}

export const Cargando = ({ filas = 4, texto = 'Cargando' }) => (
  <div className="ca-car" role="status" aria-label={texto}>
    {Array.from({ length: filas }, (_, i) => <span key={i} />)}
  </div>
);

/** Aviso sin resultados o con error, siempre con una salida. */
export function Vacio({ children, accion, onAccion, to }) {
  return (
    <div className="ca-vacio" role="status">
      <p>{children}</p>
      {accion && <div className="act"><Boton tono="s" to={to} onClick={onAccion}>{accion}</Boton></div>}
    </div>
  );
}

/** Pasos en columna con un ejemplo dibujado al lado (.sv del diseño). */
export function PasosConEjemplo({ titulo, pasos, acciones, tono = '', children }) {
  return (
    <section className={`s2 sv ${tono}`.trim()}>
      <div className="wrap">
        <div>
          <div className="s2h"><h2>{titulo}</h2></div>
          <ol>
            {pasos.map((p, i) => (
              <li key={p.titulo}><i aria-hidden="true">{i + 1}</i><div><h3>{p.titulo}</h3><p>{p.desc}</p></div></li>
            ))}
          </ol>
          <div className="act">{acciones}</div>
        </div>
        <div className="svv">{children}</div>
      </div>
    </section>
  );
}
