/** Cursos por escuela. Propios, de empresa y externos se ven siempre por separado: no se administran igual. */
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Building2 } from 'lucide-react';
import { Button } from '../../aula/ui/Button';
import { PageHeader } from '../../aula/ui/Page';
import { EmptyState, ErrorState, LoadingBlock } from '../../aula/ui/States';
import { Segmented } from '../../aula/ui/Tabs';
import { useTableState } from '../../aula/hooks';
import { EnAula, Filtros, nivelDe, pesos, tiempo, useAdminDelAula, useEscuelas, useLista } from '../componentes/formacion';
import Externos from '../componentes/Externos';
import { useStudio } from '../contexto';

function Propios({ tipo }) {
  const lista = useLista('/cursos', { tipo });
  const { data, error, loading, reload } = lista;
  const grupos = useMemo(() => {
    const m = new Map();
    (data?.cursos || []).forEach((c) => { const k = (tipo === 'empresa' ? c.empresa : c.escuela) || (tipo === 'empresa' ? 'Sin empresa' : 'Sin escuela'); m.set(k, [...(m.get(k) || []), c]); });
    return [...m];
  }, [data, tipo]);
  return (
    <>
      <Filtros lista={lista} buscar="Buscar un curso" filtros={[
        { clave: 'escuela', etiqueta: 'Escuela', opciones: useEscuelas(), todos: 'Todas' },
        { clave: 'estado', etiqueta: 'Estado', opciones: [{ value: 'borrador', label: 'Borrador' }, { value: 'publicado', label: 'Publicado' }, { value: 'archivado', label: 'Archivado' }] }]} />
      {error && <ErrorState error={error} onRetry={reload} />}
      {loading && !data && <LoadingBlock rows={6} />}
      {data && !grupos.length && <EmptyState title={tipo === 'empresa' ? 'No hay cursos de empresa' : 'Ningún curso coincide'} description={tipo === 'empresa' ? 'Son los que una institución encarga para su equipo.' : 'Prueba con otra búsqueda o quita los filtros.'} />}
      <div className={`flex flex-col gap-7 ${loading ? 'opacity-60' : ''}`}>
        {grupos.map(([nombre, cursos]) => (
          <section key={nombre} aria-label={nombre}>
            <h2 className="mb-2 flex items-center gap-2 text-sm font-bold">{tipo === 'empresa' && <Building2 className="h-4 w-4 text-[var(--aula-muted)]" aria-hidden="true" />}{nombre} <span className="font-normal text-[var(--aula-muted)]">{cursos.length}</span></h2>
            <ul className="divide-y divide-[var(--aula-border)] rounded-2xl border border-[var(--aula-border)] bg-white">
              {cursos.map((c) => (
                <li key={c.id} className="flex flex-col gap-1.5 px-4 py-3 sm:flex-row sm:items-center sm:gap-4">
                  <span className="min-w-0 flex-1"><Link to={`/studio/cursos/${c.id}`} className="font-semibold hover:text-[var(--studio-morado)] hover:underline">{c.titulo}</Link>
                    <span className="block text-xs text-[var(--aula-muted)]">{[`${c.unidades} ${c.unidades === 1 ? 'unidad' : 'unidades'}`, `${c.clases} ${c.clases === 1 ? 'clase' : 'clases'}`, c.minutos && tiempo(c.minutos), nivelDe(c.nivel), tipo !== 'empresa' && pesos(c.precio)].filter(Boolean).join(' · ')}</span></span>
                  <span className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:justify-end">
                    {c.borradores > 0 && <span className="text-xs font-semibold text-[var(--studio-morado)]">{c.borradores === 1 ? '1 clase sin publicar' : `${c.borradores} clases sin publicar`}</span>}
                    <EnAula estado={c.estado} />
                    <span className="text-xs text-[var(--aula-muted)] sm:w-20 sm:text-right">{c.version ? `Versión ${c.version}` : 'Sin versión'}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

export default function Cursos() {
  const vista = useTableState();
  const { cursos } = useStudio();
  const admin = useAdminDelAula();
  const tipo = ['empresa', 'externos'].includes(vista.state.ver) ? vista.state.ver : 'edvanta';
  const DESCRIBE = {
    edvanta: 'Los cursos de Edvanta: aquí se edita su estructura, su información y sus clases.',
    empresa: 'Capacitaciones hechas para una institución. Solo las ve su equipo.',
    externos: 'De otras plataformas. Edvanta los recomienda, no los imparte: aquí solo se edita su ficha.',
  };
  return (
    <>
      <PageHeader title="Cursos" description={DESCRIBE[tipo]} actions={admin && tipo !== 'externos' && <Button variant="secondary" icon={ArrowUpRight} to="/aula/admin/cursos">Crear en el aula</Button>} />
      <div className="mb-5 overflow-x-auto"><Segmented label="Tipo de curso" value={tipo} onChange={(v) => vista.update({ ver: v === 'edvanta' ? '' : v, q: '', escuela: '', estado: '', plataforma: '', enlace: '', activo: '' })} options={[{ value: 'edvanta', label: 'Propios' }, { value: 'empresa', label: 'De empresa' }, ...(cursos ? [] : [{ value: 'externos', label: 'Externos y afiliados' }])]} /></div>
      {tipo === 'externos' ? <Externos /> : <Propios key={tipo} tipo={tipo} />}
    </>
  );
}
