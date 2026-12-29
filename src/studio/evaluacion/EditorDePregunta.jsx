/** Crear o editar una pregunta del banco, en cualquiera de los tipos que califica el aula. */
import { useMemo, useState } from 'react';
import { Eye, Plus, Trash2 } from 'lucide-react';
import { problemasDePregunta, TIPOS_DE_PREGUNTA } from '../../../api/lib/aula/tipos-de-pregunta.js';
import { Button, IconButton } from '../../aula/ui/Button';
import { errorsFrom, Select, TextArea, TextInput } from '../../aula/ui/Form';
import { Card } from '../../aula/ui/Page';
import { DragHandle, SortableItem, SortableList } from '../../aula/ui/Sortable';
import { Alert, ErrorState, LoadingBlock } from '../../aula/ui/States';
import { useToast } from '../../aula/ui/Toast';
import { plural } from '../../aula/labels';
import { post, put, useStudioGet } from '../api';
import { useCursos } from '../componentes/formacion';
import { useStudio } from '../contexto';
import CasoRamificado, { casoVacio } from './CasoRamificado';
import { CamposDeClasificacion } from './Clasificacion';
import { BarraDeEditor, conComa, Decimal, entero, Rico, useFormulario } from './comunes';
import { paraMotor, VentanaProbar } from './ProbarPregunta';

let contador = 0;
const opcion = (x = {}) => { contador += 1; return { k: `o${contador}`, id: null, texto: '', correcta: false, retro: '', pareja: '', ...x }; };
const SIN_CLASIFICAR = { dificultad: '', bloom: '', tema: '', competencia: '', referencias: [] };
export const TIPOS = Object.entries(TIPOS_DE_PREGUNTA).map(([value, label]) => ({ value, label }));
const AYUDA = {
  unica: 'Marca la única respuesta correcta.', multiple: 'Marca todas las correctas. Cada acierto suma y cada elección de más resta, sin bajar de cero.', verdadero_falso: 'Marca cuál es la correcta.',
  relacionar: 'Escribe cada elemento con su pareja. Las parejas se muestran mezcladas y cada acierto suma.', ordenar: 'Escríbelos en el orden correcto. El estudiante los recibe mezclados.',
  numerica: 'Acepta punto o coma.', abierta: 'La lee y la califica un docente en el aula. El intento queda «Por calificar» hasta entonces.', caso_ramificado: 'Cada decisión lleva a otro momento del caso.',
};
const inicial = (p, cursoId) => (p ? {
  tipo: p.tipo, cursoId: String(p.cursoId), enunciadoHtml: p.enunciadoHtml, puntos: p.puntos, explicacion: p.explicacion, opciones: p.opciones.map(opcion), config: p.config, clasificacion: p.clasificacion,
} : { tipo: 'unica', cursoId: cursoId || '', enunciadoHtml: '', puntos: 1, explicacion: '', opciones: [opcion({ correcta: true }), opcion(), opcion(), opcion()], config: {}, clasificacion: SIN_CLASIFICAR });

/** Al cambiar de tipo se conserva lo que sirve del anterior. */
function conTipo(f, tipo) {
  const lleva = ['unica', 'multiple', 'relacionar', 'ordenar'].includes(tipo);
  let opciones = f.opciones;
  if (tipo === 'verdadero_falso') opciones = [opcion({ texto: 'Verdadero', correcta: true }), opcion({ texto: 'Falso' })];
  else if (lleva && (f.tipo === 'verdadero_falso' || opciones.length < 2)) opciones = [opcion({ correcta: true }), opcion(), opcion()];
  if (tipo === 'unica') { const i = Math.max(0, opciones.findIndex((o) => o.correcta)); opciones = opciones.map((o, j) => ({ ...o, correcta: i === j })); }
  const config = { numerica: { valor: '', tolerancia: '', unidad: '' }, abierta: { guia: '', minimo: 0 }, caso_ramificado: { caso: casoVacio() } }[tipo] || {};
  return { ...f, tipo, opciones, config: { ...config, ...(f.tipo === tipo ? f.config : {}) } };
}

function Opciones({ f, setF, soloLectura }) {
  const { tipo, opciones } = f;
  const cambiar = (l) => setF((x) => ({ ...x, opciones: l }));
  const poner = (k, cambio) => cambiar(opciones.map((o) => (o.k === k ? { ...o, ...cambio } : o)));
  const marcar = (k, si) => cambiar(opciones.map((o) => (tipo === 'multiple' ? (o.k === k ? { ...o, correcta: si } : o) : { ...o, correcta: o.k === k })));
  const fijas = tipo === 'verdadero_falso';
  const conClave = ['unica', 'multiple', 'verdadero_falso'].includes(tipo);
  const items = opciones.map((o) => ({ ...o, id: o.k }));
  return (
    <div className="flex flex-col gap-3">
      <SortableList items={items} disabled={soloLectura || fijas} itemLabel={(o) => `la opción ${o?.texto || 'sin texto'}`} onReorder={(l) => cambiar(l.map((x) => opciones.find((o) => o.k === x.id)))}>
        <ol className="flex flex-col gap-3">
          {opciones.map((o, i) => (
            <SortableItem key={o.k} id={o.k} className="flex items-start gap-2 rounded-2xl border border-[var(--aula-border)] bg-white p-3">
              {!soloLectura && !fijas && <DragHandle label={`Mover la opción ${i + 1}`} />}
              {conClave && <input type={tipo === 'multiple' ? 'checkbox' : 'radio'} name="correcta" className="mt-3 h-5 w-5 shrink-0 accent-[var(--studio-verde)]" disabled={soloLectura} checked={o.correcta} onChange={(e) => marcar(o.k, e.target.checked)} aria-label={`La opción ${i + 1} es correcta`} />}
              {!conClave && <span aria-hidden="true" className="mt-2.5 w-5 shrink-0 text-center text-sm font-bold text-[var(--aula-muted)]">{i + 1}</span>}
              <div className="grid min-w-0 flex-1 gap-2">
                <div className={tipo === 'relacionar' ? 'grid gap-2 sm:grid-cols-2' : ''}>
                  <TextInput aria-label={tipo === 'relacionar' ? `Elemento ${i + 1}` : `Opción ${i + 1}`} placeholder={tipo === 'relacionar' ? 'Elemento' : tipo === 'ordenar' ? `Paso ${i + 1}` : `Opción ${i + 1}`} maxLength={1000} readOnly={soloLectura} value={o.texto} onChange={(e) => poner(o.k, { texto: e.target.value })} />
                  {tipo === 'relacionar' && <TextInput aria-label={`Pareja del elemento ${i + 1}`} placeholder="Su pareja" maxLength={1000} readOnly={soloLectura} value={o.pareja} onChange={(e) => poner(o.k, { pareja: e.target.value })} />}
                </div>
                {tipo !== 'ordenar' && <TextInput aria-label={`Retroalimentación de la opción ${i + 1}`} placeholder={conClave ? 'Por qué es o no correcta (opcional)' : 'Por qué van juntos (opcional)'} maxLength={2000} readOnly={soloLectura} value={o.retro} onChange={(e) => poner(o.k, { retro: e.target.value })} />}
              </div>
              {!soloLectura && !fijas && <IconButton size="sm" className="mt-1.5" icon={Trash2} label={`Quitar la opción ${i + 1}`} disabled={opciones.length <= 2} onClick={() => cambiar(opciones.filter((x) => x.k !== o.k))} />}
            </SortableItem>
          ))}
        </ol>
      </SortableList>
      {!soloLectura && !fijas && opciones.length < 12 && <Button size="sm" variant="secondary" icon={Plus} className="self-start" onClick={() => cambiar([...opciones, opcion()])}>{tipo === 'relacionar' ? 'Agregar pareja' : tipo === 'ordenar' ? 'Agregar paso' : 'Agregar opción'}</Button>}
    </div>
  );
}

function Formulario({ pregunta, cursoInicial, onVolver, onGuardada, volver }) {
  const { puede } = useStudio();
  const toast = useToast();
  const cursos = useCursos();
  const { f, setF, poner, sucio, asentar } = useFormulario(useMemo(() => inicial(pregunta, cursoInicial), [])); // eslint-disable-line react-hooks/exhaustive-deps
  const [error, setError] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const [probar, setProbar] = useState(false);
  const publicadas = (pregunta?.usos || []).filter((u) => u.estado === 'publicado');
  const soloLectura = !puede('preguntas.editar') || (publicadas.length > 0 && !puede('contenido.publicar'));
  const { fields, general } = errorsFrom(error, ['cursoId', 'puntos', 'clasificacion.dificultad', 'clasificacion.bloom']);
  const problemas = problemasDePregunta(paraMotor(f));
  const cfg = (k) => (e) => setF((x) => ({ ...x, config: { ...x.config, [k]: e?.target ? e.target.value : e } }));
  const guardar = async () => {
    if (!f.cursoId) { setError({ field: 'cursoId', message: 'Elige el curso de la pregunta.' }); return; }
    setOcupado(true); setError(null);
    const body = { ...f, cursoId: Number(f.cursoId), opciones: f.opciones.map(({ k, ...o }) => o), actualizadaEn: pregunta?.actualizadaEn };
    try {
      const r = pregunta ? await put(`/preguntas/${pregunta.id}`, body) : await post('/preguntas', body);
      asentar(inicial(r)); toast.success('Pregunta guardada.'); onGuardada(r);
    } catch (e) { setError(e); window.scrollTo({ top: 0, behavior: 'smooth' }); } finally { setOcupado(false); }
  };
  const conOpciones = ['unica', 'multiple', 'verdadero_falso', 'relacionar', 'ordenar'].includes(f.tipo);
  return (
    <>
      <BarraDeEditor titulo={pregunta ? 'Editar pregunta' : 'Nueva pregunta'} volver={volver} onVolver={onVolver} sucio={sucio} guardar={guardar} ocupado={ocupado} soloLectura={soloLectura} detalle={pregunta ? pregunta.curso : 'Se guarda en el banco del curso que elijas'}>
        <Button variant="secondary" icon={Eye} onClick={() => setProbar(true)} disabled={problemas.length > 0}>Vista previa</Button>
      </BarraDeEditor>
      <div className="flex flex-col gap-4">
        {general && <Alert tone="danger">{general}</Alert>}
        {soloLectura && <Alert tone="info">{!puede('preguntas.editar') ? 'Puedes ver el banco, pero no editarlo.' : 'Está en una evaluación publicada: la edita quien puede publicar. Puedes duplicarla o clasificarla desde el banco.'}</Alert>}
        {!soloLectura && publicadas.length > 0 && <Alert tone="warning" title={`Está en ${plural(publicadas.length, 'evaluación publicada', 'evaluaciones publicadas')}`}>Lo que guardes lo verá quien empiece un intento nuevo. {pregunta.intentos > 0 ? `Los intentos en curso y los ya enviados (${pregunta.intentos}) conservan la pregunta como estaba, con su nota.` : 'Los intentos en curso conservan la pregunta como estaba.'}</Alert>}
      </div>
      <div className="mt-4 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex min-w-0 flex-col gap-5">
          <Card>
            <div className="grid gap-4 sm:grid-cols-[1fr_1fr_110px]">
              <Select label="Tipo" disabled={soloLectura} options={TIPOS} value={f.tipo} onChange={(e) => setF((x) => conTipo(x, e.target.value))} />
              {pregunta ? <TextInput label="Curso" readOnly value={pregunta.curso} /> : <Select label="Curso" required placeholder="Elige el curso" options={cursos.filter((c) => c.estado !== 'archivado').map((c) => ({ value: String(c.id), label: c.titulo }))} value={f.cursoId} onChange={poner('cursoId')} error={fields.cursoId} />}
              <Decimal label="Puntos" readOnly={soloLectura} value={f.puntos} onChange={poner('puntos')} error={fields.puntos} />
            </div>
            <div className="mt-4"><Rico label="Enunciado" required headings={false} minHeight={110} soloLectura={soloLectura} value={f.enunciadoHtml} onChange={poner('enunciadoHtml')} /></div>
          </Card>
          <Card title={f.tipo === 'caso_ramificado' ? 'El caso' : 'La respuesta'} description={AYUDA[f.tipo]}>
            {conOpciones && <Opciones f={f} setF={setF} soloLectura={soloLectura} />}
            {f.tipo === 'numerica' && (
              <div className="grid gap-4 sm:grid-cols-3">
                <TextInput label="Valor correcto" required inputMode="decimal" readOnly={soloLectura} value={conComa(f.config.valor)} onChange={cfg('valor')} />
                <TextInput label="Tolerancia" inputMode="decimal" hint="Cuánto puede alejarse, en la misma unidad." readOnly={soloLectura} value={conComa(f.config.tolerancia)} onChange={cfg('tolerancia')} />
                <TextInput label="Unidad" maxLength={40} placeholder="mg/kg" readOnly={soloLectura} value={f.config.unidad} onChange={cfg('unidad')} />
              </div>
            )}
            {f.tipo === 'abierta' && (
              <div className="grid gap-4">
                <TextArea label="Qué se espera" required rows={5} maxLength={5000} hint="Es la guía de quien califica. El estudiante no la ve." readOnly={soloLectura} value={f.config.guia} onChange={cfg('guia')} />
                <div className="sm:w-60"><TextInput label="Extensión mínima (caracteres)" inputMode="numeric" readOnly={soloLectura} value={f.config.minimo || ''} onChange={(e) => cfg('minimo')(Number(entero(e.target.value, 10000)) || 0)} /></div>
              </div>
            )}
            {f.tipo === 'caso_ramificado' && <CasoRamificado caso={f.config.caso} onChange={cfg('caso')} soloLectura={soloLectura} />}
          </Card>
          <Card><TextArea label="Explicación" rows={3} maxLength={5000} hint="Se muestra después de enviar, si la evaluación deja ver las respuestas." readOnly={soloLectura} value={f.explicacion} onChange={poner('explicacion')} /></Card>
        </div>
        <aside className="flex flex-col gap-5 lg:sticky lg:top-36">
          {problemas.length > 0 && <Card title="Falta para poder usarla"><ul className="list-disc pl-4 text-sm">{problemas.map((p) => <li key={p}>{p[0].toUpperCase() + p.slice(1)}.</li>)}</ul></Card>}
          <Card title="Clasificación"><CamposDeClasificacion valor={f.clasificacion} onChange={poner('clasificacion')} errores={fields} soloLectura={soloLectura} />{pregunta?.fuente && <p className="mt-3 text-xs text-[var(--aula-muted)]">Fuente anotada al crearla: {pregunta.fuente}</p>}</Card>
          {pregunta && <Card title="Dónde se usa">{pregunta.usos.length ? <ul className="flex flex-col gap-1 text-sm">{pregunta.usos.map((u) => <li key={u.id}><a className="font-semibold text-[var(--studio-morado)] hover:underline" href={`/studio/evaluaciones?quiz=${u.id}`}>{u.titulo}</a></li>)}</ul> : <p className="text-sm text-[var(--aula-muted)]">En ninguna evaluación.</p>}</Card>}
        </aside>
      </div>
      {probar && <VentanaProbar pregunta={f} onCerrar={() => setProbar(false)} />}
    </>
  );
}

export default function EditorDePregunta({ id, cursoInicial, volver = 'Banco de preguntas', onVolver, onCreada }) {
  const nueva = id === 'nueva';
  const { data, error, loading, reload } = useStudioGet(nueva ? null : `/preguntas/${id}`);
  const [guardada, setGuardada] = useState(null);
  if (error) return <ErrorState error={error} onRetry={reload} />;
  const pregunta = guardada && String(guardada.id) === String(id) ? guardada : data;
  if (!nueva && (loading || !pregunta)) return <LoadingBlock rows={5} label="Abriendo la pregunta" />;
  return <Formulario key={nueva ? 'nueva' : id} pregunta={nueva ? null : pregunta} cursoInicial={cursoInicial} volver={volver} onVolver={onVolver} onGuardada={(r) => { setGuardada(r); if (nueva) onCreada(r); }} />;
}
