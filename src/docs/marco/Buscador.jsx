/**
 * Búsqueda global de clases (GET /api/aula/docs/buscar). Patrón
 * «combobox» con lista: flechas para recorrer, Enter para abrir, Escape
 * para cerrar. «/» o Ctrl+K llevan el foco al buscador desde cualquier
 * parte del estudio.
 */
import { useEffect, useId, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Loader2, Search, X } from 'lucide-react';
import { useDebounced } from '../../aula/hooks';
import { buscar } from '../api';
import { ruta } from '../base';

export default function Buscador({ className = '' }) {
  const [q, setQ] = useState('');
  const [abierto, setAbierto] = useState(false);
  const [estado, setEstado] = useState({ cargando: false, items: [], error: null, para: '' });
  const [activo, setActivo] = useState(-1);
  const termino = useDebounced(q.trim(), 250);
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const cajaRef = useRef(null);
  const id = useId();

  useEffect(() => {
    if (termino.length < 2) { setEstado({ cargando: false, items: [], error: null, para: '' }); return undefined; }
    let vivo = true;
    setEstado((s) => ({ ...s, cargando: true, error: null }));
    buscar(termino)
      .then((items) => { if (vivo) { setEstado({ cargando: false, items: Array.isArray(items) ? items : items?.items || [], error: null, para: termino }); setActivo(-1); } })
      .catch((error) => { if (vivo) setEstado({ cargando: false, items: [], error, para: termino }); });
    return () => { vivo = false; };
  }, [termino]);

  // «/» o Ctrl+K enfocan el buscador (salvo si ya se está escribiendo en otro campo).
  useEffect(() => {
    const onKey = (e) => {
      const escribiendo = e.target.closest?.('input, textarea, select, [contenteditable="true"]');
      if ((e.key === '/' && !escribiendo) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!abierto) return undefined;
    const onDown = (e) => { if (!cajaRef.current?.contains(e.target)) setAbierto(false); };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [abierto]);

  const abrir = (item) => {
    setAbierto(false);
    setQ('');
    navigate(ruta(`/cursos/${item.courseId}/clases/${item.lessonId}`));
  };

  const { items } = estado;
  const mostrar = abierto && termino.length >= 2;
  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setAbierto(true); setActivo((i) => Math.min(items.length - 1, i + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActivo((i) => Math.max(-1, i - 1)); }
    else if (e.key === 'Enter' && activo >= 0 && items[activo]) { e.preventDefault(); abrir(items[activo]); }
    else if (e.key === 'Escape') { if (abierto) { e.preventDefault(); setAbierto(false); } else if (q) setQ(''); }
  };

  return (
    <div ref={cajaRef} className={`relative ${className}`}>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--aula-muted)]" aria-hidden="true" />
      <input
        ref={inputRef}
        type="search"
        role="combobox"
        aria-expanded={mostrar}
        aria-controls={`${id}-resultados`}
        aria-autocomplete="list"
        aria-activedescendant={mostrar && activo >= 0 ? `${id}-r${activo}` : undefined}
        aria-label="Buscar clases por título o contenido"
        placeholder="Buscar clases…"
        value={q}
        onChange={(e) => { setQ(e.target.value); setAbierto(true); }}
        onFocus={() => setAbierto(true)}
        onKeyDown={onKeyDown}
        className="h-10 w-full rounded-full border border-[var(--aula-border-strong)] bg-[var(--aula-surface-muted)] pl-9 pr-16 text-sm transition-colors [&::-webkit-search-cancel-button]:hidden focus:border-[var(--aula-primary)] focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-[var(--aula-primary-soft)]"
      />
      <span className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 items-center gap-1 sm:flex">
        {estado.cargando && <Loader2 className="h-4 w-4 animate-spin text-[var(--aula-muted)]" aria-hidden="true" />}
        {!q && <kbd className="rounded border border-[var(--aula-border-strong)] bg-white px-1.5 text-[11px] font-semibold text-[var(--aula-subtle)]">/</kbd>}
      </span>
      {q && (
        <button type="button" onClick={() => { setQ(''); inputRef.current?.focus(); }} aria-label="Limpiar búsqueda"
          className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[var(--aula-muted)] hover:bg-[var(--aula-neutral-soft)] hover:text-[var(--aula-text)]">
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
      {mostrar && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-[var(--aula-radius)] border border-[var(--aula-border)] bg-white shadow-[var(--aula-shadow-lg)]">
          <ul id={`${id}-resultados`} role="listbox" aria-label="Clases encontradas" className="max-h-[60vh] overflow-y-auto py-1.5">
            {items.map((item, i) => (
              <li
                key={`${item.courseId}-${item.lessonId}`}
                id={`${id}-r${i}`}
                role="option"
                aria-selected={i === activo}
                onMouseEnter={() => setActivo(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => abrir(item)}
                className={`flex cursor-pointer gap-3 px-3 py-2.5 ${i === activo ? 'bg-[var(--aula-primary-soft)]' : ''}`}
              >
                <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[var(--aula-secondary)]" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-[var(--aula-text)]">{item.lessonTitle}</span>
                  <span className="block truncate text-xs text-[var(--aula-muted)]">{item.courseTitle}</span>
                  {item.fragmento && <span className="mt-0.5 line-clamp-2 block text-xs text-[var(--aula-subtle)]">{item.fragmento}</span>}
                </span>
              </li>
            ))}
          </ul>
          {!estado.cargando && estado.para === termino && !items.length && !estado.error && (
            <p className="px-4 py-4 text-sm text-[var(--aula-muted)]" role="status">No encontramos clases con «{termino}».</p>
          )}
          {estado.error && <p className="px-4 py-4 text-sm text-[var(--aula-danger)]" role="alert">{estado.error.message}</p>}
          {estado.cargando && !items.length && <p className="px-4 py-4 text-sm text-[var(--aula-muted)]" role="status">Buscando…</p>}
          {items.length >= 30 && <p className="border-t border-[var(--aula-border)] px-4 py-2 text-xs text-[var(--aula-muted)]">Se muestran las 30 primeras. Escribe algo más preciso para afinar.</p>}
        </div>
      )}
    </div>
  );
}
