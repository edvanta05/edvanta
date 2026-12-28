/**
 * Plantillas de clase: la estructura con la que empieza una clase nueva.
 * Las integradas vienen del código (Clase Edvanta, práctica, caso) y no se
 * cambian; la administración puede duplicarlas o crear las suyas con
 * bloques de texto (encabezado, texto y recuadro destacado). En los
 * textos, {{clase}} y {{curso}} se reemplazan al crear la clase.
 */
import { useEffect, useState } from 'react';
import {
  ArrowDown, ArrowUp, Copy, Eye, Heading, LayoutTemplate, MessageSquareQuote, Pencil, Plus, Trash2, Type,
} from 'lucide-react';
import { useAsync } from '../../aula/hooks';
import { Badge } from '../../aula/ui/Badge';
import { Button, IconButton } from '../../aula/ui/Button';
import { ConfirmDialog, Modal } from '../../aula/ui/Dialog';
import {
  checkForm, errorsFrom, isBlank, Select, TextArea, TextInput,
} from '../../aula/ui/Form';
import { PageHeader } from '../../aula/ui/Page';
import { RichTextField } from '../../aula/ui/RichTextField';
import { Alert, EmptyState, ErrorState, LoadingBlock } from '../../aula/ui/States';
import { useToast } from '../../aula/ui/Toast';
import {
  actualizarPlantilla, borrarPlantilla, crearPlantilla, listarPlantillas,
} from '../api';
import { useTitulo } from '../piezas';
import { useDocsSession } from '../session';

const TIPOS = {
  encabezado: { label: 'Encabezado', icon: Heading, nuevo: () => ({ text: '', level: 2 }) },
  texto: { label: 'Texto', icon: Type, nuevo: () => ({ html: '' }) },
  destacado: { label: 'Recuadro destacado', icon: MessageSquareQuote, nuevo: () => ({ tone: 'info', title: '', html: '' }) },
};
const TONOS = [
  { value: 'info', label: 'Información' },
  { value: 'importante', label: 'Importante' },
  { value: 'advertencia', label: 'Advertencia' },
  { value: 'consejo', label: 'Consejo' },
];
const COLOR_TONO = {
  info: 'border-[#9FC1F0] bg-[#EEF4FD]',
  importante: 'border-[#E8B4AE] bg-[#FDF1EF]',
  advertencia: 'border-[#F0D08A] bg-[#FFF8E6]',
  consejo: 'border-[#9ED7C3] bg-[#EEF9F4]',
};

let siguienteClave = 0;
const conClave = (b) => ({ ...b, clave: `b${(siguienteClave += 1)}` });

function Vista({ bloques = [] }) {
  if (!bloques.length) return <p className="text-sm text-[var(--aula-muted)]">Esta plantilla no tiene bloques: la clase empieza en blanco.</p>;
  return (
    <div className="aula-prose flex flex-col gap-3 text-[15px]">
      {bloques.map((b, i) => {
        const d = b.data || {};
        // eslint-disable-next-line react/no-array-index-key
        if (b.type === 'encabezado') return d.level === 3 ? <h3 key={i}>{d.text}</h3> : <h2 key={i}>{d.text}</h2>;
        if (b.type === 'destacado') {
          return (
            // eslint-disable-next-line react/no-array-index-key
            <div key={i} className={`rounded-[var(--aula-radius)] border-l-4 p-4 ${COLOR_TONO[d.tone] || COLOR_TONO.info}`}>
              {d.title && <p className="!mt-0 font-bold">{d.title}</p>}
              <div dangerouslySetInnerHTML={{ __html: d.html || '' }} />
            </div>
          );
        }
        // eslint-disable-next-line react/no-array-index-key
        return <div key={i} dangerouslySetInnerHTML={{ __html: d.html || '' }} />;
      })}
    </div>
  );
}

function EditorDePlantilla({ open, plantilla, onClose, onGuardada }) {
  const toast = useToast();
  const editar = Boolean(plantilla?.id) && !plantilla.integrada;
  const [form, setForm] = useState({ nombre: '', descripcion: '', bloques: [] });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  useEffect(() => {
    if (!open) return;
    setForm({
      nombre: plantilla ? (editar ? plantilla.nombre : `${plantilla.nombre} (copia)`) : '',
      descripcion: plantilla?.descripcion || '',
      bloques: (plantilla?.bloques || []).map((b) => conClave({ type: b.type, data: { ...b.data } })),
    });
    setError(null);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, plantilla]);

  const bloque = (clave, cambios) => setForm((f) => ({ ...f, bloques: f.bloques.map((b) => (b.clave === clave ? { ...b, data: { ...b.data, ...cambios } } : b)) }));
  const mover = (i, d) => setForm((f) => {
    const l = [...f.bloques];
    const j = i + d;
    if (j < 0 || j >= l.length) return f;
    [l[i], l[j]] = [l[j], l[i]];
    return { ...f, bloques: l };
  });
  const agregar = (type) => setForm((f) => ({ ...f, bloques: [...f.bloques, conClave({ type, data: TIPOS[type].nuevo() })] }));

  const guardar = async () => {
    const problemas = checkForm([
      ['nombre', isBlank(form.nombre), 'Ponle un nombre a la plantilla.'],
      ['bloques', form.bloques.some((b) => b.type === 'encabezado' && isBlank(b.data.text)), 'Hay un encabezado vacío: escríbelo o quítalo.'],
    ]);
    if (problemas) { setError(problemas); return; }
    setBusy(true);
    setError(null);
    try {
      const body = {
        nombre: form.nombre.trim(),
        descripcion: form.descripcion.trim(),
        bloques: form.bloques.map(({ type, data }) => ({ type, data })),
      };
      if (editar) await actualizarPlantilla(plantilla.id, body);
      else await crearPlantilla(body);
      toast.success(editar ? 'Plantilla guardada.' : 'Plantilla creada.');
      onGuardada();
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  };

  const { fields, general } = errorsFrom(error, ['nombre', 'descripcion']);
  return (
    <Modal
      open={open}
      onClose={busy ? undefined : onClose}
      dismissable={!busy}
      size="lg"
      title={editar ? 'Editar la plantilla' : plantilla ? 'Duplicar la plantilla' : 'Crear una plantilla'}
      description="En los textos puedes escribir {{clase}} y {{curso}}: se cambian por el título de la clase y del curso al crearla."
      footer={(
        <>
          <Button variant="ghost" onClick={onClose} disabled={busy}>Cancelar</Button>
          <Button onClick={guardar} loading={busy} loadingLabel="Guardando…">{editar ? 'Guardar' : 'Crear plantilla'}</Button>
        </>
      )}
    >
      <div className="flex flex-col gap-4">
        {general && <Alert tone="danger">{general}</Alert>}
        <TextInput label="Nombre" required maxLength={120} value={form.nombre} error={fields.nombre} onChange={(e) => setForm((f) => ({ ...f, nombre: e.target.value }))} data-autofocus />
        <TextArea label="Para qué sirve" rows={2} maxLength={500} value={form.descripcion} error={fields.descripcion} onChange={(e) => setForm((f) => ({ ...f, descripcion: e.target.value }))} />
        <fieldset className="flex flex-col gap-3">
          <legend className="mb-1 text-sm font-semibold">Bloques</legend>
          {form.bloques.length === 0 && <p className="text-sm text-[var(--aula-muted)]">Sin bloques todavía. Agrega el primero abajo.</p>}
          <ol className="flex flex-col gap-3">
            {form.bloques.map((b, i) => {
              const T = TIPOS[b.type] || TIPOS.texto;
              return (
                <li key={b.clave} className="rounded-[var(--aula-radius)] border border-[var(--aula-border)] bg-[var(--aula-surface-muted)] p-3">
                  <div className="mb-2 flex items-center gap-2">
                    <T.icon className="h-4 w-4 text-[var(--aula-primary)]" aria-hidden="true" />
                    <span className="flex-1 text-sm font-semibold">{i + 1}. {T.label}</span>
                    <IconButton icon={ArrowUp} size="sm" label={`Subir el bloque ${i + 1}`} disabled={i === 0} onClick={() => mover(i, -1)} />
                    <IconButton icon={ArrowDown} size="sm" label={`Bajar el bloque ${i + 1}`} disabled={i === form.bloques.length - 1} onClick={() => mover(i, 1)} />
                    <IconButton icon={Trash2} size="sm" label={`Quitar el bloque ${i + 1}`} onClick={() => setForm((f) => ({ ...f, bloques: f.bloques.filter((x) => x.clave !== b.clave) }))} />
                  </div>
                  {b.type === 'encabezado' && (
                    <div className="grid gap-3 sm:grid-cols-[1fr_10rem]">
                      <TextInput label="Texto del encabezado" maxLength={200} value={b.data.text || ''} onChange={(e) => bloque(b.clave, { text: e.target.value })} />
                      <Select label="Nivel" value={String(b.data.level || 2)} onChange={(e) => bloque(b.clave, { level: Number(e.target.value) })}
                        options={[{ value: '2', label: 'Título de sección' }, { value: '3', label: 'Subtítulo' }]} />
                    </div>
                  )}
                  {b.type === 'texto' && <RichTextField label="Texto" value={b.data.html || ''} onChange={(html) => bloque(b.clave, { html })} />}
                  {b.type === 'destacado' && (
                    <div className="flex flex-col gap-3">
                      <div className="grid gap-3 sm:grid-cols-[10rem_1fr]">
                        <Select label="Estilo" value={b.data.tone || 'info'} onChange={(e) => bloque(b.clave, { tone: e.target.value })} options={TONOS} />
                        <TextInput label="Título del recuadro" maxLength={200} value={b.data.title || ''} onChange={(e) => bloque(b.clave, { title: e.target.value })} />
                      </div>
                      <RichTextField label="Contenido" value={b.data.html || ''} onChange={(html) => bloque(b.clave, { html })} />
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
          <div className="flex flex-wrap gap-2">
            {Object.entries(TIPOS).map(([type, t]) => (
              <Button key={type} size="sm" variant="secondary" icon={Plus} onClick={() => agregar(type)}>{t.label}</Button>
            ))}
          </div>
        </fieldset>
      </div>
    </Modal>
  );
}

export default function Plantillas() {
  const toast = useToast();
  const { permisos } = useDocsSession();
  const puede = Boolean(permisos?.plantillas || permisos?.admin);
  useTitulo('Plantillas');
  const { data, error, loading, reload } = useAsync(() => listarPlantillas(), []);
  const [viendo, setViendo] = useState(null);
  const [editando, setEditando] = useState(null); // { plantilla } | { plantilla: null } para crear
  const [borrando, setBorrando] = useState(null);
  const lista = Array.isArray(data) ? data : data?.items || [];

  return (
    <>
      <PageHeader
        title="Plantillas de clase"
        description="La estructura con la que empieza cada clase nueva. Elige una al crear la clase o al importar un lote; quien escribe reemplaza las indicaciones por el contenido."
        actions={puede ? <Button icon={Plus} onClick={() => setEditando({ plantilla: null })}>Crear plantilla</Button> : null}
      />
      {error && <ErrorState error={error} onRetry={reload} />}
      {loading && !data && <LoadingBlock rows={3} label="Cargando las plantillas" />}
      {data && !lista.length && <EmptyState icon={LayoutTemplate} title="No hay plantillas" description="Las clases nuevas empezarán en blanco." />}
      {lista.length > 0 && (
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {lista.map((p) => (
            <li key={p.id} className="flex flex-col rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--aula-radius)] bg-[var(--aula-primary-soft)] text-[var(--aula-primary)]">
                  <LayoutTemplate className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-base font-bold leading-snug">{p.nombre}</h2>
                  <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[var(--aula-muted)]">
                    <Badge tone={p.integrada ? 'accent' : 'neutral'}>{p.integrada ? 'Integrada' : 'Del equipo'}</Badge>
                    {(p.bloques || []).length === 1 ? '1 bloque' : `${(p.bloques || []).length} bloques`}
                  </p>
                </div>
                {puede && !p.integrada && <IconButton size="sm" icon={Trash2} label={`Borrar la plantilla ${p.nombre}`} onClick={() => setBorrando(p)} className="-mr-1 -mt-1 shrink-0 text-[var(--aula-danger)]" />}
              </div>
              {p.descripcion && <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--aula-muted)]">{p.descripcion}</p>}
              <div className="mt-4 flex flex-wrap gap-2">
                <Button size="sm" variant="secondary" icon={Eye} onClick={() => setViendo(p)}>Ver</Button>
                {puede && <Button size="sm" variant="ghost" icon={Copy} onClick={() => setEditando({ plantilla: { ...p, integrada: true } })}>Duplicar</Button>}
                {puede && !p.integrada && <Button size="sm" variant="ghost" icon={Pencil} onClick={() => setEditando({ plantilla: p })}>Editar</Button>}
              </div>
            </li>
          ))}
        </ul>
      )}

      <Modal open={Boolean(viendo)} onClose={() => setViendo(null)} size="lg" title={viendo?.nombre} description={viendo?.descripcion}
        footer={<Button onClick={() => setViendo(null)}>Cerrar</Button>}>
        <Vista bloques={viendo?.bloques} />
      </Modal>
      <EditorDePlantilla open={Boolean(editando)} plantilla={editando?.plantilla} onClose={() => setEditando(null)} onGuardada={() => { setEditando(null); reload(); }} />
      <ConfirmDialog
        open={Boolean(borrando)}
        onClose={() => setBorrando(null)}
        onConfirm={async () => { await borrarPlantilla(borrando.id); toast.success('Plantilla borrada.'); reload(); }}
        tone="danger"
        title="Borrar la plantilla"
        description={borrando ? `«${borrando.nombre}»` : undefined}
        confirmLabel="Borrar"
      >
        <p className="text-sm text-[var(--aula-muted)]">Las clases que ya se crearon con ella no cambian.</p>
      </ConfirmDialog>
    </>
  );
}
