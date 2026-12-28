/**
 * Unidades y clases de un curso: crear (en blanco o con plantilla),
 * renombrar, ordenar arrastrando (o con «Subir» y «Bajar»), mover entre
 * unidades, duplicar y borrar. Cada clase muestra su estado, sus palabras
 * y quién la está editando ahora. Los cambios de orden se ven al
 * instante y se guardan detrás; si el servidor no los acepta, se vuelve a
 * cargar el curso.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown, ArrowUp, Copy, FilePlus2, FileUp, FolderInput, FolderPlus, Pencil, PenLine, Plus, Trash2,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAsync } from '../../aula/hooks';
import { Link } from '../../aula/navegacion';
import { Button } from '../../aula/ui/Button';
import { ConfirmDialog, Modal } from '../../aula/ui/Dialog';
import { Select, TextInput } from '../../aula/ui/Form';
import { ActionMenu } from '../../aula/ui/Menu';
import {
  DragHandle, SortableItem, SortableList, moveBy,
} from '../../aula/ui/Sortable';
import { Alert, EmptyState } from '../../aula/ui/States';
import { useToast } from '../../aula/ui/Toast';
import {
  borrarClase, borrarUnidad, crearClase, crearUnidad, duplicarClase, listarPlantillas, moverClase,
  ordenarClases, ordenarUnidades, actualizarClase, actualizarUnidad,
} from '../api';
import { ruta } from '../base';
import { hace, numero } from '../lib/estados';
import { nombreDeUnidad } from '../lib/estructura';
import { Editando, EstadoDeClase } from '../piezas';

const PLANTILLA_GUARDADA = 'edvanta.docs.plantilla';
const leerPlantilla = () => { try { return localStorage.getItem(PLANTILLA_GUARDADA) || ''; } catch { return ''; } };
const guardarPlantilla = (v) => { try { localStorage.setItem(PLANTILLA_GUARDADA, v); } catch { /* sin almacenamiento */ } };

/** Un título que se edita en su sitio: Enter guarda, Escape cancela. */
function TituloEditable({ valor, onGuardar, onCerrar, etiqueta, max = 200 }) {
  const [texto, setTexto] = useState(valor);
  const ref = useRef(null);
  useEffect(() => { ref.current?.focus(); ref.current?.select(); }, []);
  const guardar = () => {
    const t = texto.trim();
    if (t && t !== valor) onGuardar(t);
    onCerrar();
  };
  return (
    <input
      ref={ref}
      value={texto}
      maxLength={max}
      aria-label={etiqueta}
      onChange={(e) => setTexto(e.target.value)}
      onBlur={guardar}
      onKeyDown={(e) => {
        if (e.key === 'Enter') { e.preventDefault(); guardar(); }
        if (e.key === 'Escape') { e.preventDefault(); onCerrar(); }
      }}
      className="h-9 w-full min-w-0 rounded-[var(--aula-radius-sm)] border border-[var(--aula-primary)] bg-white px-2.5 text-sm font-semibold focus:outline-none focus:ring-[3px] focus:ring-[var(--aula-primary-soft)]"
    />
  );
}

function NuevaClase({ unidad, plantillas, courseId, onCreada, onSubirWord }) {
  const toast = useToast();
  const navigate = useNavigate();
  const [abierto, setAbierto] = useState(false);
  const [title, setTitle] = useState('');
  const [plantillaId, setPlantillaId] = useState(leerPlantilla);
  const [busy, setBusy] = useState(null);
  const [error, setError] = useState(null);

  // «Crear y escribir» abre la clase en el editor; «Crear otra» deja el formulario listo para la siguiente.
  const crear = async (abrir) => {
    if (!title.trim()) { setError('Escribe el título de la clase.'); return; }
    setBusy(abrir ? 'abrir' : 'otra');
    setError(null);
    try {
      const clase = await crearClase(unidad.id, { title: title.trim(), plantillaId: plantillaId || undefined });
      guardarPlantilla(plantillaId);
      setTitle('');
      if (abrir && clase?.id) {
        navigate(ruta(`/cursos/${courseId}/clases/${clase.id}`));
        return;
      }
      toast.success('Clase creada.');
      onCreada();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(null);
    }
  };

  if (!abierto) {
    return (
      <div className="flex flex-wrap gap-1">
        <button type="button" onClick={() => setAbierto(true)} className="flex items-center gap-2 rounded-[var(--aula-radius-sm)] px-3 py-2.5 text-sm font-semibold text-[var(--aula-primary)] hover:bg-[var(--aula-primary-soft)]">
          <Plus className="h-4 w-4" aria-hidden="true" /> Agregar clase
        </button>
        {onSubirWord && (
          <button type="button" onClick={() => onSubirWord(unidad)} className="flex items-center gap-2 rounded-[var(--aula-radius-sm)] px-3 py-2.5 text-sm font-semibold text-[var(--aula-primary)] hover:bg-[var(--aula-primary-soft)]">
            <FileUp className="h-4 w-4" aria-hidden="true" /> Subir clases desde Word
          </button>
        )}
      </div>
    );
  }
  return (
    <form onSubmit={(e) => { e.preventDefault(); crear(true); }} className="flex flex-col gap-3 rounded-[var(--aula-radius)] border border-dashed border-[var(--aula-border-strong)] bg-white p-3 lg:flex-row lg:items-end">
      <TextInput className="flex-1" label="Título de la clase nueva" value={title} maxLength={200} error={error || undefined} onChange={(e) => setTitle(e.target.value)} autoFocus />
      <Select className="lg:w-56" label="Empieza" value={plantillaId} onChange={(e) => setPlantillaId(e.target.value)}
        options={(plantillas || []).map((p) => ({ value: String(p.id), label: `Con la plantilla «${p.nombre}»` }))} placeholder="En blanco" />
      <div className="flex flex-wrap gap-2">
        <Button type="submit" loading={busy === 'abrir'} loadingLabel="Creando…" disabled={Boolean(busy)} icon={PenLine}>Crear y escribir</Button>
        <Button variant="secondary" onClick={() => crear(false)} loading={busy === 'otra'} loadingLabel="Creando…" disabled={Boolean(busy)} icon={FilePlus2}>Crear otra</Button>
        <Button variant="ghost" onClick={() => { setAbierto(false); setError(null); }} disabled={Boolean(busy)}>Cancelar</Button>
      </div>
    </form>
  );
}

function MoverClase({ clase, unidades, onClose, onMovida }) {
  const [destino, setDestino] = useState('');
  const [posicion, setPosicion] = useState('fin');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  useEffect(() => {
    if (clase) {
      const otra = unidades.find((u) => !u.clases.some((c) => c.id === clase.id));
      setDestino(String(otra?.id || unidades[0]?.id || ''));
      setPosicion('fin');
      setError(null);
    }
  }, [clase, unidades]);
  const unidad = unidades.find((u) => String(u.id) === destino);
  const hermanas = (unidad?.clases || []).filter((c) => c.id !== clase?.id);

  const mover = async () => {
    const position = posicion === 'inicio' ? 0 : posicion === 'fin' ? hermanas.length : hermanas.findIndex((c) => String(c.id) === posicion) + 1;
    setBusy(true);
    setError(null);
    try {
      await moverClase(clase.id, { moduleId: Number(destino), position });
      onMovida();
    } catch (err) {
      setError(err);
      setBusy(false);
    }
  };

  return (
    <Modal
      open={Boolean(clase)}
      onClose={busy ? undefined : onClose}
      dismissable={!busy}
      size="sm"
      title="Mover la clase"
      description={clase ? `«${clase.title}»` : undefined}
      footer={(
        <>
          <Button variant="ghost" onClick={onClose} disabled={busy}>Cancelar</Button>
          <Button onClick={mover} loading={busy} loadingLabel="Moviendo…" disabled={!destino}>Mover</Button>
        </>
      )}
    >
      <div className="flex flex-col gap-4">
        {error && <Alert tone="danger">{error.message}</Alert>}
        <Select label="A la unidad" value={destino} onChange={(e) => { setDestino(e.target.value); setPosicion('fin'); }}
          options={unidades.map((u, i) => ({ value: String(u.id), label: nombreDeUnidad(u, i) }))} />
        <Select label="En qué lugar" value={posicion} onChange={(e) => setPosicion(e.target.value)} options={[
          { value: 'inicio', label: 'Al principio' },
          ...hermanas.map((c) => ({ value: String(c.id), label: `Después de «${c.title}»` })),
          { value: 'fin', label: 'Al final' },
        ]} />
      </div>
    </Modal>
  );
}

function FilaDeClase({
  clase, numeroUnidad, indice, total, courseId, puede, onRenombrar, onSubir, onBajar, onMover, onDuplicar, onBorrar,
}) {
  const [editando, setEditando] = useState(false);
  const navigate = useNavigate();
  const href = ruta(`/cursos/${courseId}/clases/${clase.id}`);
  return (
    <div className="flex items-center gap-2 rounded-[var(--aula-radius)] border border-[var(--aula-border)] bg-white py-2 pl-1.5 pr-2 transition-colors hover:border-[var(--aula-border-strong)] sm:gap-3">
      {puede ? <DragHandle label={`Mover la clase ${clase.title}`} /> : <span className="w-1" />}
      <span className="w-9 shrink-0 text-right text-xs font-semibold tabular-nums text-[var(--aula-subtle)]">{numeroUnidad}.{indice + 1}</span>
      <div className="min-w-0 flex-1">
        {editando ? (
          <TituloEditable valor={clase.title} etiqueta="Título de la clase" onGuardar={onRenombrar} onCerrar={() => setEditando(false)} />
        ) : (
          <Link to={href} className="block truncate text-sm font-semibold text-[var(--aula-text)] hover:text-[var(--aula-primary)] hover:underline">{clase.title}</Link>
        )}
        <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[var(--aula-muted)]">
          <span className="sm:hidden"><EstadoDeClase estado={clase.estado} /></span>
          {clase.subtitle && <span className="max-w-[24rem] truncate">{clase.subtitle}</span>}
          <span className="tabular-nums">{numero(clase.palabras)} palabras</span>
          {clase.actualizadoEn && <span>Editada {hace(clase.actualizadoEn)}{clase.actualizadoPor?.nombre ? ` por ${clase.actualizadoPor.nombre}` : ''}</span>}
        </p>
      </div>
      <Editando personas={clase.editando} />
      <span className="hidden sm:inline-flex"><EstadoDeClase estado={clase.estado} /></span>
      <Button size="sm" variant="secondary" to={href} icon={PenLine} className="hidden md:inline-flex">Escribir</Button>
      <ActionMenu
        label={`Acciones de la clase ${clase.title}`}
        items={[
          { label: 'Abrir en el editor', icon: PenLine, onSelect: () => navigate(href) },
          ...(puede ? [
            { label: 'Renombrar', icon: Pencil, onSelect: () => setEditando(true) },
            { label: 'Subir', icon: ArrowUp, onSelect: onSubir, disabled: indice === 0 },
            { label: 'Bajar', icon: ArrowDown, onSelect: onBajar, disabled: indice === total - 1 },
            { label: 'Mover a otra unidad…', icon: FolderInput, onSelect: onMover },
            { label: 'Duplicar', icon: Copy, onSelect: onDuplicar, hint: 'Copia el contenido en una clase nueva' },
            'separator',
            { label: 'Borrar la clase', icon: Trash2, tone: 'danger', onSelect: onBorrar },
          ] : []),
        ]}
      />
    </div>
  );
}

function Unidad({
  unidad, indice, total, courseId, puede, plantillas, acciones,
}) {
  const [editando, setEditando] = useState(false);
  const aprobadas = unidad.clases.filter((c) => c.estado === 'aprobada').length;
  return (
    <section aria-label={`Unidad ${indice + 1}: ${unidad.title}`} className="rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-[var(--aula-surface-muted)]">
      <div className="flex items-center gap-2 border-b border-[var(--aula-border)] bg-white px-2 py-3 sm:px-3 rounded-t-[var(--aula-radius-lg)]">
        {puede ? <DragHandle label={`Mover la unidad ${unidad.title}`} /> : <span className="w-1" />}
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--aula-secondary)]">Unidad {indice + 1}</p>
          {editando ? (
            <TituloEditable valor={unidad.title} etiqueta="Título de la unidad" onGuardar={(t) => acciones.renombrarUnidad(unidad, t)} onCerrar={() => setEditando(false)} />
          ) : (
            <h3 className="truncate text-base font-bold text-[var(--aula-text)]">{unidad.title}</h3>
          )}
        </div>
        <span className="hidden shrink-0 text-xs text-[var(--aula-muted)] sm:block">
          {unidad.clases.length === 1 ? '1 clase' : `${unidad.clases.length} clases`} · {aprobadas} {aprobadas === 1 ? 'aprobada' : 'aprobadas'}
        </span>
        {puede && (
          <ActionMenu
            label={`Acciones de la unidad ${unidad.title}`}
            items={[
              { label: 'Renombrar', icon: Pencil, onSelect: () => setEditando(true) },
              { label: 'Subir', icon: ArrowUp, onSelect: () => acciones.moverUnidad(unidad, -1), disabled: indice === 0 },
              { label: 'Bajar', icon: ArrowDown, onSelect: () => acciones.moverUnidad(unidad, 1), disabled: indice === total - 1 },
              'separator',
              { label: 'Borrar la unidad', icon: Trash2, tone: 'danger', onSelect: () => acciones.pedirBorrar({ tipo: 'unidad', item: unidad }) },
            ]}
          />
        )}
      </div>
      <div className="flex flex-col gap-2 p-2 sm:p-3">
        {unidad.clases.length === 0 && <p className="px-3 py-2 text-sm text-[var(--aula-muted)]">Esta unidad todavía no tiene clases.</p>}
        <SortableList items={unidad.clases} onReorder={(lista) => acciones.ordenarClases(unidad, lista)} itemLabel={(c) => c?.title} disabled={!puede}>
          <ol className="flex flex-col gap-2">
            {unidad.clases.map((c, i) => (
              <SortableItem key={c.id} id={c.id}>
                <FilaDeClase
                  clase={c}
                  numeroUnidad={indice + 1}
                  indice={i}
                  total={unidad.clases.length}
                  courseId={courseId}
                  puede={puede}
                  onRenombrar={(t) => acciones.renombrarClase(unidad, c, t)}
                  onSubir={() => acciones.moverClaseEnUnidad(unidad, c, -1)}
                  onBajar={() => acciones.moverClaseEnUnidad(unidad, c, 1)}
                  onMover={() => acciones.pedirMover(c)}
                  onDuplicar={() => acciones.duplicar(c)}
                  onBorrar={() => acciones.pedirBorrar({ tipo: 'clase', item: c })}
                />
              </SortableItem>
            ))}
          </ol>
        </SortableList>
        {puede && <NuevaClase unidad={unidad} plantillas={plantillas} courseId={courseId} onCreada={acciones.recargar} onSubirWord={acciones.subirWord} />}
      </div>
    </section>
  );
}

function NuevaUnidad({ courseId, numeroSiguiente, onCreada }) {
  const toast = useToast();
  const [abierto, setAbierto] = useState(false);
  const [title, setTitle] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const crear = async (e) => {
    e.preventDefault();
    if (!title.trim()) { setError('Escribe el título de la unidad.'); return; }
    setBusy(true);
    setError(null);
    try {
      await crearUnidad(courseId, { title: title.trim() });
      setTitle('');
      setAbierto(false);
      toast.success('Unidad creada.');
      onCreada();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };
  if (!abierto) return <Button variant="secondary" icon={FolderPlus} onClick={() => setAbierto(true)} className="self-start">Agregar unidad</Button>;
  return (
    <form onSubmit={crear} className="flex flex-col gap-3 rounded-[var(--aula-radius-lg)] border border-dashed border-[var(--aula-border-strong)] bg-white p-4 sm:flex-row sm:items-end">
      <TextInput className="flex-1" label={`Título de la unidad ${numeroSiguiente}`} value={title} maxLength={200} error={error || undefined} onChange={(e) => setTitle(e.target.value)} autoFocus />
      <div className="flex gap-2">
        <Button type="submit" loading={busy} loadingLabel="Creando…">Crear unidad</Button>
        <Button variant="ghost" onClick={() => setAbierto(false)} disabled={busy}>Cancelar</Button>
      </div>
    </form>
  );
}

export default function Estructura({
  courseId, datos, setDatos, recargar, onSubirWord,
}) {
  const toast = useToast();
  const plantillas = useAsync(() => listarPlantillas(), []);
  const [moviendo, setMoviendo] = useState(null);
  const [borrando, setBorrando] = useState(null);
  const unidades = datos.unidades || [];
  const puede = Boolean(datos.permisos?.estructura);

  const conUnidades = (fn) => setDatos((d) => ({ ...d, unidades: fn(d.unidades || []) }));
  const fallo = (err) => { toast.error(err?.message || 'No se pudo guardar el cambio.'); recargar(); };

  const acciones = useMemo(() => ({
    recargar,
    ordenarUnidades: (lista) => {
      conUnidades(() => lista);
      ordenarUnidades(courseId, lista.map((u) => u.id)).catch(fallo);
    },
    moverUnidad: (unidad, delta) => {
      const lista = moveBy(unidades, unidad.id, delta);
      if (lista) acciones.ordenarUnidades(lista);
    },
    renombrarUnidad: (unidad, title) => {
      conUnidades((us) => us.map((u) => (u.id === unidad.id ? { ...u, title } : u)));
      actualizarUnidad(unidad.id, { title }).catch(fallo);
    },
    ordenarClases: (unidad, lista) => {
      conUnidades((us) => us.map((u) => (u.id === unidad.id ? { ...u, clases: lista } : u)));
      ordenarClases(unidad.id, lista.map((c) => c.id)).catch(fallo);
    },
    moverClaseEnUnidad: (unidad, clase, delta) => {
      const lista = moveBy(unidad.clases, clase.id, delta);
      if (lista) acciones.ordenarClases(unidad, lista);
    },
    renombrarClase: (unidad, clase, title) => {
      conUnidades((us) => us.map((u) => (u.id === unidad.id ? { ...u, clases: u.clases.map((c) => (c.id === clase.id ? { ...c, title } : c)) } : u)));
      actualizarClase(clase.id, { title }).catch(fallo);
    },
    duplicar: (clase) => {
      duplicarClase(clase.id).then(() => { toast.success('Clase duplicada.'); recargar(); }).catch(fallo);
    },
    pedirMover: setMoviendo,
    pedirBorrar: setBorrando,
    subirWord: onSubirWord,
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [courseId, unidades, recargar, onSubirWord]);

  const borrar = async () => {
    if (borrando.tipo === 'unidad') await borrarUnidad(borrando.item.id);
    else await borrarClase(borrando.item.id);
    toast.success(borrando.tipo === 'unidad' ? 'Unidad borrada.' : 'Clase borrada.');
    recargar();
  };

  return (
    <div className="flex flex-col gap-4">
      {!puede && (
        <Alert tone="info">Puedes abrir y escribir las clases. Para cambiar las unidades o el orden, pídeselo a quien administra el curso.</Alert>
      )}
      {!unidades.length && (
        <EmptyState icon={FolderPlus} title="Este curso todavía no tiene unidades" description={puede ? 'Crea la primera unidad y agrégale clases: en blanco, con una plantilla o subiendo tus documentos de Word.' : 'Cuando la administración arme las unidades, aparecerán aquí.'} />
      )}
      {unidades.length > 0 && (
        <SortableList items={unidades} onReorder={acciones.ordenarUnidades} itemLabel={(u) => u?.title} disabled={!puede}>
          <ol className="flex flex-col gap-4">
            {unidades.map((u, i) => (
              <SortableItem key={u.id} id={u.id}>
                <Unidad unidad={u} indice={i} total={unidades.length} courseId={courseId} puede={puede} plantillas={plantillas.data} acciones={acciones} />
              </SortableItem>
            ))}
          </ol>
        </SortableList>
      )}
      {puede && <NuevaUnidad courseId={courseId} numeroSiguiente={unidades.length + 1} onCreada={recargar} />}

      <MoverClase clase={moviendo} unidades={unidades} onClose={() => setMoviendo(null)} onMovida={() => { setMoviendo(null); toast.success('Clase movida.'); recargar(); }} />
      <ConfirmDialog
        open={Boolean(borrando)}
        onClose={() => setBorrando(null)}
        onConfirm={borrar}
        tone="danger"
        confirmLabel="Borrar"
        title={borrando?.tipo === 'unidad' ? 'Borrar la unidad' : 'Borrar la clase'}
        description={borrando ? `«${borrando.item.title}»` : undefined}
      >
        <p className="text-sm leading-relaxed text-[var(--aula-muted)]">
          {borrando?.tipo === 'unidad'
            ? `Se borran la unidad y sus ${borrando.item.clases?.length || 0} clases, con todo lo escrito en ellas. No se puede deshacer.`
            : 'Se borra la clase con todo lo escrito en ella. No se puede deshacer.'}
          {' '}Si ya está publicada en el Aula, solo la administración puede borrarla.
        </p>
      </ConfirmDialog>
    </div>
  );
}
