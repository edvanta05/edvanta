import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { RichText } from './RichText';
import { partir, unir } from './tramos';

const Editor = lazy(() => import('./RichTextEditor'));

function UnTramo(props) {
  return (
    <Suspense
      fallback={(
        <div className="flex flex-col gap-1.5">
          {props.label && <span className="text-sm font-semibold">{props.label}</span>}
          <div role="status" className="h-40 animate-pulse rounded-[var(--aula-radius)] border border-[var(--aula-border)] bg-[var(--aula-surface-muted)]">
            <span className="sr-only">Cargando el editor</span>
          </div>
        </div>
      )}
    >
      <Editor {...props} />
    </Suspense>
  );
}

/**
 * Editor de texto enriquecido, cargado solo cuando se necesita.
 *
 * El editor no conoce tablas, desplegables ni imágenes: al escribir los
 * aplanaría. Por eso, si el texto los trae, esos tramos quedan fijos y se
 * escribe antes y después de ellos.
 */
export function RichTextField({ value, onChange, label, headings = true, ...p }) {
  const [tramos, setTramos] = useState(() => partir(value, { titulos: headings }));
  // Lo último que salió de aquí: si llega otra cosa (descartar, recargar), se vuelve a partir.
  const propio = useRef(value);
  useEffect(() => { if (value !== propio.current) { propio.current = value; setTramos(partir(value, { titulos: headings })); } }, [value, headings]);
  const emitir = (html) => { propio.current = html; onChange(html); };
  if (tramos.length === 1) return <UnTramo {...p} label={label} headings={headings} value={value} onChange={emitir} />;
  const poner = (i) => (html) => { const n = tramos.map((t, k) => (k === i ? { ...t, html } : t)); setTramos(n); emitir(unir(n)); };
  return (
    <div className="flex flex-col gap-2">
      {tramos.map((t, i) => (t.fijo ? (
        <div key={i} className="max-h-80 overflow-auto rounded-2xl border border-dashed border-[var(--aula-border-strong)] p-3">
          <p className="mb-2 text-xs text-[var(--aula-muted)]">Este tramo lleva tabla, desplegable o imagen: se conserva tal cual y aquí no se edita.</p>
          <RichText html={t.html} />
        </div>
      ) : <UnTramo key={i} {...p} minHeight={i ? 60 : p.minHeight} required={!i && p.required} headings={headings} label={i ? `${label}, continuación` : label} value={t.html} onChange={poner(i)} />))}
    </div>
  );
}
