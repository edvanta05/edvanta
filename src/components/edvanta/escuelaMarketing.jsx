/**
 * ============================================================
 *  escuelaMarketing.jsx — Piezas compartidas de la Escuela de Marketing
 *
 *  El marco de sus seis páginas (encabezado del sitio, barra de la
 *  escuela, formulario de propuesta y referencias) y las piezas que se
 *  repiten: el campo «nombre de tu producto», las fotos y las escenas,
 *  que son fotos con una pieza montada encima en perspectiva.
 *
 *  Los estilos viven en styles/escuela-marketing.css, dentro de .k-pg.
 * ============================================================
 */

import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import { EDVANTA_EMAIL, waLink } from '../../config/links';
import {
  PAGINAS_ESCUELA_MARKETING, PROPUESTA, fotoMarketing, jsonLdDePagina, mensajeDePropuesta, paginaMarketing, referenciasDe,
} from '../../data/edvanta/escuelaMarketing';
import { ESCUELA_MARKETING } from '../../data/edvanta/marketing';
import { trackEvent } from '../../utils/analytics';
import { updatePageSeo } from '../../utils/seo';
import '../../styles/escuela-marketing.css';

const LARGO_PRODUCTO = 24;
const LARGO_EMPRESA = 40;

const Proyecto = createContext(null);
/** Lo que la persona escribe: se comparte entre el campo de arriba, las muestras y el formulario. */
export const useProyecto = () => useContext(Proyecto);

/** Tamaño del nombre del producto para que quepa en `ancho`, entre `min` y `max` píxeles. */
export function tamanoDeMarca(marca, ancho, min, max) {
  const letras = Math.max(marca.length, 4);
  return { fontSize: `${Math.round(Math.max(min, Math.min(max, ancho / (letras * 0.6))) * 10) / 10}px` };
}

/** Texto con citas: «…citaban.[1]» → superíndice 1. */
export function ConCitas({ children }) {
  return String(children).split(/\[(\d)\]/).map((t, i) => (i % 2 ? <sup key={`c${t}`}>{t}</sup> : t));
}

/** Foto de la escuela, con sus medidas y su versión pequeña. */
export function Imagen({ foto, alt, sizes = '(max-width: 640px) 90vw, (max-width: 1020px) 90vw, 620px', prioridad = false, ...rest }) {
  const datos = fotoMarketing(foto);
  return (
    <img
      {...datos}
      sizes={datos.srcSet ? sizes : undefined}
      alt={alt}
      decoding="async"
      {...(prioridad ? { fetchpriority: 'high' } : { loading: 'lazy' })}
      {...rest}
    />
  );
}

/**
 * Foto con piezas montadas encima. Las piezas están dibujadas en los
 * píxeles de la foto original; --k las reduce al ancho de la pantalla.
 */
export function Escena({ tipo, children }) {
  const caja = useRef(null);
  useLayoutEffect(() => {
    const el = caja.current;
    if (!el) return undefined;
    const medir = () => {
      const ancho = parseFloat(getComputedStyle(el).getPropertyValue('--w'));
      if (ancho && el.clientWidth) el.style.setProperty('--k', el.clientWidth / ancho);
    };
    medir();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const ojo = new ResizeObserver(medir);
    ojo.observe(el);
    return () => ojo.disconnect();
  }, []);
  return <div ref={caja} className={`k-st e-${tipo}`}><div className="k-in">{children}</div></div>;
}

const Flecha = () => <i aria-hidden="true"><ArrowRight className="i" /></i>;

/** Botón de la escuela. tono: 1 (verde), 2 (blanco), 3 (blanco con borde). */
export function BotonK({ to, href, tono = 1, flecha = true, className = '', children, ...rest }) {
  const datos = { className: `k-b k-b${tono} ${className}`.trim(), ...rest };
  const dentro = <>{children}{flecha && <Flecha />}</>;
  if (to) return <Link to={to} {...datos}>{dentro}</Link>;
  if (href) return <a href={href} {...datos}>{dentro}</a>;
  return <button type="button" {...datos}>{dentro}</button>;
}

/** Lleva al formulario de la misma página. */
export const BotonPedir = (props) => <BotonK href="#pedir" {...props} />;

/** Grupo de opciones: una marcada a la vez. */
export function Opciones({ items, activa, alElegir, etiqueta, className }) {
  return (
    <div className={className} role="group" aria-label={etiqueta}>
      {items.map((t, i) => (
        <button key={t} type="button" className={i === activa ? 'on' : undefined} aria-pressed={i === activa} onClick={() => alElegir(i)}>{t}</button>
      ))}
    </div>
  );
}

export function CampoProducto({ etiqueta, className }) {
  const { producto, setProducto } = useProyecto();
  return (
    <label className={className}>
      {etiqueta}
      <input type="text" value={producto} placeholder="Nombre de tu producto" maxLength={LARGO_PRODUCTO} autoComplete="off" onChange={(e) => setProducto(e.target.value.slice(0, LARGO_PRODUCTO))} />
    </label>
  );
}

export function CampoEmpresa({ etiqueta, className, largo = LARGO_EMPRESA }) {
  const { empresa, setEmpresa } = useProyecto();
  return (
    <label className={className}>
      {etiqueta}
      <input type="text" value={empresa} placeholder="Nombre de tu empresa" maxLength={largo} autoComplete="organization" onChange={(e) => setEmpresa(e.target.value.slice(0, largo))} />
    </label>
  );
}

/** La barra de la escuela: sus páginas y el botón que lleva al formulario. */
function BarraDeLaEscuela({ actual }) {
  const lista = useRef(null);
  const [portada, ...secciones] = PAGINAS_ESCUELA_MARKETING;
  // En el celular la barra se desliza: la página abierta queda a la vista.
  useEffect(() => {
    const caja = lista.current;
    const marcada = caja?.querySelector('[aria-current]');
    if (!marcada) return;
    const inicio = marcada.offsetLeft - caja.offsetLeft;
    if (inicio + marcada.offsetWidth > caja.clientWidth) caja.scrollLeft = inicio - 24;
  }, [actual]);
  const enlace = (p, className = '') => (
    <Link key={p.id} to={p.ruta} className={`${className}${p.id === actual ? ' on' : ''}`.trim() || undefined} aria-current={p.id === actual ? 'page' : undefined}>{p.menu}</Link>
  );
  return (
    <nav className="k-sn" aria-label="Escuela de Marketing">
      <div className="k-w">
        {enlace(portada, 'k-ho')}
        <div className="k-sl" ref={lista}>{secciones.map((p) => enlace(p))}</div>
        <BotonPedir flecha={false} className="k-bs1">Pedir propuesta</BotonPedir>
      </div>
    </nav>
  );
}

function FormularioDePropuesta({ pagina }) {
  const { producto, empresa } = useProyecto();
  const [necesidades, setNecesidades] = useState(pagina.necesidad === null ? [] : [pagina.necesidad]);
  const [fecha, setFecha] = useState(PROPUESTA.fechas[0]);
  const mensaje = mensajeDePropuesta({ producto, empresa, necesidades, fecha });
  const alternar = (i) => setNecesidades((n) => (n.includes(i) ? n.filter((x) => x !== i) : [...n, i]));
  return (
    <section className="k-fo" id="pedir">
      <div className="k-w">
        <div className="k-fl">
          <h2>{PROPUESTA.titulo}</h2>
          <p>{PROPUESTA.texto}</p>
          <blockquote><p>{mensaje}</p><cite>Así llega tu mensaje</cite></blockquote>
        </div>
        <div className="k-ff">
          <CampoProducto etiqueta="Producto o proyecto" />
          <CampoEmpresa etiqueta="Empresa" />
          <fieldset>
            <legend>Qué necesitas</legend>
            <div className="k-ch">
              {PROPUESTA.necesidades.map((t, i) => (
                <button key={t} type="button" className={necesidades.includes(i) ? 'on' : undefined} aria-pressed={necesidades.includes(i)} onClick={() => alternar(i)}>{t}</button>
              ))}
            </div>
          </fieldset>
          <label>
            Para cuándo
            <select value={fecha} onChange={(e) => setFecha(e.target.value)}>
              {PROPUESTA.fechas.map((f) => <option key={f}>{f}</option>)}
            </select>
          </label>
          <BotonK href={waLink(mensaje)} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_click', { origen: 'escuela-marketing', pagina: pagina.id })}>Enviar por WhatsApp</BotonK>
          <p className="k-no">También puedes escribir a <a href={`mailto:${EDVANTA_EMAIL}`}>{EDVANTA_EMAIL}</a></p>
        </div>
      </div>
    </section>
  );
}

function Referencias({ pagina }) {
  const lista = referenciasDe(pagina);
  if (!lista.length) return null;
  return (
    <section className="k-re" id="referencias">
      <div className="k-w">
        <h2>Referencias</h2>
        <ol>
          {lista.map((r) => (
            <li key={r.doi}><p>{r.texto} <a href={r.url} target="_blank" rel="noopener noreferrer">doi:{r.doi}</a></p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** El marco de cada página. `escuela` es su ficha, con lo que se haya cambiado en Studio. */
export default function MarcoEscuela({ id, escuela = ESCUELA_MARKETING, children }) {
  const pagina = paginaMarketing(id);
  const [producto, setProducto] = useState('');
  const [empresa, setEmpresa] = useState('');

  useEffect(() => {
    updatePageSeo({
      title: id === 'escuela' ? `${escuela.nombre} | Edvanta` : pagina.seoTitulo,
      description: pagina.descripcion,
      canonical: `https://edvanta.co${pagina.ruta}`,
      image: `https://edvanta.co${id === 'escuela' ? escuela.imagen : fotoMarketing(pagina.foto).src}`,
      imageAlt: id === 'escuela' ? escuela.imagenAlt : undefined,
      jsonLdId: 'escuela-marketing',
      jsonLd: jsonLdDePagina(pagina, { escuela }),
    });
  }, [id, pagina, escuela]);

  const valor = useMemo(() => ({
    producto, setProducto, empresa, setEmpresa, marca: producto.trim() || 'Tu producto', enFrase: producto.trim() || 'tu producto',
  }), [producto, empresa]);

  return (
    <div className="k-escuela min-h-screen bg-white">
      <SiteHeader />
      <Proyecto.Provider value={valor}>
        <div className="k-pg">
          <BarraDeLaEscuela actual={id} />
          <main>
            {children}
            <FormularioDePropuesta pagina={pagina} />
            <Referencias pagina={pagina} />
          </main>
        </div>
      </Proyecto.Provider>
      <SiteFooter />
    </div>
  );
}

/** El título de la página con su segunda parte resaltada. */
export function Titular({ partes }) {
  return <h1>{partes[0]} <em>{partes[1]}</em></h1>;
}
