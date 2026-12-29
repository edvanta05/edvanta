/** Escuelas: las categorías de los cursos, con lo que hay en cada una. */
import { Link } from 'react-router-dom';
import { PageHeader } from '../../aula/ui/Page';
import { EmptyState, ErrorState, LoadingBlock } from '../../aula/ui/States';
import { useStudioGet } from '../api';

const n = (v, uno, varios) => `${v} ${v === 1 ? uno : varios}`;

export default function Escuelas() {
  const { data, error, loading, reload } = useStudioGet('/escuelas');
  return (
    <>
      <PageHeader title="Escuelas" description="Agrupan los cursos por área. La escuela de un curso se cambia en su información." />
      {error && <ErrorState error={error} onRetry={reload} />}
      {loading && !data && <LoadingBlock rows={5} />}
      {data?.escuelas.length === 0 && <EmptyState title="No tienes cursos asignados" />}
      {data?.escuelas.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {data.escuelas.map((e) => {
            const q = `escuela=${encodeURIComponent(e.nombre)}`;
            return (
              <li key={e.nombre} className="flex flex-col rounded-2xl border border-[var(--aula-border)] bg-white p-4">
                <h2 className="text-base font-bold"><Link to={`/studio/cursos?${q}`} className="hover:text-[var(--studio-morado)] hover:underline">{e.nombre === '(sin escuela)' ? 'Sin escuela' : e.nombre}</Link></h2>
                <p className="mt-1 text-sm text-[var(--aula-muted)]">{n(e.cursos, 'curso', 'cursos')}, {n(e.publicados, 'publicado', 'publicados')}{e.deEmpresa ? `, ${e.deEmpresa} de empresa` : ''}</p>
                <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-[var(--studio-morado)]">
                  <Link to={`/studio/unidades?${q}`} className="hover:underline">{n(e.unidades, 'unidad', 'unidades')}</Link>
                  <Link to={`/studio/clases?${q}`} className="hover:underline">{n(e.clases, 'clase', 'clases')}</Link>
                  {e.borradores > 0 && <span className="font-normal text-[var(--aula-muted)]">{n(e.borradores, 'borrador', 'borradores')} sin publicar</span>}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
