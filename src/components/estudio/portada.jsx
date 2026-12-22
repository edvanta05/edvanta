/**
 * Piezas de las portadas de exámenes, casos clínicos y vademécum: buscar,
 * filtrar y elegir. Se usan con <Encabezado> y viven dentro de `.es`.
 */
import { useId } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';

/** Caja de búsqueda que filtra la lista de la misma página. */
export function BuscarEnLista({ etiqueta, ejemplo, valor, onCambio }) {
  const id = useId();
  return (
    <div className="es-buscar" role="search">
      <label htmlFor={id}>{etiqueta}</label>
      <div className="es-buscar__caja">
        <Search size={20} aria-hidden="true" />
        <input id={id} type="text" autoComplete="off" placeholder={ejemplo} value={valor} onChange={(e) => onCambio(e.target.value)} />
        {valor && <button type="button" className="es-buscar__borrar" aria-label="Borrar la búsqueda" onClick={() => onCambio('')}><X size={18} aria-hidden="true" /></button>}
      </div>
    </div>
  );
}

/** Filtros de una sola elección. `opciones`: [[valor, texto, cuántos]]. */
export function Filtros({ etiqueta, opciones, valor, onCambio }) {
  return (
    <div className="es-filtros" role="group" aria-label={etiqueta}>
      {opciones.map(([v, texto, n]) => (
        <button key={v} type="button" aria-pressed={valor === v} onClick={() => onCambio(v)}>
          {texto}{n !== undefined && <span>{n}</span>}
        </button>
      ))}
    </div>
  );
}

/**
 * Tarjeta de práctica. `antes` completa el nombre para lector de pantalla y
 * buscadores («Examen de»), porque repetirlo en cada tarjeta estorba al ojo.
 */
export function Tarjeta({ ruta, antes, titulo, texto, datos = [], estado, Icono }) {
  return (
    <li className={`es-carta ${Icono ? 'es-carta--icono' : ''}`}>
      {Icono && <span className="es-icono"><Icono size={22} aria-hidden="true" /></span>}
      <h3><Link to={ruta}>{antes && <><span className="es-oculto">{antes}</span>{' '}</>}{titulo}</Link></h3>
      {texto && <p>{texto}</p>}
      <div className="es-carta__pie">
        <span>{datos.join(' · ')}</span>
        {estado ? <strong>{estado}</strong> : <ArrowRight size={18} aria-hidden="true" />}
      </div>
    </li>
  );
}

/** Título de un grupo de tarjetas, con su icono. */
export function TituloDeGrupo({ Icono, titulo, texto }) {
  return (
    <div className="es-grupo__cabeza">
      <span className="es-icono"><Icono size={22} aria-hidden="true" /></span>
      <div><h2>{titulo}</h2>{texto && <p>{texto}</p>}</div>
    </div>
  );
}

/** Aviso cuando la búsqueda no encuentra nada, con la salida a la mano. */
export function SinResultados({ children, onLimpiar }) {
  return (
    <div className="es-vacio">
      <p>{children}</p>
      <button type="button" className="es-boton es-boton--suave" onClick={onLimpiar}>Ver todos</button>
    </div>
  );
}
