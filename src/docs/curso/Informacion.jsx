/**
 * La información descriptiva del curso: lo que ve quien lo busca en el
 * Aula (título, descripciones, escuela, nivel, objetivos, público…). La
 * edita quien redacta el curso y la administración; queda en la copia de
 * trabajo y sale al Aula con la siguiente publicación.
 */
import { useEffect, useMemo, useState } from 'react';
import { Plus, Save, Trash2, X } from 'lucide-react';
import { fileUrl } from '../../aula/api';
import { Button, IconButton } from '../../aula/ui/Button';
import { FileUploader } from '../../aula/ui/FileUploader';
import {
  checkForm, errorsFrom, isBlank, Select, TextArea, TextInput,
} from '../../aula/ui/Form';
import { Card } from '../../aula/ui/Page';
import { RichTextField } from '../../aula/ui/RichTextField';
import { Alert } from '../../aula/ui/States';
import { useToast } from '../../aula/ui/Toast';
import { actualizarCurso } from '../api';
import { NIVEL_OPCIONES } from '../lib/estados';

const desde = (c = {}) => ({
  title: c.title || '',
  shortDescription: c.shortDescription || '',
  descriptionHtml: c.descriptionHtml || '',
  category: c.category || '',
  level: c.level || '',
  tags: Array.isArray(c.tags) ? c.tags : [],
  objective: c.objective || '',
  learningOutcomes: Array.isArray(c.learningOutcomes) && c.learningOutcomes.length ? c.learningOutcomes : [''],
  audience: c.audience || '',
  prerequisites: c.prerequisites || '',
  durationMinutes: c.durationMinutes == null ? '' : String(c.durationMinutes),
  authorName: c.authorName || '',
  cover: c.coverFileId ? { id: c.coverFileId, name: 'Portada actual' } : null,
});

const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);

function Etiquetas({ value, onChange, disabled }) {
  const [texto, setTexto] = useState('');
  const agregar = () => {
    const partes = texto.split(',').map((t) => t.trim()).filter(Boolean);
    if (!partes.length) return;
    const nuevas = [...value];
    for (const p of partes) if (!nuevas.some((t) => t.toLowerCase() === p.toLowerCase())) nuevas.push(p);
    onChange(nuevas.slice(0, 12));
    setTexto('');
  };
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor="docs-etiquetas" className="text-sm font-semibold">Etiquetas</label>
      {value.length > 0 && (
        <ul className="flex flex-wrap gap-1.5" aria-label="Etiquetas del curso">
          {value.map((t) => (
            <li key={t} className="inline-flex items-center gap-1 rounded-full bg-[var(--aula-primary-soft)] py-0.5 pl-2.5 pr-1 text-xs font-semibold text-[var(--aula-primary)]">
              {t}
              {!disabled && (
                <button type="button" onClick={() => onChange(value.filter((x) => x !== t))} aria-label={`Quitar la etiqueta ${t}`} className="inline-flex h-5 w-5 items-center justify-center rounded-full hover:bg-white">
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
      {!disabled && (
        <div className="flex gap-2">
          <input id="docs-etiquetas" value={texto} maxLength={40} disabled={value.length >= 12} onChange={(e) => setTexto(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); agregar(); } }}
            placeholder={value.length >= 12 ? 'Máximo 12 etiquetas' : 'Escribe y presiona Enter'}
            className="h-11 flex-1 rounded-[var(--aula-radius)] border border-[var(--aula-border-strong)] px-3.5 text-[15px] focus:border-[var(--aula-primary)] focus:outline-none focus:ring-[3px] focus:ring-[var(--aula-primary-soft)]" />
          <Button variant="secondary" onClick={agregar} disabled={!texto.trim()}>Agregar</Button>
        </div>
      )}
    </div>
  );
}

function Resultados({ value, onChange, disabled }) {
  const cambiar = (i, t) => onChange(value.map((v, j) => (j === i ? t : v)));
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-1 text-sm font-semibold">Resultados de aprendizaje</legend>
      <p className="-mt-1 text-xs text-[var(--aula-muted)]">Qué podrá hacer la persona al terminar. Empieza con un verbo: «Reconoce…», «Aplica…». Hasta 20.</p>
      {value.map((v, i) => (
        // eslint-disable-next-line react/no-array-index-key
        <div key={i} className="flex items-center gap-2">
          <span className="w-5 text-right text-xs tabular-nums text-[var(--aula-muted)]">{i + 1}.</span>
          <input value={v} maxLength={300} disabled={disabled} onChange={(e) => cambiar(i, e.target.value)} aria-label={`Resultado de aprendizaje ${i + 1}`}
            className="h-10 flex-1 rounded-[var(--aula-radius)] border border-[var(--aula-border-strong)] px-3 text-sm focus:border-[var(--aula-primary)] focus:outline-none focus:ring-[3px] focus:ring-[var(--aula-primary-soft)] disabled:bg-[var(--aula-surface-muted)]" />
          {!disabled && (
            <IconButton icon={Trash2} size="sm" label={`Quitar el resultado ${i + 1}`} disabled={value.length === 1 && !v}
              onClick={() => onChange(value.length === 1 ? [''] : value.filter((_, j) => j !== i))} />
          )}
        </div>
      ))}
      {!disabled && value.length < 20 && (
        <Button size="sm" variant="ghost" icon={Plus} className="self-start" onClick={() => onChange([...value, ''])}>Agregar resultado</Button>
      )}
    </fieldset>
  );
}

export default function Informacion({ courseId, datos, setDatos, esAdmin }) {
  const toast = useToast();
  const curso = datos.curso || {};
  const puede = Boolean(datos.permisos?.editar);
  const inicial = useMemo(() => desde(curso), [curso]);
  const [form, setForm] = useState(inicial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  // Si el curso se recarga (otra persona guardó), el formulario toma lo nuevo
  // solo cuando no hay cambios sin guardar aquí.
  const [base, setBase] = useState(inicial);
  useEffect(() => {
    setForm((f) => (igual(f, base) ? inicial : f));
    setBase(inicial);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inicial]);

  const sucio = !igual(form, base);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e?.target ? e.target.value : e }));

  useEffect(() => {
    if (!sucio) return undefined;
    const aviso = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', aviso);
    return () => window.removeEventListener('beforeunload', aviso);
  }, [sucio]);

  const guardar = async (e) => {
    e.preventDefault();
    const problemas = checkForm([
      ['title', isBlank(form.title), 'El título es obligatorio.'],
      ['durationMinutes', form.durationMinutes !== '' && !/^\d+$/.test(form.durationMinutes), 'Escribe la duración en minutos, solo números.'],
    ]);
    if (problemas) { setError(problemas); return; }
    const body = {};
    for (const k of Object.keys(form)) {
      if (igual(form[k], base[k])) continue;
      if (k === 'cover') body.coverFileId = form.cover?.id ?? null;
      else if (k === 'durationMinutes') body.durationMinutes = form.durationMinutes === '' ? null : Number(form.durationMinutes);
      else if (k === 'learningOutcomes') body.learningOutcomes = form.learningOutcomes.map((x) => x.trim()).filter(Boolean);
      else if (k === 'level') body.level = form.level || null;
      else body[k] = typeof form[k] === 'string' ? form[k].trim() : form[k];
    }
    setBusy(true);
    setError(null);
    try {
      const res = await actualizarCurso(courseId, body);
      if (res?.curso) setDatos(res);
      else setDatos((d) => ({ ...d, curso: { ...d.curso, ...body } }));
      toast.success(curso.publicado ? 'Información guardada. Se verá en el Aula con la próxima publicación.' : 'Información guardada.');
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  };

  const mostrados = ['title', 'shortDescription', 'descriptionHtml', 'category', 'level', 'tags', 'objective', 'learningOutcomes', 'audience', 'prerequisites', 'durationMinutes', 'authorName', 'coverFileId'];
  const { fields, general } = errorsFrom(error, mostrados);
  return (
    <form onSubmit={guardar} className="flex flex-col gap-6" noValidate>
      {!puede && <Alert tone="info">Puedes ver la información del curso. Para cambiarla, pídeselo a quien lo redacta o a la administración.</Alert>}
      {general && <Alert tone="danger">{general}</Alert>}
      <Card title="Lo esencial" description="Lo primero que ve quien encuentra el curso.">
        <div className="grid gap-4 md:grid-cols-2">
          <TextInput className="md:col-span-2" label="Título" required maxLength={160} disabled={!puede} value={form.title} error={fields.title} onChange={set('title')} />
          <TextArea className="md:col-span-2" label="Descripción corta" rows={2} maxLength={300} disabled={!puede} value={form.shortDescription} error={fields.shortDescription} onChange={set('shortDescription')}
            hint={`Una o dos frases: para quién es y qué logra. ${form.shortDescription.length}/300.`} />
          <TextInput label="Escuela" maxLength={80} disabled={!puede} value={form.category} error={fields.category} onChange={set('category')} placeholder="Ej.: Farmacología" />
          <Select label="Nivel" disabled={!puede} value={form.level} error={fields.level} onChange={set('level')} options={NIVEL_OPCIONES} placeholder="Sin nivel" />
          <TextInput label="Duración total (minutos)" inputMode="numeric" disabled={!puede} value={form.durationMinutes} error={fields.durationMinutes} onChange={set('durationMinutes')} />
          <TextInput label="Autoría" maxLength={120} disabled={!puede} value={form.authorName} error={fields.authorName} onChange={set('authorName')} placeholder="Ej.: Equipo académico de Edvanta" />
          {esAdmin && (
            <div className="md:col-span-2">
              <FileUploader label="Portada" purpose="portada" disabled={!puede} value={form.cover} onChange={set('cover')}
                hint="Imagen horizontal, sin texto encima." preview={(v) => <img src={fileUrl(v.id)} alt="" className="h-12 w-20 rounded object-cover" />} />
            </div>
          )}
        </div>
      </Card>
      <Card title="Descripción completa" description="Qué aborda el curso y cómo está organizado.">
        {puede
          ? <RichTextField label="Descripción" value={form.descriptionHtml} onChange={set('descriptionHtml')} error={fields.descriptionHtml} />
          : <div className="aula-prose text-sm" dangerouslySetInnerHTML={{ __html: form.descriptionHtml || '<p>Sin descripción.</p>' }} />}
      </Card>
      <Card title="Para quién y para qué">
        <div className="grid gap-4">
          <TextArea label="Objetivo general" rows={3} maxLength={1000} disabled={!puede} value={form.objective} error={fields.objective} onChange={set('objective')} />
          <Resultados value={form.learningOutcomes} onChange={set('learningOutcomes')} disabled={!puede} />
          <div className="grid gap-4 md:grid-cols-2">
            <TextArea label="Público" rows={3} maxLength={500} disabled={!puede} value={form.audience} error={fields.audience} onChange={set('audience')} hint="A quién le sirve: cargo, área, experiencia." />
            <TextArea label="Requisitos" rows={3} maxLength={500} disabled={!puede} value={form.prerequisites} error={fields.prerequisites} onChange={set('prerequisites')} hint="Qué conviene saber antes. Escribe «Ninguno» si no hay." />
          </div>
          <Etiquetas value={form.tags} onChange={set('tags')} disabled={!puede} />
        </div>
      </Card>
      {puede && (
        <div className="sticky bottom-0 z-10 -mx-4 flex flex-wrap items-center justify-end gap-3 border-t border-[var(--aula-border)] bg-white/95 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-[var(--aula-radius-lg)] sm:border">
          <span className="mr-auto text-sm text-[var(--aula-muted)]" role="status">{sucio ? 'Tienes cambios sin guardar.' : 'Todo guardado.'}</span>
          {sucio && <Button variant="ghost" onClick={() => { setForm(base); setError(null); }} disabled={busy}>Descartar</Button>}
          <Button type="submit" icon={Save} loading={busy} loadingLabel="Guardando…" disabled={!sucio}>Guardar información</Button>
        </div>
      )}
    </form>
  );
}
