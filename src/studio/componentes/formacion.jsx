/** Piezas que comparten las pantallas de formación: listas con filtros en la dirección, etiquetas y enlaces al aula. */
import { X } from 'lucide-react';
import { useTableState } from '../../aula/hooks';
import { DataTable, FilterSelect, Pagination, SearchInput } from '../../aula/ui/Table';
import { fmtMinutes } from '../../aula/labels';
import { useStudioGet } from '../api';
import { useStudio } from '../contexto';

export const NIVELES = [{ value: 'basico', label: 'Básico' }, { value: 'intermedio', label: 'Intermedio' }, { value: 'avanzado', label: 'Avanzado' }];
export const nivelDe = (v) => NIVELES.find((n) => n.value === v)?.label || null;
const CURSO = { borrador: ['Borrador', '#65718A'], publicado: ['Publicado', '#1F7A4D'], archivado: ['Archivado', '#98A2B3'], sin_publicar: ['Sin publicar', '#65718A'] };
/** Estado de un curso, una evaluación o una actividad en el aula (no es el editorial). */
export function EnAula({ estado }) {
  const [nombre, color] = CURSO[estado] || [estado, '#65718A'];
  return <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-[var(--aula-muted)]"><span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: color }} />{nombre}</span>;
}
export const tiempo = (min) => (min ? fmtMinutes(min) : '—');
export const pesos = (n) => (n === null || n === undefined ? 'Sin precio propio' : Number(n) === 0 ? 'Gratis' : `$${Number(n).toLocaleString('es-CO')} COP`);
/** Las pantallas de administración del aula solo abren para quien administra. */
export const useAdminDelAula = () => useStudio().roles.some((r) => r.rol === 'superadministrador');

/** Una lista del servidor con su búsqueda, filtros y página en la dirección. */
export function useLista(ruta, iniciales = {}) {
  const tabla = useTableState(iniciales);
  const { data, error, loading, reload } = useStudioGet(`${ruta}?${tabla.query()}`);
  return { ...tabla, data, error, loading, reload };
}

/** Las escuelas, para filtrar. */
export function useEscuelas() {
  const { data } = useStudioGet('/escuelas');
  return (data?.escuelas || []).map((e) => ({ value: e.nombre, label: `${e.nombre} (${e.cursos})` }));
}
/** Los cursos propios y de empresa, para elegir uno. */
export function useCursos() {
  const { data } = useStudioGet('/cursos');
  return data?.cursos || [];
}

/** filtros: [{ clave, etiqueta, opciones, todos }] */
export function Filtros({ lista, buscar, filtros = [], children }) {
  const { state, update } = lista;
  const puestos = ['q', ...filtros.map((f) => f.clave)].filter((k) => state[k]);
  return (
    <div className="mb-4 flex flex-wrap items-end gap-3">
      <SearchInput className="w-full sm:w-72" value={state.q} onChange={(q) => update({ q })} placeholder={buscar} label={buscar} />
      {filtros.map((f) => <FilterSelect key={f.clave} className="min-w-[45%] flex-1 sm:min-w-0 sm:flex-none [&_select]:w-full sm:[&_select]:max-w-[16rem]" label={f.etiqueta} value={state[f.clave]} onChange={(v) => update({ [f.clave]: v })} options={f.opciones} allLabel={f.todos || 'Todos'} />)}
      {puestos.length > 0 && <button type="button" className="inline-flex h-11 items-center gap-1 px-2 text-sm font-semibold text-[var(--studio-morado)] hover:underline" onClick={() => update(Object.fromEntries(puestos.map((k) => [k, ''])))}><X className="h-4 w-4" aria-hidden="true" /> Quitar filtros</button>}
      {children}
    </div>
  );
}

export function Tabla({ lista, columnas, titulo, vacio, rowHref, rowKey, selection }) {
  const { data, error, loading, reload, update } = lista;
  return (
    <>
      {/* `relative`: sin él, los textos para lector de la cabecera se salen de la tabla y ensanchan la página. */}
      <div className="[&>div]:relative"><DataTable caption={titulo} columns={columnas} rows={data?.items} loading={loading} error={error} onRetry={reload} empty={vacio} rowHref={rowHref} rowKey={rowKey} selection={selection} /></div>
      {data && <Pagination page={data.page} pages={data.pages} total={data.total} pageSize={data.pageSize} onPage={(page) => update({ page })} />}
    </>
  );
}
