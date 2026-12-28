/**
 * Piezas de la cinta y los menús del editor: botones (pequeños y grandes),
 * grupos con su nombre, menús desplegables, paleta de colores y el
 * selector de tamaño de tabla.
 */
import {
  cloneElement, useCallback, useEffect, useId, useRef, useState,
} from 'react';
import { ChevronDown, X } from 'lucide-react';

const sinPerderSeleccion = (e) => e.preventDefault();

export function BotonCinta({
  icon: Icon, label, onClick, activo, disabled, atajo, grande = false, texto, className = '', ...rest
}) {
  const titulo = atajo ? `${label} (${atajo})` : label;
  return (
    <button
      type="button"
      aria-label={texto && grande ? undefined : titulo}
      title={titulo}
      aria-pressed={activo === undefined ? undefined : Boolean(activo)}
      disabled={disabled}
      onMouseDown={sinPerderSeleccion}
      onClick={onClick}
      className={`${grande ? 'ed-cb-grande' : 'ed-cb'} ${activo ? 'is-activo' : ''} ${className}`}
      {...rest}
    >
      {Icon && <Icon className={grande ? 'h-5 w-5' : 'h-4 w-4'} aria-hidden="true" />}
      {texto && <span>{texto}</span>}
    </button>
  );
}

export function GrupoCinta({ titulo, children, className = '' }) {
  return (
    <div role="group" aria-label={titulo} className={`ed-grupo ${className}`}>
      <div className="ed-grupo-cuerpo">{children}</div>
      <p className="ed-grupo-titulo" aria-hidden="true">{titulo}</p>
    </div>
  );
}

/** Cierra al hacer clic fuera o con Escape. */
function useCerrarFuera(abierto, cerrar, refs) {
  useEffect(() => {
    if (!abierto) return undefined;
    const fuera = (e) => {
      if (refs.some((r) => r.current?.contains(e.target))) return;
      cerrar();
    };
    const tecla = (e) => { if (e.key === 'Escape') { e.stopPropagation(); cerrar(true); } };
    document.addEventListener('mousedown', fuera);
    document.addEventListener('keydown', tecla, true);
    return () => {
      document.removeEventListener('mousedown', fuera);
      document.removeEventListener('keydown', tecla, true);
    };
  }, [abierto, cerrar]); // eslint-disable-line react-hooks/exhaustive-deps
}

/**
 * Botón que abre un panel flotante (menú, paleta, tabla…).
 * `children` es una función (cerrar) => contenido.
 */
export function Desplegable({
  icon: Icon, label, texto, grande = false, activo, disabled, children, align = 'left', ancho, atajo, muestra, className = '',
}) {
  const [abierto, setAbierto] = useState(false);
  const boton = useRef(null);
  const panel = useRef(null);
  const id = useId();
  const cerrar = useCallback((devolverFoco) => {
    setAbierto(false);
    if (devolverFoco) boton.current?.focus();
  }, []);
  useCerrarFuera(abierto, cerrar, [boton, panel]);
  useEffect(() => {
    if (abierto) requestAnimationFrame(() => panel.current?.querySelector('button, input, select, [tabindex="0"]')?.focus());
  }, [abierto]);
  const titulo = atajo ? `${label} (${atajo})` : label;
  return (
    <div className={`ed-desplegable ${className}`}>
      <button
        ref={boton}
        type="button"
        title={titulo}
        aria-label={texto && grande ? undefined : titulo}
        aria-haspopup="true"
        aria-expanded={abierto}
        aria-controls={abierto ? id : undefined}
        disabled={disabled}
        onMouseDown={sinPerderSeleccion}
        onClick={() => setAbierto((v) => !v)}
        className={`${grande ? 'ed-cb-grande' : 'ed-cb ed-cb-flecha'} ${activo ? 'is-activo' : ''}`}
      >
        {Icon && (
          <span className="relative inline-flex">
            <Icon className={grande ? 'h-5 w-5' : 'h-4 w-4'} aria-hidden="true" />
            {muestra && <span className="ed-muestra" style={{ background: muestra }} aria-hidden="true" />}
          </span>
        )}
        {texto && <span>{texto}</span>}
        <ChevronDown className="h-3 w-3 opacity-70" aria-hidden="true" />
      </button>
      {abierto && (
        <div ref={panel} id={id} className={`ed-flotante ${align === 'right' ? 'right-0' : 'left-0'}`} style={ancho ? { width: ancho } : undefined}>
          {children(cerrar)}
        </div>
      )}
    </div>
  );
}

/** Opción de un menú desplegable. */
export function OpcionMenu({ icon: Icon, children, descripcion, onClick, activo, atajo, peligro }) {
  return (
    <button type="button" className={`ed-opcion ${activo ? 'is-activo' : ''} ${peligro ? 'is-peligro' : ''}`} onMouseDown={sinPerderSeleccion} onClick={onClick}>
      {Icon && <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />}
      <span className="min-w-0 flex-1 text-left">
        <span className="block">{children}</span>
        {descripcion && <span className="block text-xs font-normal text-[var(--aula-muted)]">{descripcion}</span>}
      </span>
      {atajo && <kbd className="ed-kbd">{atajo}</kbd>}
    </button>
  );
}

/** Paleta de colores con «Automático» y color personalizado. */
export function Paleta({ colores, actual, onElegir, onQuitar, etiquetaQuitar = 'Automático', titulo }) {
  const [propio, setPropio] = useState(actual && /^#[0-9a-f]{6}$/i.test(actual) ? actual : '#082e86');
  return (
    <div className="flex flex-col gap-2 p-2" role="group" aria-label={titulo}>
      <button type="button" className="ed-opcion" onMouseDown={sinPerderSeleccion} onClick={onQuitar}>
        <X className="h-4 w-4" aria-hidden="true" /><span>{etiquetaQuitar}</span>
      </button>
      <div className="grid grid-cols-6 gap-1.5">
        {colores.map((c) => (
          <button
            key={c.valor}
            type="button"
            title={c.nombre}
            aria-label={c.nombre}
            aria-pressed={String(actual || '').toLowerCase() === c.valor.toLowerCase()}
            onMouseDown={sinPerderSeleccion}
            onClick={() => onElegir(c.valor)}
            className="ed-color"
            style={{ background: c.valor }}
          />
        ))}
      </div>
      <label className="flex items-center gap-2 text-xs font-semibold text-[var(--aula-muted)]">
        <input type="color" value={propio} onChange={(e) => setPropio(e.target.value)} className="h-7 w-9 cursor-pointer rounded border border-[var(--aula-border)]" aria-label="Color personalizado" />
        <button type="button" className="ed-boton-sec !h-7 !px-2 !text-xs" onMouseDown={sinPerderSeleccion} onClick={() => onElegir(propio)}>Usar este color</button>
      </label>
    </div>
  );
}

/** Cuadrícula para elegir filas y columnas de una tabla nueva. */
export function SelectorDeTabla({ onElegir }) {
  const [sobre, setSobre] = useState({ f: 3, c: 3 });
  const MAX = 8;
  return (
    <div className="p-2">
      <p className="mb-2 text-xs font-semibold text-[var(--aula-muted)]" aria-live="polite">Tabla de {sobre.f} × {sobre.c}</p>
      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${MAX}, 1.1rem)` }} role="grid" aria-label="Tamaño de la tabla">
        {Array.from({ length: MAX * MAX }, (_, i) => {
          const f = Math.floor(i / MAX) + 1;
          const c = (i % MAX) + 1;
          const dentro = f <= sobre.f && c <= sobre.c;
          return (
            <button
              // eslint-disable-next-line react/no-array-index-key
              key={i}
              type="button"
              aria-label={`${f} filas por ${c} columnas`}
              tabIndex={f === sobre.f && c === sobre.c ? 0 : -1}
              onMouseEnter={() => setSobre({ f, c })}
              onFocus={() => setSobre({ f, c })}
              onKeyDown={(e) => {
                const mov = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] }[e.key];
                if (!mov) return;
                e.preventDefault();
                const nf = Math.min(MAX, Math.max(1, f + mov[0]));
                const nc = Math.min(MAX, Math.max(1, c + mov[1]));
                setSobre({ f: nf, c: nc });
                e.currentTarget.parentElement.children[(nf - 1) * MAX + (nc - 1)]?.focus();
              }}
              onMouseDown={sinPerderSeleccion}
              onClick={() => onElegir(f, c)}
              className={`h-4 w-4 rounded-sm border ${dentro ? 'border-[var(--aula-secondary)] bg-[var(--aula-secondary-soft)]' : 'border-[var(--aula-border-strong)] bg-white'}`}
            />
          );
        })}
      </div>
      <p className="mt-2 text-xs text-[var(--aula-muted)]">La primera fila queda como títulos de columna.</p>
    </div>
  );
}

/** Pone la etiqueta accesible a un control nativo pequeño de la cinta. */
export function ControlCinta({ etiqueta, children }) {
  return cloneElement(children, { 'aria-label': etiqueta, title: etiqueta });
}
