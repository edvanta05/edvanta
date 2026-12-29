/** Una lista de frases cortas (resultados, habilidades, requisitos), una por fila. */
import { useEffect, useRef } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Button, IconButton } from '../../aula/ui/Button';

export default function ListaDeTextos({ etiqueta, uno, valor, onChange, error, soloLectura = false, max = 20, largo = 300 }) {
  const filas = valor?.length ? valor : [''];
  const caja = useRef(null);
  const nueva = useRef(false);
  useEffect(() => { if (!nueva.current) return; nueva.current = false; [...caja.current.querySelectorAll('input')].at(-1)?.focus(); }, [filas.length]);
  const agregar = () => { nueva.current = true; onChange([...filas, '']); };
  return (
    <fieldset ref={caja} className="flex flex-col gap-2">
      <legend className="mb-1.5 text-sm font-semibold">{etiqueta}</legend>
      {filas.map((v, i) => (
        // eslint-disable-next-line react/no-array-index-key
        <div key={i} className="flex items-center gap-1.5">
          <input value={v} maxLength={largo} readOnly={soloLectura} aria-label={`${uno} ${i + 1}`} onChange={(e) => onChange(filas.map((x, j) => (j === i ? e.target.value : x)))}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); if (!soloLectura && filas.length < max) agregar(); } }}
            className="h-10 min-w-0 flex-1 rounded-[var(--aula-radius)] border border-[var(--aula-border-strong)] bg-white px-3 text-sm" />
          {!soloLectura && <IconButton icon={Trash2} size="sm" label={`Quitar: ${uno.toLowerCase()} ${i + 1}`} disabled={filas.length === 1 && !v} onClick={() => onChange(filas.length === 1 ? [] : filas.filter((_, j) => j !== i))} />}
        </div>
      ))}
      {!soloLectura && filas.length < max && <Button size="sm" variant="ghost" icon={Plus} className="self-start" onClick={agregar}>Agregar</Button>}
      {error && <p role="alert" className="text-xs font-medium text-[var(--aula-danger)]">{error}</p>}
    </fieldset>
  );
}
