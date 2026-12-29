/** Historial editorial: la bitácora completa para quien administra; para los demás, lo editado hace poco. */
import { useMemo, useState } from 'react';
import { fmtDateTime } from '../../aula/labels';
import { PageHeader } from '../../aula/ui/Page';
import { EmptyState } from '../../aula/ui/States';
import { DataTable, FilterSelect, SearchInput } from '../../aula/ui/Table';
import { useStudioGet } from '../api';
import { useStudio } from '../contexto';
import Estado from '../componentes/Estado';

const ACCION = { 'studio.crear': 'Creación', 'studio.guardar': 'Versión guardada', 'studio.estado': 'Cambio de estado', 'studio.publicar': 'Publicación', 'studio.programar': 'Programación', 'studio.direccion': 'Cambio de dirección', 'studio.medio': 'Archivos', 'studio.plantilla': 'Plantillas', 'studio.permisos': 'Permisos', 'studio.referencia': 'Referencias', 'studio.pregunta': 'Preguntas', 'studio.estructura': 'Estructura del curso', 'studio.evaluacion': 'Evaluaciones', 'studio.curso_externo': 'Cursos externos', 'studio.publicar_clase': 'Publicación de clase', 'studio.publicar_curso': 'Publicación de curso', 'studio.redireccion': 'Redirecciones', 'studio.relaciones': 'Relaciones', 'studio.ia': 'Inteligencia artificial' };
const nombre = (a) => ACCION[a] || a.replace(/^studio\./, '').replace(/[._]/g, ' ').replace(/^./, (c) => c.toUpperCase());

function Bitacora() {
  const { data, error, loading, reload } = useStudioGet('/auditoria');
  const [q, setQ] = useState(''); const [accion, setAccion] = useState('');
  const eventos = data?.eventos || [];
  const acciones = useMemo(() => [...new Set((data?.eventos || []).map((e) => e.accion))].sort(), [data]);
  const t = q.trim().toLowerCase();
  const filas = eventos.filter((e) => (!accion || e.accion === accion) && (!t || `${e.resumen} ${e.autor} ${e.motivo || ''}`.toLowerCase().includes(t)));
  return (
    <>
      <div className="mb-4 flex flex-wrap items-end gap-3"><SearchInput value={q} onChange={setQ} placeholder="Contenido, persona o motivo" className="min-w-56 flex-1" /><FilterSelect label="Acción" allLabel="Todas" value={accion} onChange={setAccion} options={acciones.map((value) => ({ value, label: nombre(value) }))} /></div>
      <DataTable caption="Bitácora de Studio" rows={filas} loading={loading} error={error} onRetry={reload} empty={<EmptyState title={eventos.length ? 'Nada coincide con el filtro' : 'Todavía no hay movimientos'} />}
        columns={[{ key: 'fecha', header: 'Fecha', className: 'whitespace-nowrap', render: (e) => fmtDateTime(e.fecha) }, { key: 'accion', header: 'Acción', render: (e) => nombre(e.accion) },
          { key: 'resumen', header: 'Qué pasó', render: (e) => <><span className="block">{e.resumen}</span>{e.motivo && <span className="text-xs text-[var(--aula-muted)]">{e.motivo}</span>}</> }, { key: 'autor', header: 'Quién', render: (e) => e.autor || 'Sistema' }]} />
      {eventos.length >= 200 && <p className="mt-3 text-sm text-[var(--aula-muted)]">Se muestran los 200 movimientos más recientes. El historial completo de un contenido está en su panel Comentarios.</p>}
    </>
  );
}
function Recientes() {
  const { tipos } = useStudio();
  const { data, error, loading, reload } = useStudioGet('/contenidos?orden=reciente&pageSize=50&archivados=1');
  return <DataTable caption="Contenidos editados hace poco" rows={data?.items} loading={loading} error={error} onRetry={reload} rowHref={(r) => `/studio/contenido/${r.id}`} empty={<EmptyState title="Todavía no hay movimientos" />}
    columns={[{ key: 'titulo', header: 'Contenido', render: (r) => <><span className="block font-semibold">{r.titulo}</span><span className="text-xs text-[var(--aula-muted)]">{tipos[r.tipo]?.nombre}</span></> }, { key: 'estado', header: 'Estado', render: (r) => <Estado estado={r.estado} /> }, { key: 'editadoPor', header: 'Quién' }, { key: 'actualizadoEn', header: 'Fecha', render: (r) => fmtDateTime(r.actualizadoEn) }]} />;
}
export default function Historial() {
  const { puede } = useStudio();
  const todo = puede('permisos.administrar');
  return <><PageHeader title="Historial editorial" description={todo ? 'Quién hizo qué en Studio, con su fecha y su motivo.' : 'Lo que se ha editado hace poco. Abre un contenido para ver todo lo que le ha pasado.'} />{todo ? <Bitacora /> : <Recientes />}</>;
}
