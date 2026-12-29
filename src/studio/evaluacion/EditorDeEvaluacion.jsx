/** Armar una evaluación con preguntas del banco. Las reglas de nota y de publicación son las del aula. */
import { useEffect, useState } from 'react';
import { Plus, Search, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button, IconButton } from '../../aula/ui/Button';
import { Modal } from '../../aula/ui/Dialog';
import { Checkbox, errorsFrom, Select, TextInput, Toggle } from '../../aula/ui/Form';
import { Card } from '../../aula/ui/Page';
import { DragHandle, moveBy, SortableItem, SortableList } from '../../aula/ui/Sortable';
import { Alert, ErrorState, LoadingBlock } from '../../aula/ui/States';
import { FilterSelect, Pagination, SearchInput } from '../../aula/ui/Table';
import { useToast } from '../../aula/ui/Toast';
import { plural } from '../../aula/labels';
import { post, put, useStudioGet } from '../api';
import { EnAula, useCursos } from '../componentes/formacion';
import { useStudio } from '../contexto';
import AccionesDeEvaluacion from './AccionesDeEvaluacion';
import { BarraDeEditor, BLOOM, conComa, Decimal, DIFICULTAD, entero, nombreDe, Rico, useFormulario } from './comunes';
import { TIPOS } from './EditorDePregunta';

const NOMBRES = { title: 'titulo', moduleId: 'unidadId', passingScore: 'notaMinima', maxAttempts: 'intentos', weight: 'peso', instructionsHtml: 'instruccionesHtml', questions: 'preguntas' };
/** Los errores que vienen del motor del aula traen sus nombres de campo. */
export const enEspanol = (error, nombres = NOMBRES) => (error?.field && nombres[error.field] ? { message: error.message, field: nombres[error.field] } : error);
const redondo = (n) => Math.round(n * 100) / 100;

export function Pesos({ pesos, componente, cursoId, admin }) {
  const c = pesos[componente];
  if (!pesos.configurada) return <p className="text-sm text-[var(--aula-muted)]">El curso no tiene definida su política de nota.{admin && <> <Link className="font-semibold text-[var(--studio-morado)] hover:underline" to={`/aula/admin/cursos/${cursoId}/calificaciones`}>Definirla en el aula</Link></>}</p>;
  const mal = Math.abs(c.suma - c.declarado) > 0.05;
  return <p className={`text-sm ${mal ? 'text-[var(--aula-warning)]' : 'text-[var(--aula-muted)]'}`}>Publicadas, suman {conComa(c.suma)} % de los {conComa(c.declarado)} % que {componente === 'quizzes' ? 'los quizzes' : 'las actividades'} valen en este curso.{mal && ' Para publicar el curso deben coincidir.'}</p>;
}

function ElegirPreguntas({ cursoId, ya, onCerrar, onAgregar }) {
  const [f, setF] = useState({ q: '', tipo: '', dificultad: '', bloom: '', uso: '', page: 1 });
  const [elegidas, setElegidas] = useState(new Map());
  const { data, error, loading, reload } = useStudioGet(`/preguntas?${new URLSearchParams({ ...f, curso: cursoId, pageSize: 20 })}`);
  const poner = (k) => (v) => setF((x) => ({ ...x, [k]: v, page: 1 }));
  const alternar = (p) => setElegidas((m) => { const n = new Map(m); if (n.has(p.id)) n.delete(p.id); else n.set(p.id, p); return n; });
  return (
    <Modal open size="xl" onClose={onCerrar} title="Agregar preguntas del banco" description="Solo las de este curso. Para usar una de otro, duplícala primero en su banco."
      footer={<><Button variant="ghost" onClick={onCerrar}>Cancelar</Button><Button disabled={!elegidas.size} onClick={() => onAgregar([...elegidas.values()])}>{elegidas.size ? `Agregar ${plural(elegidas.size, 'pregunta')}` : 'Agregar'}</Button></>}>
      <div className="mb-3 flex flex-wrap items-end gap-3">
        <SearchInput className="w-full sm:w-64" value={f.q} onChange={poner('q')} placeholder="Buscar" label="Buscar una pregunta" />
        <FilterSelect label="Tipo" value={f.tipo} onChange={poner('tipo')} options={TIPOS} allLabel="Todos" />
        <FilterSelect label="Dificultad" value={f.dificultad} onChange={poner('dificultad')} options={DIFICULTAD} allLabel="Todas" />
        <FilterSelect label="Bloom" value={f.bloom} onChange={poner('bloom')} options={BLOOM} allLabel="Todos" />
        <FilterSelect label="Uso" value={f.uso} onChange={poner('uso')} options={[{ value: 'sin', label: 'Sin usar' }]} allLabel="Todas" />
      </div>
      {error && <ErrorState error={error} onRetry={reload} />}
      {!data && loading && <LoadingBlock rows={4} />}
      {data && (
        <>
          {!data.items.length && <p className="py-8 text-center text-sm text-[var(--aula-muted)]">No hay preguntas con esos filtros en el banco de este curso.</p>}
          <ul className={`divide-y divide-[var(--aula-border)] ${loading ? 'opacity-60' : ''}`}>
            {data.items.map((p) => (
              <li key={p.id} className="py-2.5"><Checkbox label={p.enunciado || 'Sin enunciado'} disabled={ya.has(p.id)} checked={ya.has(p.id) || elegidas.has(p.id)} onChange={() => alternar(p)} description={[ya.has(p.id) && 'Ya está en la evaluación', nombreDe(TIPOS, p.tipo), nombreDe(DIFICULTAD, p.dificultad), nombreDe(BLOOM, p.bloom)].filter(Boolean).join(', ')} /></li>
            ))}
          </ul>
          <Pagination page={data.page} pages={data.pages} total={data.total} pageSize={data.pageSize} onPage={(page) => setF((x) => ({ ...x, page }))} />
        </>
      )}
    </Modal>
  );
}

const inicial = (e, curso) => (e ? {
  titulo: e.titulo, cursoId: String(e.cursoId), unidadId: e.unidadId ? String(e.unidadId) : '', instruccionesHtml: e.instruccionesHtml, obligatoria: e.obligatoria, notaMinima: e.notaMinima ?? '', intentos: String(e.intentos), mostrarRespuestas: e.mostrarRespuestas, peso: e.peso, preguntas: e.preguntas,
} : { titulo: '', cursoId: curso || '', unidadId: '', instruccionesHtml: '', obligatoria: true, notaMinima: 70, intentos: '2', mostrarRespuestas: true, peso: 0, preguntas: [] });

/** El curso y la unidad de una evaluación nueva, o donde ya vive. */
export function Ubicacion({ f, setF, unidades, nueva, curso, soloLectura, errores }) {
  const cursos = useCursos();
  const { data } = useStudioGet(nueva && f.cursoId ? `/cursos/${f.cursoId}` : null);
  const opciones = nueva ? data?.unidades || [] : unidades;
  return (
    <>
      {nueva ? <Select label="Curso" required placeholder="Elige el curso" value={f.cursoId} options={cursos.filter((c) => c.estado !== 'archivado').map((c) => ({ value: String(c.id), label: c.titulo }))} onChange={(e) => setF((x) => ({ ...x, cursoId: e.target.value, unidadId: '' }))} error={errores.cursoId} /> : <TextInput label="Curso" readOnly value={curso} />}
      <Select label="Unidad" required disabled={soloLectura || !f.cursoId} placeholder={f.cursoId ? 'Elige la unidad' : 'Elige primero el curso'} value={f.unidadId} options={opciones.map((u) => ({ value: String(u.id), label: u.titulo }))} onChange={(e) => setF((x) => ({ ...x, unidadId: e.target.value }))} error={errores.unidadId} />
    </>
  );
}

function Formulario({ evaluacion: e, cursoInicial, onVolver, onGuardada, abrir, admin }) {
  const { puede } = useStudio();
  const toast = useToast();
  const { f, setF, poner, sucio, asentar } = useFormulario(inicial(e, cursoInicial));
  const [error, setError] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const [elegir, setElegir] = useState(false);
  const soloLectura = !puede('preguntas.editar') || (e?.estado === 'publicado' && !puede('contenido.publicar')) || e?.estado === 'archivado';
  const { fields, general } = errorsFrom(enEspanol(error), ['titulo', 'cursoId', 'unidadId', 'notaMinima', 'intentos', 'peso']);
  const total = redondo(f.preguntas.reduce((s, p) => s + (Number(p.puntos) || 0), 0));
  const ponerPreguntas = (l) => l && setF((x) => ({ ...x, preguntas: l }));
  const guardar = async () => {
    const falta = !f.titulo.trim() ? { field: 'titulo', message: 'Escribe el título.' } : !f.cursoId ? { field: 'cursoId', message: 'Elige el curso.' } : !f.unidadId ? { field: 'unidadId', message: 'Elige la unidad.' } : null;
    if (falta) { setError(falta); return; }
    setOcupado(true); setError(null);
    const body = { ...f, cursoId: Number(f.cursoId), unidadId: f.unidadId ? Number(f.unidadId) : null, notaMinima: f.notaMinima === '' ? null : Number(f.notaMinima), intentos: Number(f.intentos) || 1, preguntas: e ? f.preguntas.map((p) => ({ id: p.id, puntos: p.puntos })) : undefined };
    try { const r = e ? await put(`/preguntas/evaluaciones/${e.id}`, body) : await post('/preguntas/evaluaciones', body); asentar(inicial(r)); toast.success('Evaluación guardada.'); onGuardada(r); } catch (err) { setError(err); window.scrollTo({ top: 0, behavior: 'smooth' }); } finally { setOcupado(false); }
  };
  return (
    <>
      <BarraDeEditor titulo={f.titulo || 'Nueva evaluación'} volver="Evaluaciones" onVolver={onVolver} sucio={sucio} guardar={guardar} ocupado={ocupado} soloLectura={soloLectura} detalle={e ? <EnAula estado={e.estado} /> : 'Después de crearla podrás agregar preguntas'}>
        {e && <AccionesDeEvaluacion clase="quiz" item={e} sucio={sucio} onListo={onGuardada} abrir={abrir} publicable={f.preguntas.length > 0 && !f.preguntas.some((p) => p.problemas?.length)} />}
      </BarraDeEditor>
      <div className="mb-4 flex flex-col gap-3">
        {general && <Alert tone="danger">{general}</Alert>}
        {e?.estado === 'publicado' && (soloLectura ? <Alert tone="info">Está publicada: la cambia quien puede publicar.{puede('preguntas.editar') && ' Puedes duplicarla y trabajar en la copia.'}</Alert> : <Alert tone="warning">Está publicada. Lo que guardes lo recibe quien empiece un intento nuevo{e.intentosEnviados > 0 ? `; ${plural(e.intentosEnviados, 'intento enviado conserva', 'intentos enviados conservan')} sus preguntas y su nota` : ''}.</Alert>)}
      </div>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex min-w-0 flex-col gap-5">
          <Card>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2"><TextInput label="Título" required maxLength={160} readOnly={soloLectura} value={f.titulo} onChange={poner('titulo')} error={fields.titulo} /></div>
              <Ubicacion f={f} setF={setF} nueva={!e} curso={e?.curso} unidades={e?.unidades} soloLectura={soloLectura} errores={fields} />
              <div className="sm:col-span-2"><Rico label="Instrucciones" headings={false} minHeight={80} soloLectura={soloLectura} value={f.instruccionesHtml} onChange={poner('instruccionesHtml')} /></div>
            </div>
          </Card>
          {e && (
            <Card title={`Preguntas (${f.preguntas.length})`} description={`Suman ${conComa(total)} puntos.`} actions={!soloLectura && <><Button size="sm" variant="secondary" icon={Search} onClick={() => setElegir(true)}>Del banco</Button><Button size="sm" variant="secondary" icon={Plus} disabled={sucio} title={sucio ? 'Guarda primero los cambios' : undefined} onClick={() => abrir({ quiz: e.id, pregunta: 'nueva', curso: e.cursoId })}>Nueva</Button></>}>
              {!f.preguntas.length && <p className="text-sm text-[var(--aula-muted)]">Agrega preguntas del banco del curso o crea una.</p>}
              <SortableList items={f.preguntas} disabled={soloLectura} itemLabel={(p) => `la pregunta ${p?.enunciado?.slice(0, 40)}`} onReorder={ponerPreguntas}>
                <ol className="divide-y divide-[var(--aula-border)]">
                  {f.preguntas.map((p, i) => (
                    <SortableItem key={p.id} id={p.id} className="flex items-start gap-2 bg-white py-3">
                      {!soloLectura && <DragHandle label={`Mover la pregunta ${i + 1}`} />}
                      <span className="mt-1 w-6 shrink-0 text-right text-sm font-bold tabular-nums text-[var(--aula-muted)]">{i + 1}</span>
                      <div className="min-w-0 flex-1">
                        <button type="button" disabled={sucio} title={sucio ? 'Guarda primero los cambios' : undefined} onClick={() => abrir({ quiz: e.id, pregunta: p.id })} className="line-clamp-3 text-left text-sm font-semibold hover:text-[var(--studio-morado)] hover:underline disabled:no-underline">{p.enunciado || 'Sin enunciado'}</button>
                        <p className="text-xs text-[var(--aula-muted)]">{nombreDe(TIPOS, p.tipo)}</p>
                        {p.problemas?.length > 0 && <p className="text-xs font-semibold text-[var(--aula-danger)]">No se puede publicar: {p.problemas.join(', ')}.</p>}
                      </div>
                      <div className="w-20 shrink-0"><Decimal aria-label={`Puntos de la pregunta ${i + 1}`} readOnly={soloLectura} value={p.puntos} onChange={(puntos) => ponerPreguntas(f.preguntas.map((x) => (x.id === p.id ? { ...x, puntos } : x)))} /></div>
                      {!soloLectura && <IconButton size="sm" className="mt-1" icon={Trash2} label={`Quitar la pregunta ${i + 1}`} onClick={() => ponerPreguntas(f.preguntas.filter((x) => x.id !== p.id))} />}
                    </SortableItem>
                  ))}
                </ol>
              </SortableList>
              {!soloLectura && f.preguntas.length > 1 && <Button size="sm" variant="ghost" className="mt-2" onClick={() => { const n = f.preguntas.length; const cada = Math.floor(10000 / n) / 100; ponerPreguntas(f.preguntas.map((p, i) => ({ ...p, puntos: i === n - 1 ? redondo(100 - cada * (n - 1)) : cada }))); }}>Repartir 100 puntos</Button>}
            </Card>
          )}
        </div>
        <aside className="flex flex-col gap-5">
          <Card title="Reglas">
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3">
                <TextInput label="Nota mínima" inputMode="numeric" hint="De 0 a 100" readOnly={soloLectura} value={f.notaMinima} onChange={(x) => poner('notaMinima')(entero(x.target.value, 100))} error={fields.notaMinima} />
                <TextInput label="Intentos" inputMode="numeric" readOnly={soloLectura} value={f.intentos} onChange={(x) => poner('intentos')(entero(x.target.value, 50))} error={fields.intentos} />
              </div>
              <Toggle label="Mostrar las respuestas" description="Al enviar, ve la solución y la explicación." disabled={soloLectura} checked={f.mostrarRespuestas} onChange={poner('mostrarRespuestas')} />
              <Toggle label="Obligatoria" description="Cuenta para el certificado." disabled={soloLectura} checked={f.obligatoria} onChange={poner('obligatoria')} />
              <Decimal label="Peso en la nota (%)" readOnly={soloLectura} value={f.peso} onChange={poner('peso')} error={fields.peso} />
              {e && <Pesos pesos={e.pesos} componente="quizzes" cursoId={e.cursoId} admin={admin} />}
            </div>
          </Card>
        </aside>
      </div>
      {elegir && <ElegirPreguntas cursoId={e.cursoId} ya={new Set(f.preguntas.map((p) => p.id))} onCerrar={() => setElegir(false)} onAgregar={(l) => { ponerPreguntas([...f.preguntas, ...l.map((p) => ({ id: p.id, tipo: p.tipo, enunciado: p.enunciado, puntos: p.puntos, problemas: [] }))]); setElegir(false); }} />}
    </>
  );
}

export default function EditorDeEvaluacion({ id, cursoInicial, onVolver, abrir, admin }) {
  const nueva = id === 'nueva';
  const { data, error, loading, reload, setData } = useStudioGet(nueva ? null : `/preguntas/evaluaciones/${id}`);
  const [vez, setVez] = useState(0);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [id]);
  if (error) return <ErrorState error={error} onRetry={reload} />;
  if (!nueva && (loading || !data)) return <LoadingBlock rows={5} label="Abriendo la evaluación" />;
  return <Formulario key={`${id}-${vez}`} evaluacion={nueva ? null : data} cursoInicial={cursoInicial} onVolver={onVolver} abrir={abrir} admin={admin} onGuardada={(r) => { if (nueva) abrir({ quiz: r.id }, { reemplazar: true }); else if (r) { setData(r); setVez((n) => n + 1); } else reload(); }} />;
}
