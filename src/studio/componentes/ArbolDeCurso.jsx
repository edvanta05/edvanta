/**
 * Unidades y clases del curso. Todo lo que se mueve aquí es la copia de
 * trabajo: los estudiantes lo ven al publicar el curso.
 */
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowDown, ArrowUp, Bot, ClipboardList, Copy, Eye, FilePlus2, FolderInput, Pencil, Plus, Send, X } from 'lucide-react';
import { BLOCK_META } from '../../aula/blocks/meta';
import { Button } from '../../aula/ui/Button';
import { Modal } from '../../aula/ui/Dialog';
import { Select, TextArea, TextInput } from '../../aula/ui/Form';
import { ActionMenu } from '../../aula/ui/Menu';
import { DragHandle, moveBy, SortableItem, SortableList } from '../../aula/ui/Sortable';
import { Alert, EmptyState } from '../../aula/ui/States';
import { useToast } from '../../aula/ui/Toast';
import { useSelection } from '../../aula/ui/Table';
import { plural } from '../../aula/labels';
import { post, useStudioGet } from '../api';
import { useStudio } from '../contexto';
import { useAbrirClase } from './abrirClase';
import Estado from './Estado';
import { EnAula, tiempo } from './formacion';

/** Un formulario corto en un diálogo: nombre de unidad, de clase, destino… */
function Dialogo({ titulo, descripcion, boton, onCerrar, onEnviar, children, valido = true }) {
  const [error, setError] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const enviar = async (e) => { e.preventDefault(); if (!valido) return; setOcupado(true); setError(null); try { await onEnviar(); } catch (err) { setError(err); setOcupado(false); } };
  return (
    <Modal open size="sm" onClose={onCerrar} dismissable={!ocupado} title={titulo} description={descripcion} footer={<><Button variant="ghost" onClick={onCerrar} disabled={ocupado}>Cancelar</Button><Button type="submit" form="st-dialogo" loading={ocupado} disabled={!valido}>{boton}</Button></>}>
      <form id="st-dialogo" onSubmit={enviar} noValidate className="flex flex-col gap-4">{error && <Alert tone="danger">{error.message}</Alert>}{children}</form>
    </Modal>
  );
}

function NuevaClase({ unidad, onCerrar, estructura }) {
  const ir = useNavigate();
  const { data } = useStudioGet('/plantillas?clase=plantilla&tipo=clase');
  const [titulo, setTitulo] = useState('');
  const [plantilla, setPlantilla] = useState('');
  const elegida = data?.plantillas.find((p) => String(p.id) === plantilla);
  return (
    <Dialogo titulo="Nueva clase" descripcion={`En «${unidad.titulo}».`} boton="Crear" onCerrar={onCerrar} valido={Boolean(titulo.trim())} onEnviar={async () => {
      const r = await estructura({ accion: 'crear_clase', unidadId: unidad.id, titulo, plantillaId: plantilla || undefined }, plantilla ? null : 'Clase creada.');
      onCerrar();
      if (r.contenidoId) ir(`/studio/contenido/${r.contenidoId}`);
    }}>
      <TextInput label="Título de la clase" required maxLength={160} value={titulo} onChange={(e) => setTitulo(e.target.value)} data-autofocus />
      <Select label="Empezar desde" value={plantilla} onChange={(e) => setPlantilla(e.target.value)} options={[{ value: '', label: 'Una clase vacía' }, ...(data?.plantillas || []).map((p) => ({ value: String(p.id), label: p.nombre }))]} hint={elegida ? `${elegida.descripcion || ''} Trae las secciones con indicaciones para escribir; no se puede aprobar hasta completarlas.` : undefined} />
    </Dialogo>
  );
}

function Mover({ clase, unidades, onCerrar, estructura }) {
  const [destino, setDestino] = useState('');
  const [posicion, setPosicion] = useState('fin');
  const u = unidades.find((x) => String(x.id) === destino);
  return (
    <Dialogo titulo="Mover a otra unidad" descripcion={`«${clase.titulo}» conserva su contenido y el avance de los estudiantes.`} boton="Mover" onCerrar={onCerrar} valido={Boolean(u)}
      onEnviar={async () => { await estructura({ accion: 'mover_clase', claseId: clase.id, unidadId: u.id, posicion: posicion === 'fin' ? u.clases.length : Number(posicion) }, 'Clase movida.'); onCerrar(); }}>
      <Select label="Unidad" required placeholder="Elige una unidad" value={destino} onChange={(e) => { setDestino(e.target.value); setPosicion('fin'); }} options={unidades.filter((x) => !x.clases.some((c) => c.id === clase.id)).map((x) => ({ value: String(x.id), label: x.titulo }))} />
      {u?.clases.length > 0 && <Select label="Lugar" value={posicion} onChange={(e) => setPosicion(e.target.value)} options={[...u.clases.map((c, i) => ({ value: String(i), label: `Antes de «${c.titulo}»` })), { value: 'fin', label: 'Al final' }]} />}
    </Dialogo>
  );
}

function Renombrar({ de, valor, descripcion, conDescripcion, onCerrar, onGuardar, titulo }) {
  const [v, setV] = useState(valor);
  const [d, setD] = useState(descripcion || '');
  return (
    <Dialogo titulo={titulo} descripcion={de} boton="Guardar" onCerrar={onCerrar} valido={Boolean(v.trim())} onEnviar={async () => { await onGuardar(v, d); onCerrar(); }}>
      <TextInput label="Nombre" required maxLength={160} value={v} onChange={(e) => setV(e.target.value)} data-autofocus />
      {conDescripcion && <TextArea label="Descripción" rows={3} maxLength={1000} value={d} onChange={(e) => setD(e.target.value)} />}
    </Dialogo>
  );
}

const PUEDE_ENVIARSE = new Set(['borrador', 'en_investigacion', 'requiere_actualizacion']);

export default function ArbolDeCurso({ datos, recargar, admin }) {
  const { curso } = datos;
  const { puede } = useStudio();
  const toast = useToast();
  const ir = useNavigate();
  const sel = useSelection();
  const { abrir, abriendo } = useAbrirClase();
  const [unidades, setUnidades] = useState(datos.unidades);
  const [dialogo, setDialogo] = useState(null); // { tipo, unidad?, clase? }
  const [envio, setEnvio] = useState(null); // { hechas, total }
  const [resumen, setResumen] = useState(null);
  useEffect(() => { setUnidades(datos.unidades); }, [datos.unidades]);
  useEffect(() => { const m = /^#unidad-\d+$/.exec(window.location.hash); if (m) document.querySelector(m[0])?.scrollIntoView({ block: 'start' }); }, []);
  const edita = puede('cursos.estructura');
  const base = `/cursos/${curso.id}/estructura`;

  const estructura = async (body, mensaje) => { const r = await post(base, body); if (mensaje) toast.success(mensaje); recargar(); return r; };
  /** Se ve al momento; si el servidor lo rechaza, vuelve a como estaba. */
  const ordenar = async (nuevas, body) => { const antes = unidades; setUnidades(nuevas); try { await post(base, body); recargar(); } catch (e) { setUnidades(antes); toast.error(e.message); } };
  const ordenarUnidades = (l) => l && ordenar(l, { accion: 'ordenar_unidades', ids: l.map((u) => u.id) });
  const ordenarClases = (u, l) => l && ordenar(unidades.map((x) => (x.id === u.id ? { ...x, clases: l } : x)), { accion: 'ordenar_clases', unidadId: u.id, ids: l.map((c) => c.id) });
  const intentar = (fn) => async () => { try { await fn(); } catch (e) { toast.error(e.message); } };

  const todas = useMemo(() => unidades.flatMap((u) => u.clases), [unidades]);
  const elegidas = todas.filter((c) => sel.selected.has(c.id));
  const enviar = async () => {
    const salida = { bien: 0, mal: [] };
    setResumen(null);
    for (const [i, c] of elegidas.entries()) {
      setEnvio({ hechas: i, total: elegidas.length });
      try {
        if (c.estado && !PUEDE_ENVIARSE.has(c.estado)) throw new Error(c.estado === 'publicado' ? 'No tiene cambios desde que se publicó.' : 'Ya está en revisión o aprobada.');
        const id = c.contenidoId || (await post(`/clases/${c.id}/abrir`)).id;
        await post(`/contenidos/${id}/estado`, { a: 'pendiente_revision' });
        salida.bien += 1;
      } catch (e) { salida.mal.push([c.titulo, e.message]); }
    }
    setEnvio(null); setResumen(salida); sel.clear(); recargar();
  };

  const fila = (u, c, i) => {
    const Tipos = [...new Set(c.bloques)].slice(0, 5);
    return (
      <SortableItem key={c.id} id={c.id} className="flex items-center gap-1.5 bg-white px-2 py-2 sm:gap-2 sm:px-3">
        <input type="checkbox" className="h-4 w-4 shrink-0 accent-[var(--studio-morado)]" aria-label={`Elegir «${c.titulo}»`} checked={sel.selected.has(c.id)} onChange={() => sel.toggle(c.id)} />
        {edita && <DragHandle label={`Mover «${c.titulo}»`} />}
        <div className="min-w-0 flex-1">
          <button type="button" disabled={abriendo === c.id} onClick={() => abrir(c)} className="block max-w-full text-left text-sm font-semibold leading-snug hover:text-[var(--studio-morado)] hover:underline">{c.tituloBorrador || c.titulo}</button>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-[var(--aula-muted)]">
            {c.contenidoId ? <Estado estado={c.estado} /> : <span>Sin abrir en Studio</span>}
            {!c.publicada && <span className="font-semibold text-[var(--aula-warning)]">{curso.publicado ? 'No está en la versión publicada' : 'Sin publicar'}</span>}
            {c.tituloBorrador && <span>En el aula: «{c.titulo}»</span>}
            {!c.obligatoria && <span>Opcional</span>}
            {!c.bloques.length && <span>Sin contenido en el aula</span>}
          </p>
        </div>
        <span className="hidden items-center gap-1 text-[var(--aula-subtle)] lg:flex">{Tipos.map((t) => { const M = BLOCK_META[t]; return M ? <span key={t} title={M.label}><M.icon className="h-3.5 w-3.5" aria-label={M.label} /></span> : null; })}</span>
        <span className="hidden w-16 shrink-0 text-right text-xs tabular-nums text-[var(--aula-muted)] sm:block">{c.minutos ? tiempo(c.minutos) : ''}</span>
        <ActionMenu size="sm" label={`Acciones de «${c.titulo}»`} items={[
          { label: puede('contenido.editar') ? 'Editar' : 'Abrir', icon: Pencil, onSelect: () => abrir(c) },
          ...(admin ? [{ label: 'Ver como estudiante', icon: Eye, onSelect: () => ir(`/aula/admin/cursos/${curso.id}/vista-previa/${c.id}`) }] : []),
          ...(edita ? [
            ...(puede('contenido.editar') ? [{ label: 'Renombrar', icon: Pencil, onSelect: () => setDialogo({ tipo: 'clase', clase: c }) }] : []),
            { label: 'Duplicar', icon: Copy, onSelect: intentar(() => estructura({ accion: 'duplicar_clase', claseId: c.id }, 'Clase duplicada.')) },
            { label: 'Subir', icon: ArrowUp, disabled: i === 0, onSelect: () => ordenarClases(u, moveBy(u.clases, c.id, -1)) },
            { label: 'Bajar', icon: ArrowDown, disabled: i === u.clases.length - 1, onSelect: () => ordenarClases(u, moveBy(u.clases, c.id, 1)) },
            { label: 'Mover a otra unidad', icon: FolderInput, disabled: unidades.length < 2, onSelect: () => setDialogo({ tipo: 'mover', clase: c }) }] : [])]} />
      </SortableItem>
    );
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="h-4 w-4 accent-[var(--studio-morado)]" checked={todas.length > 0 && elegidas.length === todas.length} onChange={(e) => sel.toggleAll(todas.map((c) => c.id), e.target.checked)} /> Elegir todas las clases</label>
        {edita && <Button size="sm" variant="secondary" icon={Plus} className="ml-auto" onClick={() => setDialogo({ tipo: 'nueva_unidad' })}>Agregar unidad</Button>}
      </div>
      {resumen && (
        <Alert tone={resumen.mal.length ? 'warning' : 'success'} title={resumen.bien ? `${plural(resumen.bien, 'clase enviada', 'clases enviadas')} a revisión` : 'No se envió ninguna clase'} action={<Button size="sm" variant="ghost" onClick={() => setResumen(null)}>Cerrar</Button>}>
          {resumen.mal.length > 0 && <ul className="list-disc pl-4">{resumen.mal.map(([t, m]) => <li key={t}><strong>{t}</strong>: {m}</li>)}</ul>}
        </Alert>
      )}
      {!unidades.length && <EmptyState title="El curso no tiene unidades" description={edita ? 'Agrega la primera y luego sus clases.' : undefined} action={edita && <Button icon={Plus} onClick={() => setDialogo({ tipo: 'nueva_unidad' })}>Agregar unidad</Button>} />}
      <SortableList items={unidades} disabled={!edita} itemLabel={(u) => `la unidad ${u?.titulo}`} onReorder={ordenarUnidades}>
        <ol className="flex flex-col gap-4">
          {unidades.map((u, i) => (
            <SortableItem key={u.id} id={u.id} className="rounded-2xl border border-[var(--aula-border)] bg-white">
              <div id={`unidad-${u.id}`} className="flex scroll-mt-20 items-center gap-1.5 px-2 py-2.5 sm:px-3">
                {edita && <DragHandle label={`Mover la unidad ${i + 1}`} />}
                <div className="min-w-0 flex-1">
                  <h2 className="text-sm font-bold leading-snug sm:text-base">{/^(unidad|módulo)\s/i.test(u.titulo) ? '' : `${i + 1}. `}{u.titulo}</h2>
                  <p className="text-xs text-[var(--aula-muted)]">{plural(u.clases.length, 'clase')}{u.descripcion ? ` · ${u.descripcion}` : ''}</p>
                </div>
                {edita && <Button size="sm" variant="ghost" icon={FilePlus2} onClick={() => setDialogo({ tipo: 'nueva_clase', unidad: u })}><span className="hidden sm:inline">Clase</span><span className="sr-only sm:hidden">Agregar clase</span></Button>}
                <ActionMenu size="sm" label={`Acciones de la unidad ${i + 1}`} items={[
                  { label: 'Elegir sus clases', disabled: !u.clases.length, onSelect: () => sel.toggleAll(u.clases.map((c) => c.id), true) },
                  ...(edita ? [
                    { label: 'Nombre y descripción', icon: Pencil, onSelect: () => setDialogo({ tipo: 'unidad', unidad: u }) },
                    { label: 'Duplicar', icon: Copy, onSelect: intentar(() => estructura({ accion: 'duplicar_unidad', unidadId: u.id }, 'Unidad duplicada.')) },
                    { label: 'Subir', icon: ArrowUp, disabled: i === 0, onSelect: () => ordenarUnidades(moveBy(unidades, u.id, -1)) },
                    { label: 'Bajar', icon: ArrowDown, disabled: i === unidades.length - 1, onSelect: () => ordenarUnidades(moveBy(unidades, u.id, 1)) }] : [])]} />
              </div>
              <SortableList items={u.clases} disabled={!edita} itemLabel={(c) => `la clase ${c?.titulo}`} onReorder={(l) => ordenarClases(u, l)}>
                <ol className="divide-y divide-[var(--aula-border)] overflow-hidden rounded-b-2xl border-t border-[var(--aula-border)]">
                  {u.clases.length ? u.clases.map((c, k) => fila(u, c, k)) : <li className="px-4 py-3 text-sm text-[var(--aula-muted)]">Sin clases. Una unidad vacía impide publicar el curso.</li>}
                </ol>
              </SortableList>
              {datos.evaluaciones.filter((e) => e.module_id === u.id).map((e) => (
                <button key={e.id} type="button" onClick={() => ir(`/studio/evaluaciones?curso=${curso.id}&quiz=${e.id}`)} className="flex w-full items-center gap-2 border-t border-[var(--aula-border)] px-4 py-2 text-left text-sm hover:bg-[var(--aula-surface-muted)]"><ClipboardList className="h-4 w-4 shrink-0 text-[var(--aula-muted)]" aria-hidden="true" /><span className="min-w-0 flex-1 truncate">{e.titulo}</span><EnAula estado={e.estado} /></button>
              ))}
            </SortableItem>
          ))}
        </ol>
      </SortableList>

      {elegidas.length > 0 && (
        <div role="region" aria-label="Clases elegidas" className="sticky bottom-3 z-20 flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--studio-morado)] bg-white p-3 shadow-[var(--aula-shadow-lg)]">
          <span className="mr-auto text-sm font-bold" aria-live="polite">{envio ? `Enviando ${envio.hechas + 1} de ${envio.total}…` : plural(elegidas.length, 'clase elegida', 'clases elegidas')}</span>
          {puede('contenido.editar') && <Button size="sm" icon={Send} loading={Boolean(envio)} onClick={enviar}>Enviar a revisión</Button>}
          {puede('ia.usar') && <Button size="sm" variant="secondary" icon={Bot} to={`/studio/ia?curso=${curso.id}&clases=${elegidas.map((c) => c.id).join(',')}`}>Trabajar con IA</Button>}
          <Button size="sm" variant="ghost" icon={X} onClick={sel.clear} disabled={Boolean(envio)}>Quitar selección</Button>
        </div>
      )}

      {dialogo?.tipo === 'nueva_clase' && <NuevaClase unidad={dialogo.unidad} onCerrar={() => setDialogo(null)} estructura={estructura} />}
      {dialogo?.tipo === 'mover' && <Mover clase={dialogo.clase} unidades={unidades} onCerrar={() => setDialogo(null)} estructura={estructura} />}
      {dialogo?.tipo === 'nueva_unidad' && <Renombrar titulo="Nueva unidad" valor="" conDescripcion onCerrar={() => setDialogo(null)} onGuardar={(titulo, descripcion) => estructura({ accion: 'crear_unidad', titulo, descripcion }, 'Unidad creada.')} />}
      {dialogo?.tipo === 'unidad' && <Renombrar titulo="Nombre de la unidad" valor={dialogo.unidad.titulo} descripcion={dialogo.unidad.descripcion} conDescripcion onCerrar={() => setDialogo(null)} onGuardar={(titulo, descripcion) => estructura({ accion: 'editar_unidad', unidadId: dialogo.unidad.id, titulo, descripcion }, 'Unidad guardada.')} />}
      {dialogo?.tipo === 'clase' && <Renombrar titulo="Renombrar la clase" de="El nombre nuevo queda en el borrador y se ve al publicar la clase." valor={dialogo.clase.tituloBorrador || dialogo.clase.titulo} onCerrar={() => setDialogo(null)} onGuardar={(titulo) => estructura({ accion: 'renombrar_clase', claseId: dialogo.clase.id, titulo }, 'Nombre guardado en el borrador.')} />}
    </div>
  );
}
