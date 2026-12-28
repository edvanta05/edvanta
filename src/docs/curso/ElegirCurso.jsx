/**
 * Elegir un curso buscándolo por título (para «Subir clases desde Word»
 * desde el tablero). Busca en el servidor: sirve igual con diez cursos
 * que con miles.
 */
import { useState } from 'react';
import { BookOpen, ChevronRight } from 'lucide-react';
import { useAsync } from '../../aula/hooks';
import { Button } from '../../aula/ui/Button';
import { Modal } from '../../aula/ui/Dialog';
import { ErrorState, LoadingBlock } from '../../aula/ui/States';
import { SearchInput } from '../../aula/ui/Table';
import { listarCursos } from '../api';
import { NIVEL, numero } from '../lib/estados';
import { EstadoDeCurso } from '../piezas';

const CUANTOS = 8;

export default function ElegirCurso({
  open, onClose, onElegir, titulo = 'Elige el curso', descripcion, accionCrear,
}) {
  const [q, setQ] = useState('');
  const { data, error, loading, reload } = useAsync(
    () => (open ? listarCursos({ q, orden: q ? 'titulo' : 'actualizado', pageSize: CUANTOS }) : Promise.resolve(null)),
    [open, q],
  );
  const items = data?.items || [];
  const total = data?.total || 0;
  return (
    <Modal open={open} onClose={onClose} title={titulo} description={descripcion} size="md"
      footer={(
        <>
          <Button variant="ghost" onClick={onClose}>Cancelar</Button>
          {accionCrear}
        </>
      )}>
      <div className="flex flex-col gap-3">
        <SearchInput value={q} onChange={setQ} placeholder="Busca por el título del curso" label="Buscar curso" />
        {error && <ErrorState error={error} onRetry={reload} />}
        {loading && !data && <LoadingBlock rows={3} label="Buscando cursos" />}
        {data && !items.length && <p className="py-4 text-center text-sm text-[var(--aula-muted)]">{q ? `Ningún curso tiene «${q}» en el título.` : 'Todavía no hay cursos.'}</p>}
        {items.length > 0 && (
          <ul className="flex flex-col overflow-hidden rounded-[var(--aula-radius)] border border-[var(--aula-border)]" aria-label="Cursos">
            {items.map((c) => (
              <li key={c.id} className="border-b border-[var(--aula-border)] last:border-0">
                <button type="button" onClick={() => onElegir(c)} className="flex w-full items-center gap-3 px-3.5 py-3 text-left hover:bg-[var(--aula-primary-soft)] focus-visible:bg-[var(--aula-primary-soft)] focus-visible:outline-none">
                  <BookOpen className="h-4 w-4 shrink-0 text-[var(--aula-primary)]" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">{c.title}</span>
                    <span className="block truncate text-xs text-[var(--aula-muted)]">
                      {[c.category, NIVEL[c.level], c.clases?.total != null && `${numero(c.clases.total)} ${c.clases.total === 1 ? 'clase' : 'clases'}`].filter(Boolean).join(' · ')}
                    </span>
                  </span>
                  <EstadoDeCurso estado={c.estado} />
                  <ChevronRight className="h-4 w-4 shrink-0 text-[var(--aula-muted)]" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
        {total > items.length && <p className="text-xs text-[var(--aula-muted)]">Se muestran {items.length} de {numero(total)}. Escribe parte del título para encontrar el tuyo.</p>}
      </div>
    </Modal>
  );
}
