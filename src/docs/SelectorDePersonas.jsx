/**
 * Elegir varias personas del equipo: buscador, lista con casillas y las
 * elegidas como fichas que se pueden quitar. Accesible con teclado (la
 * lista es un grupo de casillas reales).
 */
import { useId, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useAsync } from '../aula/hooks';
import { listarEquipo } from './api';
import { Avatar } from './piezas';

/** El equipo para elegir (solo administración): activas e invitadas. */
export function useEquipo(activo = true) {
  const r = useAsync(() => (activo ? listarEquipo({}) : Promise.resolve([])), [activo]);
  const personas = useMemo(() => (Array.isArray(r.data) ? r.data : r.data?.items || [])
    .filter((p) => p.status !== 'suspended')
    .map((p) => ({ id: p.id, nombre: p.nombre || `${p.firstName || ''} ${p.lastName || ''}`.trim() || p.email, email: p.email, status: p.status, cursos: p.cursos })), [r.data]);
  return { ...r, personas };
}

const sinTildes = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export function SelectorDePersonas({ label, hint, personas = [], value = [], onChange, cargando, error, vacio = 'Todavía no hay personas en el equipo.' }) {
  const [q, setQ] = useState('');
  const id = useId();
  const elegidos = new Set(value.map((p) => p.id));
  const visibles = personas.filter((p) => !q || sinTildes(`${p.nombre} ${p.email}`).includes(sinTildes(q)));
  const alternar = (p) => onChange(elegidos.has(p.id) ? value.filter((x) => x.id !== p.id) : [...value, p]);

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="text-sm font-semibold text-[var(--aula-text)]">{label}</legend>
      {hint && <p className="-mt-1 text-xs text-[var(--aula-muted)]">{hint}</p>}
      {value.length > 0 && (
        <ul className="flex flex-wrap gap-1.5" aria-label={`${label}: elegidas`}>
          {value.map((p) => (
            <li key={p.id} className="inline-flex items-center gap-1.5 rounded-full bg-[var(--aula-primary-soft)] py-0.5 pl-1 pr-1 text-xs font-semibold text-[var(--aula-primary)]">
              <Avatar persona={p} size="sm" />
              {p.nombre}
              <button type="button" onClick={() => alternar(p)} aria-label={`Quitar a ${p.nombre}`} className="inline-flex h-5 w-5 items-center justify-center rounded-full hover:bg-white">
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="rounded-[var(--aula-radius)] border border-[var(--aula-border-strong)] bg-white">
        <div className="relative border-b border-[var(--aula-border)]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--aula-muted)]" aria-hidden="true" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label={`Buscar en ${label.toLowerCase()}`}
            aria-controls={`${id}-lista`}
            placeholder="Buscar por nombre o correo"
            className="h-10 w-full rounded-t-[var(--aula-radius)] bg-transparent pl-9 pr-3 text-sm focus:outline-none"
          />
        </div>
        <div id={`${id}-lista`} className="max-h-56 overflow-y-auto p-1">
          {cargando && !personas.length && <p className="px-3 py-3 text-sm text-[var(--aula-muted)]" role="status">Cargando el equipo…</p>}
          {error && <p className="px-3 py-3 text-sm text-[var(--aula-danger)]" role="alert">{error.message}</p>}
          {!cargando && !error && !personas.length && <p className="px-3 py-3 text-sm text-[var(--aula-muted)]">{vacio}</p>}
          {personas.length > 0 && !visibles.length && <p className="px-3 py-3 text-sm text-[var(--aula-muted)]">Nadie coincide con «{q}».</p>}
          {visibles.map((p) => (
            <label key={p.id} className="flex cursor-pointer items-center gap-3 rounded-[var(--aula-radius-sm)] px-2.5 py-2 hover:bg-[var(--aula-surface-muted)]">
              <input type="checkbox" checked={elegidos.has(p.id)} onChange={() => alternar(p)} className="h-4 w-4 shrink-0 accent-[var(--aula-primary)]" />
              <Avatar persona={p} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">{p.nombre}</span>
                <span className="block truncate text-xs text-[var(--aula-muted)]">
                  {p.email}{p.status === 'invited' ? ' · invitación pendiente' : ''}
                </span>
              </span>
              {typeof p.cursos === 'number' && <span className="shrink-0 text-xs tabular-nums text-[var(--aula-muted)]">{p.cursos} {p.cursos === 1 ? 'curso' : 'cursos'}</span>}
            </label>
          ))}
        </div>
      </div>
    </fieldset>
  );
}
