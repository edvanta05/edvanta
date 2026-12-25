/**
 * ============================================================
 *  PacientesPg.jsx — Piezas del rediseño de las páginas de pacientes
 *  (/contigo, /contigo/tiroides, /contigo/planes, /mi-cuidado,
 *  /feliz-sin-tiroides, /comunidades y /salud).
 *
 *  Usan las clases de styles/edvanta-sitio.css, que solo valen dentro
 *  de un contenedor .pg. Lo que el diseño no trae está en
 *  styles/edvanta-pacientes.css (.pg.pc). Los componentes anteriores
 *  del sitio (formularios, carruseles) van fuera de .pg.
 * ============================================================
 */

import { Link } from 'react-router-dom';
import {
  ArrowDown, ArrowRight, CalendarHeart, Check, ChevronDown, ChevronRight, Info, NotebookPen, Pill, Search, TestTube,
} from 'lucide-react';
import '../../styles/edvanta-sitio.css';
import '../../styles/edvanta-pacientes.css';
import { CONTIGO_HERRAMIENTAS, CONTIGO_RUTAS } from '../../data/edvanta/contigo';

const IMG = '/img/pacientes';

/**
 * Qué se anota en cada herramienta: el nombre del campo y una pista. No
 * son datos de nadie ni valores de ejemplo.
 */
const CAMPOS = {
  medicamentos: { icono: Pill, filas: [['Medicamento', 'El que te formularon'], ['Pauta indicada por tu médico', 'Dosis y horario'], ['Toma de hoy', 'Marcar como tomada']] },
  laboratorios: { icono: TestTube, filas: [['Examen', 'Por ejemplo, TSH'], ['Fecha', 'Día en que te lo hiciste'], ['Documento', 'Adjuntar el resultado']] },
  consulta: { icono: NotebookPen, filas: [['Lo que quiero lograr', 'Mi objetivo para esta consulta'], ['Mis preguntas', 'Una por línea'], ['Lo que he notado', 'Cambios desde la última vez']] },
  citas: { icono: CalendarHeart, filas: [['Con quién', 'Nombre del profesional'], ['Cuándo', 'Fecha y hora'], ['Temas para revisar', 'Los que no quiero olvidar']] },
};

/** Las cuatro herramientas privadas, con su dirección real y sus campos. */
export const HERRAMIENTAS = CONTIGO_HERRAMIENTAS
  .filter((h) => CAMPOS[h.id] && h.to)
  .map((h) => ({ ...h, ...CAMPOS[h.id] }));

/** El contenedor del diseño. */
export function Pg({ children, className = '' }) {
  return <div className={`pg pc ${className}`.trim()}>{children}</div>;
}

export function Icono({ de: I, className = '' }) {
  return <I className={`i ${className}`.trim()} aria-hidden="true" />;
}

/**
 * Un enlace del sitio, un ancla de la misma página o un enlace externo.
 * `to` puede traer ancla (/contigo/planes#interes): la resuelve IrAlAncla.
 */
export function Enlace({ to, href, externo = false, children, ...resto }) {
  if (to) return <Link to={to} {...resto}>{children}</Link>;
  const fuera = externo ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return <a href={href} {...fuera} {...resto}>{children}</a>;
}

/** Botón del diseño: texto y flecha en un círculo. tono: p | s | w */
export function Boton({ tono = 'p', icono = ArrowRight, className = '', children, ...resto }) {
  return (
    <Enlace className={`bt ${tono} ${className}`.trim()} {...resto}>
      {children}
      <i><Icono de={icono} /></i>
    </Enlace>
  );
}

export function BotonMas({ onClick, children = 'Mostrar más' }) {
  return (
    <button type="button" className="bt s" onClick={onClick}>
      {children}
      <i><Icono de={ChevronDown} /></i>
    </button>
  );
}

export function Migas({ items }) {
  return (
    <nav className="pc-migas" aria-label="Ruta de navegación">
      <div className="wrap"><ol>
        {items.map((it, i) => (
          <li key={it.label}>
            {i > 0 && <Icono de={ChevronRight} />}
            {it.to ? <Link to={it.to}>{it.label}</Link> : <span aria-current="page">{it.label}</span>}
          </li>
        ))}
      </ol></div>
    </nav>
  );
}

export function Antetitulo({ icono, children }) {
  return <span className="ey"><Icono de={icono} />{children}</span>;
}

/** La línea de seguridad bajo los botones. */
export function Aviso({ icono, children }) {
  return <ul className="pf"><li><Icono de={icono} />{children}</li></ul>;
}

/** Tarjeta flotante del héroe. Con `to` es un enlace. */
export function Flotante({ icono, arriba, texto, to }) {
  const dentro = (
    <>
      <Icono de={icono} />
      <span><small>{arriba}</small><strong>{texto}</strong></span>
      {to && <Icono de={ArrowRight} className="go2" />}
    </>
  );
  return to ? <Link to={to} className="fl">{dentro}</Link> : <div className="fl">{dentro}</div>;
}

/** Héroe con foto a todo el ancho; en el celular, un recorte propio. */
export function HeroFoto({ tono = 'l', estrecho = false, foto, alt, flotante, children }) {
  return (
    <section className={`ha ${tono}${estrecho ? ' nr' : ''}`} data-sin-revelado>
      <picture>
        <source media="(max-width:900px)" srcSet={`${IMG}/${foto}-movil.webp`} />
        <img
          className="ph"
          src={`${IMG}/${foto}.webp`}
          srcSet={`${IMG}/${foto}-1200.webp 1200w, ${IMG}/${foto}.webp 1920w`}
          sizes="100vw"
          width="1920"
          height="815"
          alt={alt}
          loading="eager"
          fetchpriority="high"
          decoding="async"
        />
      </picture>
      <div className="wrap">
        <div className="tx">{children}</div>
        {flotante}
      </div>
    </section>
  );
}

/**
 * Héroe sin foto, para las páginas de estado, de formulario y de datos.
 * Se pinta con el texto, sin esperar una imagen. `lado`: una caja a la
 * derecha (sin campos: los formularios van en SeccionFormulario).
 */
export function HeroTexto({ icono, antetitulo, titulo, lead, lado, children }) {
  return (
    <section className={`pc-ht${lado ? ' dos' : ''}`} data-sin-revelado>
      <div className="wrap">
        <div className="tx">
          {antetitulo && <Antetitulo icono={icono}>{antetitulo}</Antetitulo>}
          <h1 className="h1 sm">{titulo}</h1>
          {lead && <p className="ld">{lead}</p>}
          {children}
        </div>
        {lado}
      </div>
    </section>
  );
}

/**
 * Una nota con ícono. `caja`: con fondo, para lo que no hay que pasar por
 * alto. `tono`: «bien» o «mal» para el resultado de una acción. Los demás
 * atributos (role) pasan al párrafo.
 */
export function Nota({ icono = Info, caja = false, tono = '', children, ...resto }) {
  return (
    <p className={`pc-nota${caja ? ' caja' : ''}${tono ? ` ${tono}` : ''}`} {...resto}>
      <Icono de={icono} />
      <span>{children}</span>
    </p>
  );
}

/** Pasos numerados: [{ titulo, texto }] o textos sueltos. `fila`: en columnas. */
export function Pasos({ items, fila = false }) {
  return (
    <ol className={`pc-pasos${fila ? ' fila' : ''}`}>
      {items.map((p, i) => {
        const { titulo, texto } = typeof p === 'string' ? { titulo: p } : p;
        return (
          <li key={titulo}>
            <b aria-hidden="true">{i + 1}</b>
            <div>
              <h3>{titulo}</h3>
              {texto && <p>{texto}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** Lo que todavía no existe: lo dice, sin datos de ejemplo. */
export function EnPreparacion({ icono, titulo, children, acciones }) {
  return (
    <section className="s2 pl">
      <div className="wrap">
        <span className="ci"><Icono de={icono} /></span>
        <div className="s2h pc-cta">
          <h2>{titulo}</h2>
          <p>{children}</p>
        </div>
        {acciones && <div className="act">{acciones}</div>}
      </div>
    </section>
  );
}

/** La foto de los héroes de dos columnas (caja redondeada o arco). */
export function FotoHero({ foto, alt, ancho, alto }) {
  return (
    <img
      src={`${IMG}/${foto}.webp`}
      srcSet={`${IMG}/${foto}-600.webp 600w, ${IMG}/${foto}.webp ${ancho}w`}
      sizes="(max-width:900px) 90vw, 560px"
      width={ancho}
      height={alto}
      alt={alt}
      loading="eager"
      fetchpriority="high"
      decoding="async"
    />
  );
}

/** Buscador del héroe: filtra la lista de abajo; la flecha lleva a ella. */
export function BuscadorHero({ id, etiqueta, marcador, valor, onCambio, sugerencias, lista }) {
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        document.getElementById(lista)?.scrollIntoView({ block: 'start' });
      }}
    >
      <div className="fld">
        <Icono de={Search} />
        <label htmlFor={id} className="pc-fuera">{etiqueta}</label>
        <input id={id} type="search" autoComplete="off" value={valor} onChange={(e) => onCambio(e.target.value)} placeholder={marcador} />
        <button type="submit" className="go" aria-label="Ver resultados"><Icono de={ArrowDown} /></button>
      </div>
      <div className="pop">
        {sugerencias.map((s) => (
          <button key={s} type="button" onClick={() => onCambio(s)} aria-pressed={valor === s}>
            <Icono de={Search} />{s}
          </button>
        ))}
      </div>
    </form>
  );
}

export function ListaSi({ items }) {
  return (
    <ul className="pc-si">
      {items.map((x) => <li key={x}><Icono de={Check} /><span>{x}</span></li>)}
    </ul>
  );
}

/** Preguntas frecuentes: [{ q, a }]. */
export function Preguntas({ items }) {
  return (
    <div className="pc-faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary><h3>{f.q}</h3><Icono de={ChevronDown} /></summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

const NOMBRE_ACCION = 'Abrir la guía';

/**
 * Las rutas por condición. La abierta va destacada; las demás llevan a
 * su guía interactiva (/contigo/:ruta); su acompañamiento se prepara.
 */
export function RutasPorCondicion({ id, titulo, texto, conAbierta = true, enlace = true }) {
  const abierta = CONTIGO_RUTAS.find((r) => r.estado === 'disponible');
  const futuras = CONTIGO_RUTAS.filter((r) => r.estado !== 'disponible');
  return (
    <section className="s2 rt3" id={id}>
      <div className="wrap">
        <div className="pc-cab">
          <div className="s2h">
            <h2>{titulo}</h2>
            {texto && <p>{texto}</p>}
          </div>
          {enlace && <Link to="/contigo/rutas" className="lk">Ver las rutas <Icono de={ArrowRight} /></Link>}
        </div>
        {conAbierta && abierta && (
          <Link to={abierta.to} className="rt1">
            <div>
              <small>Disponible</small>
              <h3>{abierta.nombre}</h3>
              <span className="bt p">Entrar a la ruta<i><Icono de={ArrowRight} /></i></span>
            </div>
            <img src={`${IMG}/ruta-${abierta.slug}.webp`} width="255" height="255" loading="lazy" decoding="async" alt="" />
          </Link>
        )}
        <ul>
          {futuras.map((r) => (
            <li key={r.slug}>
              <Link to={r.to}>
                <img src={`${IMG}/ruta-${r.id}.webp`} width="255" height="255" loading="lazy" decoding="async" alt="" />
                <h3>{r.nombre}</h3>
                <small>Guía interactiva</small>
                <span className="ul">{NOMBRE_ACCION}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Texto a la izquierda y un formulario compartido a la derecha. */
export function SeccionFormulario({ id, lila = false, texto, children }) {
  return (
    <section id={id} className={`pc-form${lila ? ' lila' : ''}`}>
      <div>
        <Pg>{texto}</Pg>
        <div className="pc-form__caja">{children}</div>
      </div>
    </section>
  );
}
