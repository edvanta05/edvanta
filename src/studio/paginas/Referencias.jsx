/** Biblioteca de referencias científicas: buscar, importar, verificar y saber dónde se cita cada una. */
import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useTableState } from '../../aula/hooks';
import { Button } from '../../aula/ui/Button';
import { ConfirmDialog, Modal } from '../../aula/ui/Dialog';
import { PageHeader } from '../../aula/ui/Page';
import { Alert, EmptyState, ErrorState, LoadingBlock } from '../../aula/ui/States';
import { DataTable, FilterSelect, Pagination, SearchInput } from '../../aula/ui/Table';
import { Segmented } from '../../aula/ui/Tabs';
import { useToast } from '../../aula/ui/Toast';
import { post, useStudioGet } from '../api';
import { useStudio } from '../contexto';
import BuscarEnBases from '../referencias/BuscarEnBases';
import DetalleReferencia from '../referencias/DetalleReferencia';
import FormularioReferencia from '../referencias/FormularioReferencia';
import { EstadoRef, FichaRef, FUENTES } from '../referencias/piezas';

const opciones = (o) => Object.entries(o || {}).map(([value, label]) => ({ value, label }));

function Repetidas({ onAbrir, marca, onUnidas }) {
  const toast = useToast();
  const { data, error, loading, reload } = useStudioGet(`/referencias/repetidas?m=${marca}`);
  const [queda, setQueda] = useState({});
  const [unir, setUnir] = useState(null);
  if (error) return <ErrorState error={error} onRetry={reload} />;
  if (loading && !data) return <LoadingBlock rows={4} />;
  if (!data.grupos.length) return <EmptyState title="No hay referencias repetidas" description="Se comparan los títulos y los enlaces de toda la biblioteca." />;
  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm text-[var(--aula-muted)]">Tienen el mismo título o el mismo enlace. Elige cuál se queda: las citas de las demás pasan a ella en todos los borradores.</p>
      {data.grupos.map((g, i) => {
        const refs = g.referencias || g; const elegida = queda[i] ?? refs[0].id;
        return (
          <fieldset key={refs.map((r) => r.id).join('-')} className="rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] px-5 pb-4">
            <legend className="px-1 text-sm font-bold">{refs.length} fichas</legend>
            {refs.map((r) => (
              <label key={r.id} className="flex cursor-pointer items-start gap-3 border-b border-[var(--aula-border)] py-3">
                <input type="radio" name={`g${i}`} className="mt-1 h-4 w-4 accent-[var(--studio-morado)]" checked={elegida === r.id} onChange={() => setQueda((q) => ({ ...q, [i]: r.id }))} />
                <span className="min-w-0 flex-1"><FichaRef refe={r}><span>{r.usos} {r.usos === 1 ? 'uso' : 'usos'}</span><button type="button" className="font-bold text-[var(--studio-morado)]" onClick={(e) => { e.preventDefault(); onAbrir(r.id); }}>Ver ficha</button></FichaRef></span>
              </label>
            ))}
            <div className="mt-3"><Button size="sm" onClick={() => setUnir({ queda: refs.find((r) => r.id === elegida), otras: refs.filter((r) => r.id !== elegida) })}>Unir en la elegida</Button></div>
          </fieldset>
        );
      })}
      <ConfirmDialog open={Boolean(unir)} onClose={() => setUnir(null)} title="Unir las referencias" confirmLabel="Unir" description="No se puede deshacer. Las citas pasan a la ficha elegida y las otras quedan archivadas."
        onConfirm={async () => { await post(`/referencias/${unir.queda.id}/fusionar`, { otras: unir.otras.map((r) => r.id) }); toast.success('Referencias unidas.'); setQueda({}); onUnidas(); }}>
        {unir && <p className="break-words text-sm leading-relaxed"><strong>Queda:</strong> {unir.queda.cita}</p>}
      </ConfirmDialog>
    </div>
  );
}

function Biblioteca({ tabla, marca, onAbrir, crear }) {
  const { state, update, query } = tabla;
  const q = new URLSearchParams(query()); ['ver', 'vista'].forEach((k) => q.delete(k));
  const { data, error, loading, reload } = useStudioGet(`/referencias?${q}&m=${marca}`);
  const filtra = ['q', 'estado', 'tipo', 'fuente', 'uso', 'archivadas'].some((k) => state[k]);
  const c = data?.cuentas || {};
  return (
    <>
      <div className="mb-4 flex flex-wrap items-end gap-3">
        <SearchInput className="min-w-0 flex-1 basis-72" value={state.q} onChange={(v) => update({ q: v })} placeholder="Título, autor, DOI, PMID…" label="Buscar referencias" />
        <FilterSelect label="Estado" value={state.estado} onChange={(v) => update({ estado: v })} options={opciones(data?.estados).map((o) => ({ ...o, label: c[o.value] ? `${o.label} (${c[o.value]})` : o.label }))} />
        <FilterSelect label="Tipo" value={state.tipo} onChange={(v) => update({ tipo: v })} options={opciones(data?.tipos)} />
        <FilterSelect label="Origen" value={state.fuente} onChange={(v) => update({ fuente: v })} options={[...FUENTES, { value: 'manual', label: 'Registro manual' }]} />
        <FilterSelect label="Uso" value={state.uso} onChange={(v) => update({ uso: v })} options={[{ value: 'con', label: 'Citadas' }, { value: 'sin', label: 'Sin citar' }]} />
        <FilterSelect label="Mostrar" allLabel="Activas" value={state.archivadas} onChange={(v) => update({ archivadas: v })} options={[{ value: '1', label: 'Archivadas' }]} />
      </div>
      <DataTable
        caption="Referencias científicas" rows={data?.items} loading={loading} error={error} onRetry={reload}
        empty={filtra ? <EmptyState title="Ninguna referencia coincide" action={<Button size="sm" variant="secondary" onClick={() => update({ q: '', estado: '', tipo: '', fuente: '', uso: '', archivadas: '' })}>Quitar filtros</Button>} /> : <EmptyState title="La biblioteca está vacía" description="Impórtalas de PubMed o Crossref, o regístralas a mano." action={crear} />}
        columns={[
          { key: 'cita', header: 'Referencia', render: (r) => <button type="button" onClick={() => onAbrir(r.id)} className="block w-full max-w-[60rem] text-left"><span className="line-clamp-2 break-words font-semibold leading-snug hover:text-[var(--studio-morado)]">{r.titulo}</span><span className="mt-0.5 line-clamp-1 break-words text-xs text-[var(--aula-muted)]">{[r.autores?.[0] && (r.autores[0].grupo || `${r.autores[0].apellido} ${r.autores[0].iniciales}`) + (r.autores.length > 1 ? ' y otros' : ''), r.revista || r.editorial || (r.organismo !== r.autores?.[0]?.grupo && r.organismo), r.anio].filter(Boolean).join(' · ')}</span></button> },
          { key: 'estado', header: 'Estado', render: (r) => <EstadoRef refe={r} /> },
          { key: 'tipo', header: 'Tipo', render: (r) => <span className="whitespace-nowrap text-xs text-[var(--aula-muted)]">{r.tipoNombre}</span> },
          { key: 'fuente', header: 'Origen', render: (r) => <span className="whitespace-nowrap text-xs text-[var(--aula-muted)]">{r.fuenteNombre}</span> },
          { key: 'usos', header: 'Usos', align: 'right', render: (r) => <span className="tabular-nums">{r.usos}</span> },
        ]}
      />
      {data && <Pagination page={data.page} pages={data.pages} total={data.total} pageSize={data.pageSize} onPage={(n) => update({ page: n }, { resetPage: false })} />}
    </>
  );
}

export default function Referencias() {
  const { puede, cursos } = useStudio();
  const toast = useToast();
  const tabla = useTableState({ vista: 'biblioteca' });
  const { state, update } = tabla;
  const [nueva, setNueva] = useState(false);
  const [marca, setMarca] = useState(0);
  const edita = puede('referencias.editar');
  const cambio = () => setMarca((n) => n + 1);
  const abrir = (id) => update({ ver: id }, { resetPage: false });
  const vistas = [{ value: 'biblioteca', label: 'Biblioteca' }, ...(edita ? [{ value: 'bases', label: 'Buscar en bases' }] : []), ...(puede('referencias.verificar') && !cursos ? [{ value: 'repetidas', label: 'Repetidas' }] : [])];
  const vista = vistas.some((v) => v.value === state.vista) ? state.vista : 'biblioteca';
  const crear = edita ? <Button icon={Plus} onClick={() => setNueva(true)}>Registrar a mano</Button> : null;
  return (
    <>
      <PageHeader title="Referencias científicas" description="Los datos se traen de cada base y la cita en Vancouver se escribe sola. Una referencia retractada impide publicar el contenido que la usa." actions={crear} />
      {vistas.length > 1 && <div className="mb-5 overflow-x-auto"><Segmented label="Vista" value={vista} options={vistas} onChange={(v) => update({ vista: v, page: '' })} /></div>}
      {vista === 'biblioteca' && <Biblioteca tabla={tabla} marca={marca} onAbrir={abrir} crear={crear} />}
      {vista === 'bases' && <div className="max-w-4xl"><Alert tone="info" className="mb-5">Cochrane, OMS, OPS, FDA, EMA, Invima, MinSalud, ICH e ISO no ofrecen una base que se pueda consultar desde aquí. Regístralas a mano con su enlace oficial; las revisiones Cochrane también salen en PubMed.</Alert><BuscarEnBases accion="Importar" onLista={(r) => { toast.success(r.nueva ? 'Referencia importada.' : 'Ya estaba en la biblioteca.'); cambio(); }} /></div>}
      {vista === 'repetidas' && <Repetidas onAbrir={abrir} marca={marca} onUnidas={cambio} />}
      {state.ver && <DetalleReferencia key={state.ver} id={state.ver} onCerrar={() => update({ ver: '' }, { resetPage: false })} onCambio={cambio} onAbrir={abrir} />}
      <Modal open={nueva} onClose={() => setNueva(false)} size="lg" title="Registrar una referencia">{nueva && <FormularioReferencia onCancelar={() => setNueva(false)} onGuardada={(r) => { setNueva(false); cambio(); abrir(r.id); }} />}</Modal>
    </>
  );
}
