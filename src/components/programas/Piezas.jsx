/**
 * ============================================================
 *  Piezas.jsx — Piezas de las portadas de los programas
 *  (Feliz Sin Tiroides, AtenFarmaClinic, Vida 360 Pro y Brasil)
 *
 *  Usan las clases del diseño (styles/edvanta-sitio.css), que solo
 *  valen dentro de .pg. Lo propio está en styles/edvanta-programas.css
 *  (.pg.pr). Los formularios compartidos van fuera, en
 *  <CajaFormulario>.
 * ============================================================
 */

import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Search } from 'lucide-react';
import { Boton, BuscadorHeroe, Flecha, Migas } from '../edvanta/instituciones';
import '../../styles/edvanta-programas.css';

export { Boton, Flecha };

/** El contenedor del diseño. */
export function Pg({ children, className = '', ...resto }) {
  return <div className={`pg pr ${className}`.trim()} {...resto}>{children}</div>;
}

export function Icono({ de: I, className = '' }) {
  return <I className={`i ${className}`.trim()} aria-hidden="true" />;
}

/** Botón que despliega más filas de una lista. */
export function BotonMas({ onClick, children = 'Mostrar más', abierto = false, controla }) {
  return (
    <button type="button" className="bt s" onClick={onClick} aria-expanded={abierto} aria-controls={controla}>
      {children}
      <i aria-hidden="true"><ChevronDown className="i" /></i>
    </button>
  );
}

function Ficha({ icono, linea, destacado }) {
  return (
    <div className="fl">
      <Icono de={icono} />
      <span><small>{linea}</small><strong>{destacado}</strong></span>
    </div>
  );
}

/**
 * Héroe de una portada. `tipo`: «foto» (a todo el ancho), «marco» (foto
 * en su marco), «trio» (tres fotos cuadradas) o «texto» (sin foto).
 * imagen: { src, srcSet, movil, ancho, alto, alt, sizes, encuadre, respaldo }.
 * `respaldo` es la foto que se pone si la de `src`, de otro sitio, no carga.
 */
export function Heroe({
  tipo = 'marco', fondo = 'l', imagen, imagenes = [], ficha, migas, icono, etiqueta, titulo, talla = 'md',
  lead, buscador, acciones, puntos = [], children,
}) {
  const texto = (
    <div className="tx">
      {etiqueta && <span className="ey"><Icono de={icono} />{etiqueta}</span>}
      <h1 className={`h1 ${talla}`.trim()}>{titulo}</h1>
      {lead && <p className="ld">{lead}</p>}
      {buscador && <BuscadorHeroe {...buscador} />}
      {acciones && <div className="act">{acciones}</div>}
      {puntos.length > 0 && (
        <ul className="pf">
          {puntos.map((p) => <li key={p.texto}><Icono de={p.icono} />{p.texto}</li>)}
        </ul>
      )}
      {children}
    </div>
  );
  const busca = buscador ? ' sr' : '';

  if (tipo === 'foto') {
    return (
      <section className={`ha in-h nr ${fondo}${busca}${imagen.velo ? ' pr-velo' : ''}`}>
        <picture>
          {imagen.movil && <source media="(max-width: 900px)" srcSet={imagen.movil} />}
          <img
            className="ph" src={imagen.src} srcSet={imagen.srcSet} sizes="100vw" width={imagen.ancho} height={imagen.alto}
            alt={imagen.alt} decoding="async" fetchpriority="high" style={imagen.encuadre ? { objectPosition: imagen.encuadre } : undefined}
          />
        </picture>
        <div className="wrap">{texto}{ficha && <Ficha {...ficha} />}</div>
        {migas && <Migas items={migas} />}
      </section>
    );
  }

  // Sin foto: una franja con el texto, para las páginas de lectura.
  if (tipo === 'texto') {
    return (
      <section className="hb in-h pr-solo">
        {migas && <Migas items={migas} />}
        <div className="wrap">{texto}</div>
      </section>
    );
  }

  return (
    <section className={`hb in-h${busca}`}>
      {migas && <Migas items={migas} />}
      <div className="wrap">
        {texto}
        {tipo === 'trio' ? (
          <div className="pr-trio">
            {imagenes.map((im) => (
              <img key={im.src} src={im.src} width={im.ancho} height={im.alto} alt={im.alt} decoding="async" fetchpriority="high" />
            ))}
            {ficha && <Ficha {...ficha} />}
          </div>
        ) : (
          <div className="bx">
            <img
              src={imagen.src} srcSet={imagen.srcSet} sizes={imagen.sizes || '(max-width: 900px) 88vw, 600px'}
              width={imagen.ancho} height={imagen.alto} alt={imagen.alt} decoding="async" fetchpriority="high"
              style={imagen.encuadre ? { objectPosition: imagen.encuadre } : undefined}
              onError={imagen.respaldo ? (e) => { if (!e.currentTarget.src.endsWith(imagen.respaldo)) e.currentTarget.src = imagen.respaldo; } : undefined}
            />
            {ficha && <Ficha {...ficha} />}
          </div>
        )}
      </div>
    </section>
  );
}

/** Encabezado de sección. */
export function Cabeza({ titulo, children, id }) {
  return (
    <div className="s2h">
      <h2 id={id}>{titulo}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

/** Aviso de salud o de uso: se lee, no grita. */
export function AvisoSalud({ titulo = 'Aviso', children }) {
  return (
    <aside className="pr-aviso" aria-label={titulo}>
      <div className="wrap"><p><strong>{titulo}:</strong> {children}</p></div>
    </aside>
  );
}

/** Preguntas frecuentes: [{ q, a }]. */
export function Preguntas({ items }) {
  return (
    <div className="pr-faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary><h3>{f.q}</h3><Icono de={ChevronDown} /></summary>
          <div className="pr-faq__a">{typeof f.a === 'string' ? <p>{f.a}</p> : f.a}</div>
        </details>
      ))}
    </div>
  );
}

/** Lo que se ve cuando un filtro no trae nada. */
export function SinResultados({ texto, accion = 'Ver todo', onLimpiar }) {
  return (
    <div className="no0" role="status">
      <p>{texto}</p>
      {onLimpiar && <button type="button" className="ul pr-enl" onClick={onLimpiar}>{accion}</button>}
    </div>
  );
}

/** Mientras carga o cuando la lista no llegó. */
export function EstadoLista({ cargando, error, onReintentar, que = 'la lista' }) {
  if (cargando) return <p className="pr-carga" role="status">Cargando {que}…</p>;
  if (!error) return null;
  return (
    <div className="no0" role="alert">
      <p>No pudimos cargar {que}. Revisa tu conexión e inténtalo otra vez.</p>
      <button type="button" className="ul pr-enl" onClick={onReintentar}>Reintentar</button>
    </div>
  );
}

export { ArrowRight, Search };

/** Herramientas que abren algo: [{ to, icono, nombre, texto }]. */
export function Herramientas({ items }) {
  return (
    <ul className="pr-her">
      {items.map((h) => (
        <li key={h.nombre}>
          <Link to={h.to}>
            <Icono de={h.icono} />
            <span><b>{h.nombre}</b><small>{h.texto}</small></span>
            <Flecha />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Casos ficticios para practicar: [{ to, titulo, datos, texto }]. */
export function Casos({ items }) {
  return (
    <ul className="pr-casos">
      {items.map((c) => (
        <li key={c.titulo}>
          <small>{c.datos}</small>
          <h3>{c.titulo}</h3>
          <p>{c.texto}</p>
          <Link className="ul" to={c.to} aria-label={`Resolver el caso: ${c.titulo}`}>Resolver el caso</Link>
        </li>
      ))}
    </ul>
  );
}

/** Pasos de un proceso, compactos: [{ titulo, texto }]. */
export function Proceso({ pasos }) {
  return (
    <ol className="pr-proc">
      {pasos.map((p, i) => (
        <li key={p.titulo}><i aria-hidden="true">{i + 1}</i><h3>{p.titulo}</h3><p>{p.texto}</p></li>
      ))}
    </ol>
  );
}
