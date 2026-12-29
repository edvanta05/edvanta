/** Una actividad del curso y su rúbrica. La entrega, la revisión y la nota siguen en el aula. */
import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Button, IconButton } from '../../aula/ui/Button';
import { Checkbox, errorsFrom, Select, TextArea, TextInput, Toggle } from '../../aula/ui/Form';
import { Card } from '../../aula/ui/Page';
import { DragHandle, SortableItem, SortableList } from '../../aula/ui/Sortable';
import { Alert, ErrorState, LoadingBlock } from '../../aula/ui/States';
import { useToast } from '../../aula/ui/Toast';
import { plural } from '../../aula/labels';
import { post, put, useStudioGet } from '../api';
import { EnAula } from '../componentes/formacion';
import { useStudio } from '../contexto';
import AccionesDeEvaluacion from './AccionesDeEvaluacion';
import { BarraDeEditor, conComa, Decimal, Rico, useFormulario } from './comunes';
import { enEspanol, Pesos, Ubicacion } from './EditorDeEvaluacion';

const NOMBRES = { title: 'titulo', moduleId: 'unidadId', instructionsHtml: 'consignaHtml', weight: 'peso', expectedProduct: 'producto', allowText: 'entrega' };
const NIVELES = ['No presenta', 'Insuficiente', 'Básico', 'Satisfactorio', 'Excelente'];
const niveles = () => [4, 3, 2, 1, 0].map((nivel) => ({ nivel, nombre: NIVELES[nivel], descripcion: '' }));
const criterio = (peso) => ({ id: `criterio-${Math.random().toString(36).slice(2, 10)}`, nombre: '', peso, niveles: niveles() });
const inicial = (a, curso) => (a ? {
  titulo: a.titulo, cursoId: String(a.cursoId), unidadId: a.unidadId ? String(a.unidadId) : '', consignaHtml: a.consignaHtml, casoHtml: a.casoHtml, producto: a.producto, guiaHtml: a.guiaHtml, texto: a.texto, enlace: a.enlace, archivo: a.archivo, obligatoria: a.obligatoria, peso: a.peso, rubrica: a.rubrica,
} : { titulo: '', cursoId: curso || '', unidadId: '', consignaHtml: '', casoHtml: '', producto: '', guiaHtml: '', texto: true, enlace: false, archivo: true, obligatoria: true, peso: 0, rubrica: { escala: '0-4', criterios: [criterio(50), criterio(50)] } });

function Rubrica({ valor, onChange, soloLectura }) {
  const { criterios, escala } = valor;
  const suma = Math.round(criterios.reduce((s, c) => s + (Number(c.peso) || 0), 0) * 100) / 100;
  const cambiar = (l) => l && onChange({ ...valor, criterios: l });
  const poner = (id, cambio) => cambiar(criterios.map((c) => (c.id === id ? { ...c, ...cambio } : c)));
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <Select label="Se califica" disabled={soloLectura} value={escala} options={[{ value: '0-4', label: 'Por niveles, de 0 a 4' }, { value: '0-100', label: 'Con una nota de 0 a 100' }]} onChange={(e) => onChange({ escala: e.target.value, criterios: criterios.map((c) => ({ ...c, niveles: e.target.value === '0-4' && !c.niveles.length ? niveles() : c.niveles })) })} />
        {criterios.length > 0 && <p className={`text-sm font-semibold ${Math.abs(suma - 100) > 0.05 ? 'text-[var(--aula-danger)]' : 'text-[var(--aula-muted)]'}`} aria-live="polite">Los pesos suman {conComa(suma)} %{Math.abs(suma - 100) > 0.05 && '. Deben sumar 100 %'}</p>}
      </div>
      {!criterios.length && <p className="text-sm text-[var(--aula-muted)]">Sin rúbrica, el docente pone la nota directa.</p>}
      <SortableList items={criterios} disabled={soloLectura} itemLabel={(c) => `el criterio ${c?.nombre || 'sin nombre'}`} onReorder={cambiar}>
        <ol className="flex flex-col gap-4">
          {criterios.map((c, i) => (
            <SortableItem key={c.id} id={c.id} className="rounded-2xl border border-[var(--aula-border)] bg-white p-3">
              <div className="flex items-start gap-2">
                {!soloLectura && <DragHandle label={`Mover el criterio ${i + 1}`} />}
                <div className="grid flex-1 gap-3 sm:grid-cols-[1fr_110px]">
                  <TextInput label={`Criterio ${i + 1}`} maxLength={160} readOnly={soloLectura} value={c.nombre} onChange={(e) => poner(c.id, { nombre: e.target.value })} />
                  <Decimal label="Peso (%)" readOnly={soloLectura} value={c.peso} onChange={(peso) => poner(c.id, { peso })} />
                </div>
                {!soloLectura && <IconButton size="sm" className="mt-7" icon={Trash2} label={`Quitar el criterio ${i + 1}`} onClick={() => cambiar(criterios.filter((x) => x.id !== c.id))} />}
              </div>
              {escala === '0-4' && c.niveles.length > 0 && (
                <div className="mt-3 grid gap-2">
                  {c.niveles.map((n) => (
                    <div key={n.nivel} className="grid gap-2 sm:grid-cols-[170px_1fr]">
                      <div className="flex items-center gap-2"><span className="w-4 text-sm font-bold tabular-nums text-[var(--aula-muted)]">{n.nivel}</span><div className="flex-1"><TextInput aria-label={`Nombre del nivel ${n.nivel}`} maxLength={120} readOnly={soloLectura} value={n.nombre} onChange={(e) => poner(c.id, { niveles: c.niveles.map((x) => (x.nivel === n.nivel ? { ...x, nombre: e.target.value } : x)) })} /></div></div>
                      <TextInput aria-label={`Qué se ve en el nivel ${n.nivel}`} placeholder="Qué se ve en este nivel" maxLength={1000} readOnly={soloLectura} value={n.descripcion} onChange={(e) => poner(c.id, { niveles: c.niveles.map((x) => (x.nivel === n.nivel ? { ...x, descripcion: e.target.value } : x)) })} />
                    </div>
                  ))}
                </div>
              )}
            </SortableItem>
          ))}
        </ol>
      </SortableList>
      {!soloLectura && criterios.length < 20 && <Button size="sm" variant="secondary" icon={Plus} className="self-start" onClick={() => cambiar([...criterios, criterio(Math.max(0, Math.round((100 - suma) * 100) / 100))])}>Agregar criterio</Button>}
    </div>
  );
}

function Formulario({ actividad: a, cursoInicial, onVolver, onGuardada, abrir, admin }) {
  const { puede } = useStudio();
  const toast = useToast();
  const { f, setF, poner, sucio, asentar } = useFormulario(inicial(a, cursoInicial));
  const [error, setError] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const soloLectura = !puede('preguntas.editar') || (a?.estado === 'publicado' && !puede('contenido.publicar')) || a?.estado === 'archivado';
  const { fields, general } = errorsFrom(enEspanol(error, NOMBRES), ['titulo', 'cursoId', 'unidadId', 'peso', 'producto', 'entrega']);
  const guardar = async () => {
    const falta = !f.titulo.trim() ? { field: 'titulo', message: 'Escribe el título.' } : !f.cursoId ? { field: 'cursoId', message: 'Elige el curso.' } : !f.unidadId ? { field: 'unidadId', message: 'Elige la unidad.' }
      : f.rubrica.criterios.some((c) => !c.nombre.trim()) ? new Error('Escribe el nombre de cada criterio de la rúbrica, o quita los que no uses.') : null;
    if (falta) { setError(falta); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    setOcupado(true); setError(null);
    const body = { ...f, cursoId: Number(f.cursoId), unidadId: Number(f.unidadId) };
    try { const r = a ? await put(`/preguntas/actividades/${a.id}`, body) : await post('/preguntas/actividades', body); asentar(inicial(r)); toast.success('Actividad guardada.'); onGuardada(r); } catch (err) { setError(err); window.scrollTo({ top: 0, behavior: 'smooth' }); } finally { setOcupado(false); }
  };
  const marca = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.checked }));
  return (
    <>
      <BarraDeEditor titulo={f.titulo || 'Nueva actividad'} volver="Actividades" onVolver={onVolver} sucio={sucio} guardar={guardar} ocupado={ocupado} soloLectura={soloLectura} detalle={a ? <EnAula estado={a.estado} /> : 'Se crea en borrador'}>
        {a && <AccionesDeEvaluacion clase="actividad" item={a} sucio={sucio} onListo={onGuardada} abrir={abrir} publicable />}
      </BarraDeEditor>
      <div className="mb-4 flex flex-col gap-3">
        {general && <Alert tone="danger">{general}</Alert>}
        {a?.estado === 'publicado' && (soloLectura ? <Alert tone="info">Está publicada: la cambia quien puede publicar.{puede('preguntas.editar') && ' Puedes duplicarla y trabajar en la copia.'}</Alert> : <Alert tone="warning">Está publicada: lo que guardes se ve enseguida{a.entregas > 0 ? `. Hay ${plural(a.entregas, 'entrega')}; las notas ya puestas no cambian` : ''}.</Alert>)}
      </div>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex min-w-0 flex-col gap-5">
          <Card>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2"><TextInput label="Título" required maxLength={160} readOnly={soloLectura} value={f.titulo} onChange={poner('titulo')} error={fields.titulo} /></div>
              <Ubicacion f={f} setF={setF} nueva={!a} curso={a?.curso} unidades={a?.unidades} soloLectura={soloLectura} errores={fields} />
              <div className="sm:col-span-2"><Rico label="Consigna" required soloLectura={soloLectura} value={f.consignaHtml} onChange={poner('consignaHtml')} /></div>
              <div className="sm:col-span-2"><Rico label="Caso (opcional)" minHeight={90} soloLectura={soloLectura} value={f.casoHtml} onChange={poner('casoHtml')} /></div>
              <div className="sm:col-span-2"><TextArea label="Qué se entrega" rows={2} maxLength={1000} readOnly={soloLectura} value={f.producto} onChange={poner('producto')} error={fields.producto} /></div>
            </div>
          </Card>
          <Card title="Rúbrica"><Rubrica valor={f.rubrica} onChange={poner('rubrica')} soloLectura={soloLectura} /></Card>
          <Card title="Guía para quien califica" description="El estudiante no la ve."><Rico label="Guía" minHeight={90} soloLectura={soloLectura} value={f.guiaHtml} onChange={poner('guiaHtml')} /></Card>
        </div>
        <aside className="flex flex-col gap-5">
          <Card title="Entrega y nota">
            <div className="flex flex-col gap-4">
              <fieldset className="flex flex-col gap-2"><legend className="mb-1 text-sm font-semibold">Se puede entregar</legend>
                <Checkbox label="Texto" disabled={soloLectura} checked={f.texto} onChange={marca('texto')} /><Checkbox label="Archivo" disabled={soloLectura} checked={f.archivo} onChange={marca('archivo')} /><Checkbox label="Enlace" disabled={soloLectura} checked={f.enlace} onChange={marca('enlace')} />
                {fields.entrega && <p role="alert" className="text-xs font-medium text-[var(--aula-danger)]">{fields.entrega}</p>}
              </fieldset>
              <Toggle label="Obligatoria" description="Cuenta para el certificado." disabled={soloLectura} checked={f.obligatoria} onChange={poner('obligatoria')} />
              <Decimal label="Peso en la nota (%)" readOnly={soloLectura} value={f.peso} onChange={poner('peso')} error={fields.peso} />
              {a && <Pesos pesos={a.pesos} componente="actividades" cursoId={a.cursoId} admin={admin} />}
            </div>
          </Card>
        </aside>
      </div>
    </>
  );
}

export default function EditorDeActividad({ id, cursoInicial, onVolver, abrir, admin }) {
  const nueva = id === 'nueva';
  const { data, error, loading, reload, setData } = useStudioGet(nueva ? null : `/preguntas/actividades/${id}`);
  const [vez, setVez] = useState(0);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [id]);
  if (error) return <ErrorState error={error} onRetry={reload} />;
  if (!nueva && (loading || !data)) return <LoadingBlock rows={5} label="Abriendo la actividad" />;
  return <Formulario key={`${id}-${vez}`} actividad={nueva ? null : data} cursoInicial={cursoInicial} onVolver={onVolver} abrir={abrir} admin={admin} onGuardada={(r) => { if (nueva) abrir({ actividad: r.id }, { reemplazar: true }); else if (r) { setData(r); setVez((n) => n + 1); } else reload(); }} />;
}
