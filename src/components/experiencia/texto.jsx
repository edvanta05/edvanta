/**
 * Texto de la clase: **negrita** y citas Vancouver, sin HTML.
 * Las citas solo se enlazan cuando la clase usa ese estilo.
 */
import { createContext, useContext } from 'react';
import { partirCitas } from '../../../api/lib/citas-vancouver.js';

/** { idBase, vancouver } de la clase que se está dibujando. */
export const Citas = createContext({ idBase: 'exp', vancouver: false });

/** Va al elemento, le da el foco y lo deja a la vista. */
export function irA(id) {
  const nodo = document.getElementById(id);
  if (!nodo) return;
  nodo.scrollIntoView({ block: 'center', behavior: 'instant' });
  nodo.focus?.({ preventScroll: true });
}

let ultimaCita = null;

/** Vuelve a la cita desde la que se llegó o, si no hubo, a la primera de esa referencia. */
export function volverAlTexto(idBase, n) {
  const propia = ultimaCita?.isConnected && ultimaCita.dataset.citas?.split(' ').includes(String(n)) ? ultimaCita : null;
  const cita = propia || document.querySelector(`[data-citas-de="${idBase}"][data-citas~="${n}"]`);
  cita?.scrollIntoView({ block: 'center', behavior: 'instant' });
  cita?.focus({ preventScroll: true });
}

function Cita({ numeros, texto }) {
  const { idBase } = useContext(Citas);
  const una = numeros.length === 1;
  return (
    <sup className="exp-cita">
      <a href={`#${idBase}-ref-${numeros[0]}`} data-citas-de={idBase} data-citas={numeros.join(' ')}
        aria-label={una ? `Referencia ${numeros[0]}` : `Referencias ${numeros.join(', ')}`}
        onClick={(e) => { e.preventDefault(); ultimaCita = e.currentTarget; irA(`${idBase}-ref-${numeros[0]}`); }}>
        [{texto.replaceAll(',', ', ')}]
      </a>
    </sup>
  );
}

const negritas = (t, clave) => t.split(/(\*\*[^*]+\*\*)/g).filter(Boolean).map((p, i) => (p.startsWith('**') && p.endsWith('**')
  ? <strong key={`${clave}-${i}`}>{p.slice(2, -2)}</strong>
  : <span key={`${clave}-${i}`}>{p}</span>));

export function Rico({ children }) {
  const { vancouver } = useContext(Citas);
  const t = String(children || '');
  if (!vancouver) return negritas(t, 't');
  return partirCitas(t).map((p, i) => (p.numeros
    ? <Cita key={i} numeros={p.numeros} texto={p.cita} />
    : negritas(p.texto.replace(/\s+$/, (s) => (i < partirCitas(t).length - 1 ? '\u2060' : s)), i)));
}

export function Encabezado({ icono: Icono, eyebrow, titulo, id }) {
  return (
    <header className="exp-encabezado">
      <span className="exp-encabezado__icono" aria-hidden="true"><Icono size={18} strokeWidth={2.2} /></span>
      <div>
        {eyebrow && <p className="exp-eyebrow">{eyebrow}</p>}
        <h2 id={id} className="exp-h2"><Rico>{titulo}</Rico></h2>
      </div>
    </header>
  );
}
