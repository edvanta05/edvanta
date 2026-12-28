/**
 * Todos los cursos del estudio, para miles: paginados en el servidor, con
 * búsqueda, filtros y orden en la dirección (recargar o compartir el
 * enlace conserva la vista), selección múltiple entre páginas y acciones
 * en lote (asignar con reparto equitativo, fecha límite y prioridad).
 */
import { useEffect, useMemo, useState } from 'react';
import {
  CheckSquare, FileSpreadsheet, Plus, UserPlus, X,
} from 'lucide-react';
import { useAsync, useTableState } from '../../aula/hooks';
import { Button } from '../../aula/ui/Button';
import { Modal } from '../../aula/ui/Dialog';
import {
  checkForm, errorsFrom, isBlank, Select, TextArea, TextInput,
} from '../../aula/ui/Form';
import { PageHeader, ProgressBar } from '../../aula/ui/Page';
import { Alert } from '../../aula/ui/States';
import {
  DataTable, FilterSelect, Pagination, SearchInput, useSelection,
} from '../../aula/ui/Table';
import { Segmented } from '../../aula/ui/Tabs';
import { useToast } from '../../aula/ui/Toast';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  asignarEnLote, crearCurso, listarCursos, listarLotes, listarPlantillas,
} from '../api';
import { ruta } from '../base';
import {
  ESTADO_DE_CURSO, ESTADOS_DE_CURSO, NIVEL, NIVEL_OPCIONES, ORDENES, PRIORIDAD_OPCIONES, hace, numero,
} from '../lib/estados';
import { leerEsquema, repartir } from '../lib/estructura';
import {
  EstadoDeCurso, FechaLimite, Personas, Prioridad, useTitulo,
} from '../piezas';
import { SelectorDePersonas, useEquipo } from '../SelectorDePersonas';
import { useDocsSession } from '../session';

const TAMANOS = [25, 50, 100];
const TOPE_SELECCION = 1000;
const ESCUELAS_VISTAS = 'edvanta.docs.escuelas';

function escuelasRecordadas(nuevas = []) {
  let lista = [];
  try { lista = JSON.parse(localStorage.getItem(ESCUELAS_VISTAS)) || []; } catch { lista = []; }
  const todas = [...new Set([...lista, ...nuevas.filter(Boolean)])].sort((a, b) => a.localeCompare(b, 'es'));
  if (nuevas.some((e) => e && !lista.includes(e))) {
    try { localStorage.setItem(ESCUELAS_VISTAS, JSON.stringify(todas.slice(0, 200))); } catch { /* sin almacenamiento */ }
  }
  return todas;
}

// ── Crear un curso ─────────────────────────────────────────

function CrearCurso({ open, onClose, escuelas }) {
  const toast = useToast();
  const navigate = useNavigate();
  const plantillas = useAsync(() => (open ? listarPlantillas() : Promise.resolve(null)), [open]);
  const [form, setForm] = useState({ title: '', category: '', level: '', shortDescription: '', plantillaId: '', esquema: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const unidades = useMemo(() => leerEsquema(form.esquema), [form.esquema]);
  const clases = unidades.reduce((s, u) => s + u.clases.length, 0);

  const enviar = async (e) => {
    e.preventDefault();
    const problemas = checkForm([
      ['title', isBlank(form.title), 'Escribe el título del curso.'],
      ['title', form.title.trim().length > 160, 'El título admite hasta 160 caracteres.'],
      ['shortDescription', form.shortDescription.length > 300, 'La descripción corta admite hasta 300 caracteres.'],
    ]);
    if (problemas) { setError(problemas); return; }
    setBusy(true);
    setError(null);
    try {
      const creado = await crearCurso({
        title: form.title.trim(),
        category: form.category.trim() || undefined,
        level: form.level || undefined,
        shortDescription: form.shortDescription.trim() || undefined,
        plantillaId: form.plantillaId || undefined,
        unidades: unidades.length ? unidades : undefined,
      });
      toast.success('Curso creado. Ya puedes armar sus clases y asignarlo.');
      onClose();
      setForm({ title: '', category: '', level: '', shortDescription: '', plantillaId: '', esquema: '' });
      const id = creado?.curso?.id ?? creado?.id;
      if (id) navigate(ruta(`/cursos/${id}`));
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  };

  const { fields, general } = errorsFrom(error, ['title', 'category', 'level', 'shortDescription']);
  const opcionesPlantilla = (plantillas.data || []).map((p) => ({ value: String(p.id), label: p.nombre }));
  return (
    <Modal
      open={open}
      onClose={busy ? undefined : onClose}
      dismissable={!busy}
      size="lg"
      title="Crear un curso"
      description="Queda en borrador en el Aula y en «Por asignar» en el estudio. Lo publicas cuando sus clases estén aprobadas."
      footer={(
        <>
          <Button variant="ghost" onClick={onClose} disabled={busy}>Cancelar</Button>
          <Button type="submit" form="crear-curso" loading={busy} loadingLabel="Creando…">Crear curso</Button>
        </>
      )}
    >
      <form id="crear-curso" onSubmit={enviar} className="grid gap-4 sm:grid-cols-2" noValidate>
        {general && <Alert tone="danger" className="sm:col-span-2">{general}</Alert>}
        <TextInput className="sm:col-span-2" label="Título del curso" required maxLength={160} value={form.title} error={fields.title} onChange={set('title')} data-autofocus />
        <div className="flex flex-col gap-1.5">
          <TextInput label="Escuela" list="docs-escuelas" maxLength={80} value={form.category} error={fields.category} onChange={set('category')} placeholder="Ej.: Farmacología" />
          <datalist id="docs-escuelas">{escuelas.map((e) => <option key={e} value={e} />)}</datalist>
        </div>
        <Select label="Nivel" value={form.level} onChange={set('level')} options={NIVEL_OPCIONES} placeholder="Sin nivel" error={fields.level} />
        <TextArea className="sm:col-span-2" label="Descripción corta" rows={2} maxLength={300} value={form.shortDescription} error={fields.shortDescription} onChange={set('shortDescription')}
          hint={`Lo que ve quien busca un curso en el Aula. ${form.shortDescription.length}/300.`} />
        <TextArea
          className="sm:col-span-2"
          label="Unidades y clases (opcional)"
          rows={6}
          value={form.esquema}
          onChange={set('esquema')}
          placeholder={'Unidad 1. Fundamentos\n- Qué es y para qué sirve\n- Conceptos clave\nUnidad 2. Aplicación\n- Un caso paso a paso'}
          hint={unidades.length
            ? `Se crearán ${unidades.length} ${unidades.length === 1 ? 'unidad' : 'unidades'} y ${clases} ${clases === 1 ? 'clase' : 'clases'}. Cada línea sin guion es una unidad; cada línea con guion, una clase.`
            : 'Una línea por unidad; las clases debajo, con un guion al principio. También puedes armarlas después.'}
        />
        <Select className="sm:col-span-2" label="Plantilla de las clases" value={form.plantillaId} onChange={set('plantillaId')}
          options={opcionesPlantilla} placeholder={plantillas.loading ? 'Cargando plantillas…' : 'Sin plantilla (clases en blanco)'}
          hint="Las clases nuevas empiezan con la estructura de la plantilla." />
      </form>
    </Modal>
  );
}

// ── Asignar en lote ────────────────────────────────────────

function AsignarEnLote({ open, onClose, ids, onListo }) {
  const toast = useToast();
  const equipo = useEquipo(open);
  const [redactores, setRedactores] = useState([]);
  const [revisores, setRevisores] = useState([]);
  const [reparto, setReparto] = useState('equitativo');
  const [fechaLimite, setFechaLimite] = useState('');
  const [prioridad, setPrioridad] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const vista = repartir(ids.length, redactores, reparto);

  const enviar = async () => {
    if (!redactores.length && !revisores.length && !fechaLimite && !prioridad) {
      setError(new Error('Elige al menos un redactor, un revisor, una fecha límite o una prioridad.'));
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const res = await asignarEnLote({
        cursoIds: ids,
        redactorIds: redactores.map((p) => p.id),
        revisorIds: revisores.map((p) => p.id),
        reparto,
        fechaLimite: fechaLimite || undefined,
        prioridad: prioridad ? Number(prioridad) : undefined,
      });
      toast.success(`Listo: ${numero(res?.asignados ?? ids.length)} ${ids.length === 1 ? 'curso actualizado' : 'cursos actualizados'}.`);
      setRedactores([]); setRevisores([]); setFechaLimite(''); setPrioridad('');
      onListo(res);
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={busy ? undefined : onClose}
      dismissable={!busy}
      size="lg"
      title={`Asignar ${ids.length === 1 ? '1 curso' : `${numero(ids.length)} cursos`}`}
      description="Reparte la redacción, nombra revisores y fija plazos de una vez. Lo que dejes vacío no cambia."
      footer={(
        <>
          <Button variant="ghost" onClick={onClose} disabled={busy}>Cancelar</Button>
          <Button onClick={enviar} loading={busy} loadingLabel="Asignando…" icon={UserPlus}>Asignar</Button>
        </>
      )}
    >
      <div className="flex flex-col gap-5">
        {error && <Alert tone="danger">{error.message}</Alert>}
        <SelectorDePersonas label="Redactores" personas={equipo.personas} cargando={equipo.loading} error={equipo.error} value={redactores} onChange={setRedactores}
          hint="Quienes escriben las clases." />
        {redactores.length > 1 && (
          <div className="flex flex-col gap-3 rounded-[var(--aula-radius)] bg-[var(--aula-surface-muted)] p-4">
            <Segmented label="Cómo repartir" value={reparto} onChange={setReparto} options={[
              { value: 'equitativo', label: 'Repartir en partes iguales' },
              { value: 'todos', label: 'Todos en cada curso' },
            ]} />
            <ul className="grid gap-1.5 text-sm sm:grid-cols-2" aria-label="Cuántos cursos recibe cada persona">
              {vista.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-2 rounded-[var(--aula-radius-sm)] bg-white px-3 py-1.5">
                  <span className="truncate">{p.nombre}</span>
                  <span className="shrink-0 font-semibold tabular-nums">{numero(p.cursos)} {p.cursos === 1 ? 'curso' : 'cursos'}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-[var(--aula-muted)]">Vista previa. El servidor reparte en el orden de la lista y te confirma el resultado.</p>
          </div>
        )}
        <SelectorDePersonas label="Revisores" personas={equipo.personas} cargando={equipo.loading} value={revisores} onChange={setRevisores}
          hint="Aprueban o devuelven las clases. Opcional; la administración siempre puede revisar." />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="Fecha límite" type="date" value={fechaLimite} onChange={(e) => setFechaLimite(e.target.value)} hint="Para todos los cursos elegidos." />
          <Select label="Prioridad" value={prioridad} onChange={(e) => setPrioridad(e.target.value)} options={PRIORIDAD_OPCIONES} placeholder="Sin cambiar" />
        </div>
      </div>
    </Modal>
  );
}

// ── La lista ───────────────────────────────────────────────

export default function Cursos() {
  const { esAdmin, permisos } = useDocsSession();
  useTitulo('Cursos');
  const table = useTableState({ q: '', estado: '', redactor: '', lote: '', categoria: '', nivel: '', vencidos: '', orden: 'actualizado', page: '1', pageSize: '25' });
  const { state, update } = table;
  const page = Math.max(1, Number(state.page) || 1);
  const pageSize = TAMANOS.includes(Number(state.pageSize)) ? Number(state.pageSize) : 25;
  const filtros = {
    q: state.q, estado: state.estado, redactor: state.redactor, lote: state.lote, categoria: state.categoria,
    nivel: state.nivel, vencidos: state.vencidos, orden: state.orden,
  };
  const { data, error, loading, reload } = useAsync(() => listarCursos({ ...filtros, page, pageSize }), [table.key]);
  const lotes = useAsync(() => (esAdmin ? listarLotes() : Promise.resolve([])), [esAdmin]);
  const equipo = useEquipo(esAdmin);
  const selection = useSelection();
  const [creando, setCreando] = useState(false);
  const [asignando, setAsignando] = useState(false);
  // ?crear=1 abre «Crear curso» (lo usa el tablero) y se quita de la dirección.
  const location = useLocation();
  const irA = useNavigate();
  useEffect(() => {
    const p = new URLSearchParams(location.search);
    if (p.get('crear') !== '1') return;
    if (esAdmin) setCreando(true);
    p.delete('crear');
    irA({ pathname: location.pathname, search: p.toString() ? `?${p}` : '' }, { replace: true });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);
  const [todos, setTodos] = useState({ cargando: false, error: null });

  const rows = data?.items || [];
  const total = data?.total || 0;
  const pages = Math.max(1, Math.ceil(total / pageSize));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const escuelas = useMemo(() => escuelasRecordadas(rows.map((r) => r.category)), [data]);
  const filtrado = Object.entries(filtros).some(([k, v]) => v && !(k === 'orden'));

  // Selecciona todos los resultados del filtro (no solo la página), por páginas de 100.
  const seleccionarTodos = async () => {
    setTodos({ cargando: true, error: null });
    try {
      const ids = [];
      let p = 1;
      for (;;) {
        // eslint-disable-next-line no-await-in-loop
        const r = await listarCursos({ ...filtros, page: p, pageSize: 100 });
        ids.push(...(r.items || []).map((c) => c.id));
        if (!r.items?.length || ids.length >= Math.min(r.total, TOPE_SELECCION)) break;
        p += 1;
      }
      selection.toggleAll(ids.slice(0, TOPE_SELECCION), true);
      setTodos({ cargando: false, error: null });
    } catch (err) {
      setTodos({ cargando: false, error: err });
    }
  };

  const columns = [
    {
      key: 'title',
      header: 'Curso',
      sortable: true,
      render: (c) => (
        <span className="flex min-w-[16rem] flex-col gap-0.5">
          <span className="font-semibold leading-snug text-[var(--aula-text)]">{c.title}</span>
          <span className="text-xs text-[var(--aula-muted)]">
            {[c.category, NIVEL[c.level], c.lote?.nombre && `Lote: ${c.lote.nombre}`].filter(Boolean).join(' · ') || 'Sin escuela'}
          </span>
        </span>
      ),
    },
    {
      key: 'estado',
      header: 'Estado',
      render: (c) => (
        <span className="flex flex-col items-start gap-1">
          <EstadoDeCurso estado={c.estado} />
          {c.cambiosSinPublicar && <span className="text-xs font-semibold text-[var(--aula-warning)]">Cambios sin publicar</span>}
        </span>
      ),
    },
    { key: 'redactores', header: 'Redacción', render: (c) => <Personas lista={c.redactores} /> },
    {
      key: 'avance',
      header: 'Avance',
      sortable: true,
      render: (c) => (
        <span className="flex w-36 flex-col gap-1">
          <ProgressBar value={c.avance} size="sm" label={`Avance de ${c.title}`} />
          <span className="text-xs text-[var(--aula-muted)]">
            {numero(c.clases?.aprobada)} de {numero(c.clases?.total)} aprobadas · {numero(c.palabras)} palabras
          </span>
        </span>
      ),
    },
    { key: 'fecha_limite', header: 'Fecha límite', sortable: true, render: (c) => <FechaLimite fecha={c.fechaLimite} terminado={c.estado === 'publicado' || c.estado === 'aprobado'} /> },
    { key: 'prioridad', header: 'Prioridad', sortable: true, render: (c) => <Prioridad valor={c.prioridad} /> },
    { key: 'actualizado', header: 'Actividad', sortable: true, render: (c) => <span className="whitespace-nowrap text-[var(--aula-muted)]">{hace(c.actualizadoEn) || '—'}</span> },
  ];

  const orden = state.orden || 'actualizado';
  const ordenesConColumna = ['titulo', 'avance', 'fecha_limite', 'prioridad', 'actualizado'];
  const columnaDeOrden = orden === 'titulo' ? 'title' : orden;

  return (
    <>
      <PageHeader
        title="Cursos"
        description={esAdmin
          ? 'Todos los cursos del Aula, los publicados y los que están en producción.'
          : 'Los cursos que tienes asignados para escribir o revisar.'}
        actions={(
          <>
            {permisos.importar && <Button variant="secondary" icon={FileSpreadsheet} to={ruta('/importar')}>Importar CSV</Button>}
            {esAdmin && <Button icon={Plus} onClick={() => setCreando(true)}>Crear curso</Button>}
          </>
        )}
      />

      <div className="mb-4 flex flex-col gap-3">
        <div className="flex flex-wrap items-end gap-3">
          <SearchInput value={state.q} onChange={(q) => update({ q })} placeholder="Buscar por título" label="Buscar cursos" className="min-w-[14rem] flex-1 basis-64" />
          <FilterSelect label="Estado" value={state.estado} onChange={(estado) => update({ estado })} options={ESTADOS_DE_CURSO.map((k) => ({ value: k, label: ESTADO_DE_CURSO[k].label }))} />
          {esAdmin && (
            <FilterSelect label="Redactor" value={state.redactor} onChange={(redactor) => update({ redactor })} allLabel="Todas las personas"
              options={equipo.personas.map((p) => ({ value: String(p.id), label: p.nombre }))} />
          )}
          {esAdmin && (
            <FilterSelect label="Lote" value={state.lote} onChange={(lote) => update({ lote })}
              options={(lotes.data || []).map((l) => ({ value: String(l.id), label: l.nombre }))} />
          )}
          <label className="flex flex-col gap-1 text-xs font-semibold text-[var(--aula-muted)]">
            Escuela
            <input
              list="docs-escuelas-filtro"
              defaultValue={state.categoria}
              key={state.categoria}
              onBlur={(e) => e.target.value.trim() !== state.categoria && update({ categoria: e.target.value.trim() })}
              onKeyDown={(e) => { if (e.key === 'Enter') update({ categoria: e.currentTarget.value.trim() }); }}
              placeholder="Todas"
              className="h-11 w-44 rounded-[var(--aula-radius)] border border-[var(--aula-border-strong)] bg-white px-3 text-sm font-normal text-[var(--aula-text)] focus:border-[var(--aula-primary)] focus:outline-none focus:ring-[3px] focus:ring-[var(--aula-primary-soft)]"
            />
            <datalist id="docs-escuelas-filtro">{escuelas.map((e) => <option key={e} value={e} />)}</datalist>
          </label>
          <FilterSelect label="Nivel" value={state.nivel} onChange={(nivel) => update({ nivel })} options={NIVEL_OPCIONES} />
          <FilterSelect label="Ordenar por" value={orden === 'actualizado' ? '' : orden} allLabel="Última actividad" onChange={(o) => update({ orden: o || 'actualizado' })}
            options={ORDENES.filter((o) => o.value !== 'actualizado')} />
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium">
            <input type="checkbox" className="h-4 w-4 accent-[var(--aula-primary)]" checked={state.vencidos === '1'} onChange={(e) => update({ vencidos: e.target.checked ? '1' : '' })} />
            Solo vencidos
          </label>
          {filtrado && (
            <button type="button" onClick={() => update({ q: '', estado: '', redactor: '', lote: '', categoria: '', nivel: '', vencidos: '' })}
              className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--aula-primary)] hover:underline">
              <X className="h-4 w-4" aria-hidden="true" /> Quitar filtros
            </button>
          )}
          <span className="ml-auto text-sm text-[var(--aula-muted)]" role="status">
            {loading && !data ? 'Cargando…' : `${numero(total)} ${total === 1 ? 'curso' : 'cursos'}`}
          </span>
        </div>
      </div>

      {esAdmin && selection.count > 0 && (
        <div className="sticky top-[4.5rem] z-10 mb-3 flex flex-wrap items-center gap-3 rounded-[var(--aula-radius)] border border-[#C9D6F2] bg-[var(--aula-info-soft)] px-4 py-2.5 shadow-[var(--aula-shadow)]" role="region" aria-label="Acciones con los cursos elegidos">
          <CheckSquare className="h-4 w-4 text-[var(--aula-primary)]" aria-hidden="true" />
          <span className="text-sm font-semibold text-[var(--aula-primary)]">
            {selection.count === 1 ? '1 curso elegido' : `${numero(selection.count)} cursos elegidos`}
          </span>
          {total > rows.length && selection.count < Math.min(total, TOPE_SELECCION) && (
            <Button size="sm" variant="ghost" onClick={seleccionarTodos} loading={todos.cargando} loadingLabel="Eligiendo…">
              {total > TOPE_SELECCION ? `Elegir los primeros ${numero(TOPE_SELECCION)} del filtro` : `Elegir los ${numero(total)} del filtro`}
            </Button>
          )}
          <span className="ml-auto flex flex-wrap gap-2">
            <Button size="sm" icon={UserPlus} onClick={() => setAsignando(true)}>Asignar, fecha y prioridad</Button>
            <Button size="sm" variant="ghost" onClick={selection.clear}>Quitar selección</Button>
          </span>
          {todos.error && <p className="w-full text-sm text-[var(--aula-danger)]" role="alert">{todos.error.message}</p>}
        </div>
      )}

      <DataTable
        caption="Cursos del estudio"
        columns={columns}
        rows={rows}
        loading={loading}
        error={error}
        onRetry={reload}
        rowHref={(c) => ruta(`/cursos/${c.id}`)}
        selection={esAdmin ? selection : undefined}
        sort={ordenesConColumna.includes(orden) ? columnaDeOrden : undefined}
        dir={orden === 'titulo' ? 'asc' : 'desc'}
        onSort={(key) => update({ orden: key === 'title' ? 'titulo' : key })}
        empty={(
          <div className="rounded-[var(--aula-radius-lg)] border border-dashed border-[var(--aula-border-strong)] bg-white px-6 py-12 text-center">
            <p className="text-base font-bold">{filtrado ? 'Ningún curso coincide con estos filtros' : esAdmin ? 'Todavía no hay cursos' : 'Todavía no tienes cursos asignados'}</p>
            <p className="mx-auto mt-1 max-w-md text-sm text-[var(--aula-muted)]">
              {filtrado ? 'Prueba quitando algún filtro.' : esAdmin ? 'Crea uno o impórtalos por CSV para empezar.' : 'Cuando la administración te asigne un curso, aparecerá aquí.'}
            </p>
          </div>
        )}
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Pagination page={page} pages={pages} total={total} pageSize={pageSize} onPage={(p) => update({ page: String(p) }, { resetPage: false })} />
        {total > 25 && (
          <label className="flex items-center gap-2 pt-3 text-sm text-[var(--aula-muted)]">
            Por página
            <select value={pageSize} onChange={(e) => update({ pageSize: e.target.value })} className="h-9 rounded-[var(--aula-radius-sm)] border border-[var(--aula-border-strong)] bg-white px-2 text-sm text-[var(--aula-text)]">
              {TAMANOS.map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
        )}
      </div>

      {esAdmin && <CrearCurso open={creando} onClose={() => setCreando(false)} escuelas={escuelas} />}
      {esAdmin && (
        <AsignarEnLote
          open={asignando}
          onClose={() => setAsignando(false)}
          ids={[...selection.selected]}
          onListo={() => { setAsignando(false); selection.clear(); reload(); }}
        />
      )}
    </>
  );
}
