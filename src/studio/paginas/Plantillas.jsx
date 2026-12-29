/** Plantillas (punto de partida de un contenido) y componentes (bloques que se reutilizan). */
import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowLeft, Component, LayoutTemplate, Plus } from 'lucide-react';
import { problemasDeDocumento } from '../../../api/lib/estudio/documento.js';
import { fmtDate, plural } from '../../aula/labels';
import { Button } from '../../aula/ui/Button';
import { ConfirmDialog } from '../../aula/ui/Dialog';
import { errorsFrom, Select, TextInput } from '../../aula/ui/Form';
import { PageHeader } from '../../aula/ui/Page';
import { Alert, EmptyState, ErrorState, LoadingBlock } from '../../aula/ui/States';
import { FilterSelect } from '../../aula/ui/Table';
import { Segmented } from '../../aula/ui/Tabs';
import { useToast } from '../../aula/ui/Toast';
import { del, post, put, useStudioGet } from '../api';
import { useStudio } from '../contexto';
import { CitasProvider, idsDe } from '../editor/citas';
import EditorDeBloques from '../editor/EditorDeBloques';

const CUERPOS = { documento: lazy(() => import('../editor/CuerpoDocumento')), clase: lazy(() => import('../editor/CuerpoClase')), monografia: lazy(() => import('../editor/CuerpoMonografia')) };
const SIN_COMPONENTE = ['componente'];
const vacios = { documento: { v: 1, bloques: [], resumen: '', portada: null, autor: '', revisor: '', revisorUrl: '', relacionados: [], bibliografia: [] } };

function Editor({ inicial, onCerrar, onGuardado }) {
  const { puede, tipos } = useStudio();
  const toast = useToast();
  const [p, setP] = useState(inicial);
  const [error, setError] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const [salir, setSalir] = useState(false);
  const [quitar, setQuitar] = useState(false);
  const componente = p.clase === 'componente';
  const formato = componente ? 'documento' : tipos[p.tipo].formato;
  const soloLectura = !puede('plantillas.editar');
  const sucio = p !== inicial;
  const onDatos = (v) => setP((x) => ({ ...x, datos: typeof v === 'function' ? v(x.datos) : v }));
  const ids = useMemo(() => idsDe(formato, p.datos), [formato, p.datos]);
  // En una plantilla los huecos son intencionales; un componente va tal cual a lo publicado.
  const problemas = useMemo(() => (componente && p.datos.bloques.length ? problemasDeDocumento(p.datos) : []), [componente, p.datos]);
  useEffect(() => { if (!sucio) return undefined; const f = (e) => { e.preventDefault(); e.returnValue = ''; }; window.addEventListener('beforeunload', f); return () => window.removeEventListener('beforeunload', f); }, [sucio]);
  const { fields, general } = errorsFrom(error, ['nombre', 'descripcion']);
  const guardar = async () => {
    if (!p.nombre.trim()) { setError({ message: 'Ponle un nombre.', field: 'nombre' }); return; }
    setOcupado(true); setError(null);
    const cuerpo = { clase: p.clase, tipo: p.tipo, nombre: p.nombre, descripcion: p.descripcion, datos: p.datos };
    try { if (p.id) await put(`/plantillas/${p.id}`, cuerpo); else await post('/plantillas', cuerpo); toast.success('Guardado.'); onGuardado(); } catch (e) { setError(e); setOcupado(false); }
  };
  const Cuerpo = CUERPOS[formato];
  return (
    <CitasProvider ids={ids}>
      <button type="button" onClick={() => (sucio ? setSalir(true) : onCerrar())} className="mb-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--aula-muted)] hover:text-[var(--aula-text)]"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Plantillas y componentes</button>
      <PageHeader title={p.id ? p.nombre || 'Sin nombre' : componente ? 'Componente nuevo' : `Plantilla nueva · ${tipos[p.tipo].nombre}`} description={componente ? 'Al cambiarlo, los contenidos que lo usan toman el cambio la próxima vez que se publiquen.' : 'Los contenidos creados con ella no cambian si después la editas.'}
        actions={!soloLectura && <>{p.id && <Button variant="danger-soft" onClick={() => setQuitar(true)}>Eliminar</Button>}<Button onClick={guardar} loading={ocupado}>Guardar</Button></>} />
      {general && <Alert tone="danger" className="mb-4">{general}</Alert>}
      <div className="max-w-4xl">
        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <TextInput label="Nombre" required maxLength={160} readOnly={soloLectura} value={p.nombre} error={fields.nombre} onChange={(e) => setP({ ...p, nombre: e.target.value })} data-autofocus />
          <TextInput label="Para qué sirve" maxLength={500} readOnly={soloLectura} value={p.descripcion || ''} error={fields.descripcion} onChange={(e) => setP({ ...p, descripcion: e.target.value })} />
        </div>
        {componente ? <EditorDeBloques raiz bloques={p.datos.bloques} excluir={SIN_COMPONENTE} soloLectura={soloLectura} problemas={problemas} onChange={(bloques) => onDatos((d) => ({ ...d, bloques }))} />
          : <Suspense fallback={<LoadingBlock rows={4} />}><Cuerpo datos={p.datos} onChange={onDatos} archivos={{}} onArchivo={() => {}} soloLectura={soloLectura} problemas={[]} contenido={{ id: null, tipo: p.tipo, formato, titulo: p.nombre, slug: 'plantilla', aula: null, plantilla: true }} /></Suspense>}
      </div>
      <ConfirmDialog open={salir} onClose={() => setSalir(false)} tone="danger" title="¿Salir sin guardar?" description="Los cambios de esta pantalla se pierden." confirmLabel="Salir" onConfirm={onCerrar} />
      <ConfirmDialog open={quitar} onClose={() => setQuitar(false)} tone="danger" title={`¿Eliminar «${p.nombre}»?`} description={componente ? 'Ya no se podrá elegir. Lo publicado con él no cambia.' : 'Los contenidos creados con ella siguen igual.'} confirmLabel="Eliminar" onConfirm={async () => { await del(`/plantillas/${p.id}`); toast.success('Eliminado.'); onGuardado(); }} />
    </CitasProvider>
  );
}

export default function Plantillas() {
  const { puede, tipos } = useStudio();
  const [params, setParams] = useSearchParams();
  const clase = params.get('clase') === 'componente' ? 'componente' : 'plantilla';
  const [tipo, setTipo] = useState('');
  const { data, error, loading, reload } = useStudioGet('/plantillas');
  const [nuevoTipo, setNuevoTipo] = useState('articulo');
  const id = params.get('id');
  const nueva = params.get('nueva');
  const creables = Object.entries(tipos).filter(([k, t]) => t.creable && t.formato === 'documento').map(([value, t]) => ({ value, label: t.nombre }));
  const nuevaDe = nueva === 'componente' ? 'componente' : creables.some((c) => c.value === nueva) ? 'plantilla' : null;
  const inicial = useMemo(() => {
    if (nuevaDe) return { clase: nuevaDe, tipo: nuevaDe === 'componente' ? 'documento' : nueva, nombre: '', descripcion: '', datos: structuredClone(vacios.documento) };
    return id ? data?.plantillas.find((p) => String(p.id) === id) : null;
  }, [nuevaDe, nueva, id, data]);
  const ir = (o) => setParams(o);
  if (error) return <ErrorState error={error} onRetry={reload} />;
  if (loading && !data) return <LoadingBlock rows={4} />;
  if (inicial) return <Editor key={id || nueva} inicial={inicial} onCerrar={() => ir({ clase: inicial.clase })} onGuardado={() => { reload(); ir({ clase: inicial.clase }); }} />;
  const lista = data.plantillas.filter((p) => p.clase === clase && (!tipo || clase === 'componente' || p.tipo === tipo));
  const Icono = clase === 'componente' ? Component : LayoutTemplate;
  return (
    <>
      <PageHeader title="Plantillas y componentes" description={clase === 'componente' ? 'Bloques que se escriben una vez y se usan en muchos contenidos: un aviso legal, un llamado a la acción.' : 'La estructura con la que empieza un contenido nuevo.'}
        actions={puede('plantillas.editar') && (clase === 'componente' ? <Button icon={Plus} onClick={() => ir({ clase, nueva: 'componente' })}>Componente nuevo</Button> : <div className="flex items-end gap-2"><Select label="Plantilla de" value={nuevoTipo} options={creables} onChange={(e) => setNuevoTipo(e.target.value)} /><Button icon={Plus} onClick={() => ir({ clase, nueva: nuevoTipo })}>Crear</Button></div>)} />
      <div className="mb-4 flex flex-wrap items-end gap-3">
        <Segmented label="Mostrar" value={clase} onChange={(c) => ir({ clase: c })} options={[{ value: 'plantilla', label: 'Plantillas' }, { value: 'componente', label: 'Componentes' }]} />
        {clase === 'plantilla' && <FilterSelect label="Tipo" value={tipo} onChange={setTipo} options={[...new Set(data.plantillas.filter((p) => p.clase === 'plantilla').map((p) => p.tipo))].map((value) => ({ value, label: tipos[value]?.nombre || value }))} />}
      </div>
      {!lista.length ? <EmptyState icon={Icono} title={clase === 'componente' ? 'Todavía no hay componentes' : 'Todavía no hay plantillas de este tipo'} description={puede('plantillas.editar') ? 'Crea la primera con el botón de arriba.' : 'Las crea quien edita el contenido.'} /> : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {lista.map((p) => (
            <li key={p.id}><button type="button" onClick={() => ir({ clase, id: String(p.id) })} className="flex h-full w-full items-start gap-3 rounded-2xl border border-[var(--aula-border)] bg-white p-4 text-left hover:border-[var(--studio-morado)]">
              <Icono className="mt-0.5 h-5 w-5 shrink-0 text-[var(--studio-morado)]" aria-hidden="true" />
              <span className="min-w-0"><span className="block font-semibold">{p.nombre}</span>{p.descripcion && <span className="mt-0.5 block text-sm text-[var(--aula-muted)]">{p.descripcion}</span>}<span className="mt-1.5 block text-xs text-[var(--aula-muted)]">{[clase === 'plantilla' && tipos[p.tipo]?.nombre, p.datos?.bloques && plural(p.datos.bloques.length, 'bloque'), fmtDate(p.actualizadaEn)].filter(Boolean).join(' · ')}</span></span>
            </button></li>
          ))}
        </ul>
      )}
    </>
  );
}
