/** Elegir la fuente que se cita: de la biblioteca, de una base externa o escrita a mano. */
import { useState } from 'react';
import { SearchInput } from '../../aula/ui/Table';
import { Button } from '../../aula/ui/Button';
import { ErrorState, LoadingBlock } from '../../aula/ui/States';
import { Segmented } from '../../aula/ui/Tabs';
import { useStudioGet } from '../api';
import { useStudio } from '../contexto';
import BuscarEnBases from '../referencias/BuscarEnBases';
import FormularioReferencia from '../referencias/FormularioReferencia';
import { FichaRef } from '../referencias/piezas';

function EnBiblioteca({ onElegir, irABases }) {
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const { data, error, loading, reload } = useStudioGet(`/referencias?pageSize=10&page=${page}&q=${encodeURIComponent(q)}`);
  return (
    <div>
      <SearchInput value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder="Título, autor, DOI, PMID…" label="Buscar en la biblioteca" />
      {error ? <ErrorState error={error} onRetry={reload} className="mt-4" /> : !data ? <div className="mt-4"><LoadingBlock rows={3} /></div> : (
        <>
          {!data.items.length && <p className="mt-4 text-sm text-[var(--aula-muted)]">{q ? 'No está en la biblioteca.' : 'La biblioteca está vacía.'}{irABases && <> <button type="button" className="font-bold text-[var(--studio-morado,#5E51A8)] underline" onClick={irABases}>Buscarla en las bases científicas</button></>}</p>}
          <ul className={`mt-2 ${loading ? 'opacity-60' : ''}`}>
            {data.items.map((r) => (
              <li key={r.id} className="flex items-start gap-3 border-b border-[var(--aula-border)] py-3 last:border-0">
                <div className="min-w-0 flex-1"><FichaRef refe={r} />{r.estado === 'retractada' && <p className="mt-1 text-xs font-semibold text-[var(--aula-danger)]">Fue retractada: con esta cita el contenido no se podrá publicar.</p>}</div>
                <Button size="sm" variant="secondary" onClick={() => onElegir(r)} aria-label={`Citar ${r.titulo}`}>Citar</Button>
              </li>
            ))}
          </ul>
          {data.pages > 1 && <div className="mt-2 flex items-center justify-between text-sm text-[var(--aula-muted)]"><Button size="sm" variant="ghost" disabled={page <= 1} onClick={() => setPage(page - 1)}>Anterior</Button><span>{page} de {data.pages}</span><Button size="sm" variant="ghost" disabled={page >= data.pages} onClick={() => setPage(page + 1)}>Siguiente</Button></div>}
        </>
      )}
    </div>
  );
}

export default function ElegirReferencia({ onElegir }) {
  const { puede } = useStudio();
  const edita = puede('referencias.editar');
  const [donde, setDonde] = useState('biblioteca');
  return (
    <div className="flex flex-col gap-4">
      {edita && <div className="overflow-x-auto"><Segmented label="Dónde buscar" value={donde} onChange={setDonde} options={[{ value: 'biblioteca', label: 'Biblioteca' }, { value: 'bases', label: 'Bases científicas' }, { value: 'mano', label: 'A mano' }]} /></div>}
      {donde === 'biblioteca' && <EnBiblioteca onElegir={onElegir} irABases={edita ? () => setDonde('bases') : null} />}
      {donde === 'bases' && <BuscarEnBases accion="Importar y citar" onLista={onElegir} />}
      {donde === 'mano' && <FormularioReferencia onGuardada={onElegir} />}
    </div>
  );
}
