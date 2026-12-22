/**
 * Piezas chicas de la ficha de curso (diseño «Curso y clase», dic-2026).
 * Van dentro de .pg y usan las clases de styles/edvanta-curso.css.
 */
import { ArrowRight } from 'lucide-react';

const ESTRELLA = 'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z';

export const Estrella = ({ className = 'i' }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true"><path d={ESTRELLA} /></svg>
);

const Cinco = () => (
  <svg viewBox="0 0 130 24" aria-hidden="true">
    {[1, 27, 53, 79, 105].map((x) => <path key={x} transform={`translate(${x} 0)`} d={ESTRELLA} />)}
  </svg>
);

/** Cinco estrellas con el relleno exacto. El texto lo pone quien la usa. */
export const Estrellas = ({ valor }) => (
  <span className="r5" aria-hidden="true">
    <Cinco />
    <i style={{ width: `${Math.max(0, Math.min(100, valor * 20))}%` }}><Cinco /></i>
  </span>
);

export const conComa = (n) => String(n).replace('.', ',');

/** «1 opinión», «12 opiniones». */
export const plural = (n, uno, varios) => `${Number(n).toLocaleString('es-CO')} ${Number(n) === 1 ? uno : varios}`;

/** Botón que hace algo (no navega), con el estado de espera. */
export function BotonAccion({ tono = 'p', cargando = false, espera = 'Un momento…', icono: Icono = ArrowRight, children, type = 'button', ...rest }) {
  return (
    <button type={type} className={`bt ${tono}`} disabled={cargando} aria-busy={cargando || undefined} {...rest}>
      {cargando ? espera : children}
      <i aria-hidden="true"><Icono className="i" /></i>
    </button>
  );
}

export const fechaLarga = (iso) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });
};
