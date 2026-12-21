/**
 * Piezas comunes de exámenes, casos clínicos y vademécum. Una sola forma de
 * presentar, preguntar, corregir y mostrar el resultado.
 */
import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronRight, Flag, X } from 'lucide-react';
import '../../styles/estudio.css';

const LETRAS = ['A', 'B', 'C', 'D', 'E', 'F'];

/** Encabezado de página: qué es, para qué sirve y, a la derecha, la acción. */
export function Encabezado({ migas = [], etiqueta, titulo, texto, datos = [], nota, children }) {
  return (
    <header className="es-cab">
      <div className={`es-ancho es-cab__rejilla ${children ? '' : 'es-cab__rejilla--sola'}`}>
        <div className="es-cab__texto">
          <nav className="es-migas" aria-label="Ruta de navegación">
            {migas.map(([t, a], i) => (
              <Fragment key={t}>
                {i > 0 && <ChevronRight size={14} aria-hidden="true" />}
                {a ? <Link to={a}>{t}</Link> : <span aria-current="page">{t}</span>}
              </Fragment>
            ))}
          </nav>
          {etiqueta && <p className="es-etiqueta">{etiqueta}</p>}
          <h1 className="es-h1">{titulo}</h1>
          {texto && <p className="es-entrada">{texto}</p>}
          {datos.length > 0 && <ul className="es-meta">{datos.map((d) => <li key={d}>{d}</li>)}</ul>}
          {nota && <p className="es-nota">{nota}</p>}
        </div>
        {children && <div className="es-cab__accion">{children}</div>}
      </div>
    </header>
  );
}

/** Elegir cómo practicar. `modos`: [{ id, titulo, texto, Icono }]. */
export function ElegirModo({ modos, valor, onCambio, nombre = 'modo' }) {
  return (
    <fieldset className="es-modos">
      <legend>¿Cómo quieres practicar?</legend>
      {modos.map(({ id, titulo, texto, Icono }) => (
        <label key={id} className="es-modo">
          <input type="radio" name={nombre} value={id} checked={valor === id} onChange={() => onCambio(id)} />
          <Icono size={20} aria-hidden="true" />
          <span><strong>{titulo}</strong><small>{texto}</small></span>
        </label>
      ))}
    </fieldset>
  );
}

/**
 * Opciones de selección única. `orden` lleva los índices originales en el
 * orden en que se muestran; `onElegir` devuelve el índice original.
 */
export function Opciones({ opciones, orden, elegida, correcta, revelar, onElegir, nombre, etiqueta, Texto = ({ texto }) => texto }) {
  return (
    <fieldset className="es-opciones" disabled={revelar}>
      <legend className="es-oculto">{etiqueta}</legend>
      {orden.map((k, pos) => {
        const estado = !revelar ? '' : k === correcta ? 'es-opcion--bien' : k === elegida ? 'es-opcion--mal' : 'es-opcion--apagada';
        return (
          <label key={k} className={`es-opcion ${estado}`}>
            <input type="radio" name={nombre} value={k} checked={elegida === k} onChange={() => onElegir(k)} />
            <span className="es-letra" aria-hidden="true">
              {estado === 'es-opcion--bien' ? <Check size={16} /> : estado === 'es-opcion--mal' ? <X size={16} /> : LETRAS[pos]}
            </span>
            <span className="es-opcion__texto">
              <Texto texto={opciones[k]} />
              {estado === 'es-opcion--bien' && <em>Respuesta correcta</em>}
              {estado === 'es-opcion--mal' && <em>Tu respuesta</em>}
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}

/** Explicación después de responder. `tono`: bien, mal o parcial. */
export function Retro({ tono, titulo, extra, children }) {
  return (
    <div className={`es-retro es-retro--${tono}`} role="status">
      <p className="es-retro__titulo"><span>{titulo}</span>{extra && <small>{extra}</small>}</p>
      {children}
    </div>
  );
}

/**
 * Barra para moverse entre preguntas. `estados[i]`: { estado, marcada }, con
 * estado bien, mal, parcial, lista o vacía. Sin `onIr` solo informa.
 */
export function Navegador({ estados, actual, onIr }) {
  const nombre = { bien: 'correcta', mal: 'incorrecta', parcial: 'parcialmente correcta', lista: 'respondida' };
  return (
    <ol className="es-nav" aria-label="Preguntas">
      {estados.map(({ estado, marcada }, i) => {
        const clase = `es-nav__n ${estado ? `es-nav__n--${estado}` : ''} ${i === actual ? 'es-nav__n--actual' : ''}`;
        const etiqueta = `Pregunta ${i + 1}, ${nombre[estado] || 'sin responder'}${marcada ? ', marcada para revisar' : ''}`;
        const dentro = <>{estado === 'bien' ? <Check size={14} aria-hidden="true" /> : estado === 'mal' ? <X size={14} aria-hidden="true" /> : i + 1}{marcada && <Flag className="es-nav__marca" size={11} aria-hidden="true" />}</>;
        return (
          <li key={i}>
            {onIr
              ? <button type="button" className={clase} aria-label={etiqueta} aria-current={i === actual ? 'step' : undefined} onClick={() => onIr(i)}>{dentro}</button>
              : <span className={clase} role="img" aria-label={etiqueta}>{dentro}</span>}
          </li>
        );
      })}
    </ol>
  );
}

/** Nota en anillo, con el mensaje y las acciones al lado. */
export function Resultado({ pct, cifra, unidad, titulo, texto, children }) {
  const tono = pct >= 80 ? 'bien' : pct >= 60 ? 'medio' : 'bajo';
  return (
    <section className={`es-tarjeta es-resultado es-resultado--${tono}`} aria-label="Resultado">
      <div className="es-anillo">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="52" />
          <circle cx="60" cy="60" r="52" pathLength="100" strokeDasharray={`${pct} 100`} />
        </svg>
        <p><strong>{cifra}</strong><span>{unidad}</span></p>
      </div>
      <div className="es-resultado__texto">
        <h2 tabIndex={-1}>{titulo}</h2>
        <p>{texto}</p>
        <div className="es-botones">{children}</div>
      </div>
    </section>
  );
}
