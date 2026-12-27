/**
 * Materiales de campo dentro de «Capacitación empresarial» (Empresarial.jsx):
 * las piezas de una empresa y los pedidos que hace su equipo desde /aula/materiales.
 */
import { useRef, useState } from 'react';
import { FolderOpen, Inbox, MessageSquareReply, Pencil, Plus, Trash2 } from 'lucide-react';
import { del, get, patch, post, put } from '../../api';
import { useAsync } from '../../hooks';
import { fmtDate, plural } from '../../labels';
import { CANALES, ESTADOS_PEDIDO, FORMATOS, PUBLICOS, TIPOS } from '../../materiales';
import { Badge } from '../../ui/Badge';
import { Button, IconButton } from '../../ui/Button';
import { ConfirmDialog, Modal } from '../../ui/Dialog';
import { FileUploader } from '../../ui/FileUploader';
import { Checkbox, checkForm, errorsFrom, isBlank, Select, TextArea, TextInput, Toggle, useFocusFirstError } from '../../ui/Form';
import { Card } from '../../ui/Page';
import { Alert, EmptyState, ErrorState, LoadingBlock } from '../../ui/States';
import { FilterSelect } from '../../ui/Table';
import { useToast } from '../../ui/Toast';

const opciones = (o) => Object.entries(o).map(([value, label]) => ({ value, label }));
const ESTADO_PIEZA = {
  borrador: { label: 'Borrador', tone: 'neutral' },
  publicado: { label: 'Publicada', tone: 'success' },
  retirado: { label: 'Retirada', tone: 'neutral' },
};
const TONO_PEDIDO = { nueva: 'warning', en_proceso: 'info', entregada: 'success', rechazada: 'neutral' };
const CAMPOS = ['product', 'kind', 'audience', 'title', 'summary', 'code', 'version', 'validUntil', 'fileId', 'externalUrl', 'channelNote', 'status'];

function Pieza({ pieza, companyId, onClose, onSaved }) {
  const [form, setForm] = useState({
    product: pieza?.product || '', kind: pieza?.kind || 'lamina', audience: pieza?.audience || 'medico',
    title: pieza?.title || '', summary: pieza?.summary || '', code: pieza?.code || '', version: pieza?.version || '', validUntil: pieza?.validUntil || '',
    file: pieza?.file || null, externalUrl: pieza?.externalUrl || '', allowDownload: pieza?.allowDownload ?? true,
    canales: pieza?.canales || {}, channelNote: pieza?.channelNote || '', status: pieza?.status || 'borrador',
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const ref = useRef(null);
  useFocusFirstError(error, ref);
  const poner = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  // WhatsApp y redes no se abren sin dejar constancia de la autorización.
  const pideNota = Boolean(form.canales.mensajeria || form.canales.redes);
  const guardar = async (e) => {
    e.preventDefault();
    const fallas = checkForm([
      ['title', isBlank(form.title), 'Escribe el título de la pieza.'],
      ['fileId', !form.file && isBlank(form.externalUrl), 'Sube el archivo o indica un enlace.'],
      ['channelNote', pideNota && isBlank(form.channelNote), 'Para permitir WhatsApp o redes, escribe quién lo autorizó y cuándo.'],
    ]);
    if (fallas) { setError(fallas); return; }
    setBusy(true); setError(null);
    const { file, ...resto } = form;
    const body = { ...resto, fileId: file?.id || null, validUntil: form.validUntil || null };
    try {
      const ruta = `/admin/empresarial/${companyId}/materiales`;
      onSaved(pieza ? await put(`${ruta}/${pieza.id}`, body) : await post(ruta, body));
      onClose();
    } catch (err) { setError(err); setBusy(false); }
  };
  const { fields, general } = errorsFrom(error, CAMPOS);
  return (
    <Modal open size="lg" onClose={busy ? undefined : onClose} dismissable={!busy} title={pieza ? 'Editar pieza' : 'Nueva pieza'}
      description="La ve solo el equipo de esta empresa, cuando la publiques."
      footer={<><Button variant="ghost" onClick={onClose} disabled={busy}>Cancelar</Button><Button type="submit" form="aula-pieza" loading={busy}>Guardar</Button></>}>
      <form ref={ref} id="aula-pieza" onSubmit={guardar} noValidate className="flex flex-col gap-4">
        {general && <Alert tone="danger">{general}</Alert>}
        <TextInput label="Título" required data-autofocus maxLength={160} value={form.title} error={fields.title} onChange={poner('title')} />
        <div className="grid gap-4 sm:grid-cols-3">
          <TextInput label="Producto" maxLength={120} value={form.product} error={fields.product} onChange={poner('product')} />
          <Select label="Tipo" value={form.kind} error={fields.kind} onChange={poner('kind')} options={opciones(TIPOS)} />
          <Select label="Para quién" value={form.audience} error={fields.audience} onChange={poner('audience')} options={opciones(PUBLICOS)} />
        </div>
        <TextArea label="Descripción (opcional)" rows={2} maxLength={600} value={form.summary} error={fields.summary} onChange={poner('summary')} />
        <div className="grid gap-4 sm:grid-cols-3">
          <TextInput label="Código" maxLength={60} value={form.code} error={fields.code} onChange={poner('code')} />
          <TextInput label="Versión" maxLength={40} value={form.version} error={fields.version} onChange={poner('version')} />
          <TextInput label="Vigente hasta" type="date" value={form.validUntil} error={fields.validUntil} onChange={poner('validUntil')} hint="Al día siguiente deja de verse." />
        </div>
        <div className="flex flex-col gap-1">
          <FileUploader label="Archivo" purpose="material" value={form.file} onChange={(file) => setForm((f) => ({ ...f, file }))} />
          {fields.fileId && <p role="alert" className="text-xs font-medium text-[var(--aula-danger)]">{fields.fileId}</p>}
        </div>
        <Toggle label="Permitir descarga" description="Si está apagado, el equipo la abre en el aula pero no ve el botón de descargar." checked={form.allowDownload} onChange={(allowDownload) => setForm((f) => ({ ...f, allowDownload }))} />
        <TextInput label="Enlace (opcional)" inputMode="url" placeholder="https://" value={form.externalUrl} error={fields.externalUrl} onChange={poner('externalUrl')} />
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-1.5 text-sm font-semibold">Qué se puede hacer con la pieza</legend>
          <p className="text-xs text-[var(--aula-muted)]">Lo que no marques aparece tachado para el equipo.</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {CANALES.map(({ clave, label }) => (
              <Checkbox key={clave} label={label} checked={Boolean(form.canales[clave])}
                onChange={(e) => { const si = e.target.checked; setForm((f) => ({ ...f, canales: { ...f.canales, [clave]: si } })); }} />
            ))}
          </div>
        </fieldset>
        <TextInput label={pideNota ? 'Nota de uso' : 'Nota de uso (opcional)'} required={pideNota} maxLength={400} value={form.channelNote} error={fields.channelNote} onChange={poner('channelNote')} hint={pideNota ? 'Quién autorizó WhatsApp o redes, y cuándo. El equipo ve esta nota.' : 'Por ejemplo: entregar siempre con la información para prescribir.'} />
        <Select label="Estado" value={form.status} error={fields.status} onChange={poner('status')} options={Object.entries(ESTADO_PIEZA).map(([value, { label }]) => ({ value, label }))} />
      </form>
    </Modal>
  );
}

export function Piezas({ companyId }) {
  const toast = useToast();
  const lista = useAsync(({ signal }) => get(`/admin/empresarial/${companyId}/materiales`, { signal }), [companyId]);
  const [abierta, setAbierta] = useState(null); // 'nueva' o la pieza
  const [borrando, setBorrando] = useState(null);
  const nueva = <Button size="sm" icon={Plus} onClick={() => setAbierta('nueva')}>Nueva pieza</Button>;
  return (
    <Card title="Materiales de campo" actions={nueva}>
      {lista.error && <ErrorState error={lista.error} onRetry={lista.reload} />}
      {lista.loading && !lista.data && <LoadingBlock rows={3} />}
      {lista.data && (lista.data.items.length ? (
        <ul className="divide-y divide-[var(--aula-border)]">
          {lista.data.items.map((m) => (
            <li key={m.id} className="flex items-start justify-between gap-3 py-3.5">
              <div className="min-w-0">
                <p className="font-semibold">{m.title}</p>
                <p className="mt-0.5 text-xs text-[var(--aula-muted)]">
                  {[m.product, TIPOS[m.kind], PUBLICOS[m.audience], m.code, m.version, m.validUntil && `hasta el ${fmtDate(m.validUntil)}`].filter(Boolean).join(' · ')}
                </p>
                <p className="mt-1 text-xs text-[var(--aula-muted)]">{CANALES.filter((c) => m.canales[c.clave]).map((c) => c.label).join(', ') || 'Ningún uso permitido'}</p>
              </div>
              <span className="flex shrink-0 items-center gap-1">
                {m.expired && m.status === 'publicado' ? <Badge tone="danger">Vencida</Badge> : <Badge tone={ESTADO_PIEZA[m.status].tone}>{ESTADO_PIEZA[m.status].label}</Badge>}
                <IconButton icon={Pencil} label={`Editar ${m.title}`} onClick={() => setAbierta(m)} />
                <IconButton icon={Trash2} label={`Eliminar ${m.title}`} onClick={() => setBorrando(m)} />
              </span>
            </li>
          ))}
        </ul>
      ) : <EmptyState icon={FolderOpen} title="Aún no hay piezas" description="Sube la primera lámina, ficha o formato. Al publicarla, el equipo de la empresa ve «Materiales» en su menú." />)}
      {abierta && <Pieza pieza={abierta === 'nueva' ? null : abierta} companyId={companyId} onClose={() => setAbierta(null)}
        onSaved={(m) => { lista.reload(); toast.success(`Pieza «${m.title}» guardada.`); }} />}
      <ConfirmDialog open={Boolean(borrando)} onClose={() => setBorrando(null)} tone="danger" title={`¿Eliminar «${borrando?.title}»?`}
        description="El equipo deja de verla de inmediato. Para conservarla en esta lista, cámbiala a «Retirada»." confirmLabel="Eliminar pieza"
        onConfirm={async () => { await del(`/admin/empresarial/${companyId}/materiales/${borrando.id}`); lista.reload(); toast.success('Pieza eliminada.'); }} />
    </Card>
  );
}

function Responder({ pedido, onClose, onSaved }) {
  const [form, setForm] = useState({ status: pedido.status === 'nueva' ? 'en_proceso' : pedido.status, response: pedido.response || '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const guardar = async (e) => {
    e.preventDefault();
    setBusy(true); setError(null);
    try { await patch(`/admin/empresarial/solicitudes-material/${pedido.id}`, form); onSaved(); onClose(); } catch (err) { setError(err); setBusy(false); }
  };
  const { fields, general } = errorsFrom(error, ['status', 'response']);
  return (
    <Modal open onClose={busy ? undefined : onClose} dismissable={!busy} title="Responder el pedido" description={`${pedido.userName} recibe un aviso en el aula con lo que escribas.`}
      footer={<><Button variant="ghost" onClick={onClose} disabled={busy}>Cancelar</Button><Button type="submit" form="aula-pedido" loading={busy}>Guardar y avisar</Button></>}>
      <form id="aula-pedido" onSubmit={guardar} noValidate className="flex flex-col gap-4">
        {general && <Alert tone="danger">{general}</Alert>}
        <Select label="Estado" value={form.status} error={fields.status} onChange={(e) => setForm({ ...form, status: e.target.value })} options={opciones(ESTADOS_PEDIDO)} />
        <TextArea label="Respuesta" rows={4} maxLength={1500} value={form.response} error={fields.response} onChange={(e) => setForm({ ...form, response: e.target.value })} hint="Obligatoria si el pedido se rechaza." />
      </form>
    </Modal>
  );
}

export function Pedidos() {
  const toast = useToast();
  const [estado, setEstado] = useState('');
  const lista = useAsync(({ signal }) => get(`/admin/empresarial/solicitudes-material${estado ? `?status=${estado}` : ''}`, { signal }), [estado]);
  const [abierto, setAbierto] = useState(null);
  return (
    <Card title="Pedidos del equipo" bodyClassName="flex flex-col gap-4">
      <FilterSelect label="Estado" value={estado} onChange={setEstado} options={opciones(ESTADOS_PEDIDO)} className="max-w-[220px]" />
      {lista.error && <ErrorState error={lista.error} onRetry={lista.reload} />}
      {lista.loading && !lista.data && <LoadingBlock rows={3} />}
      {lista.data && (lista.data.items.length ? (
        <ul className="divide-y divide-[var(--aula-border)]">
          {lista.data.items.map((s) => (
            <li key={s.id} className="flex flex-wrap items-start justify-between gap-3 py-3.5">
              <div className="min-w-0 flex-1 basis-72">
                <p className="font-semibold">{s.product || 'Material'}{s.quantity ? ` · ${plural(s.quantity, 'unidad', 'unidades')}` : ''} <Badge tone={TONO_PEDIDO[s.status]} className="ml-1">{ESTADOS_PEDIDO[s.status]}</Badge></p>
                <p className="mt-0.5 text-xs text-[var(--aula-muted)]">
                  {[s.companyName, s.userName, s.userEmail, PUBLICOS[s.audience], FORMATOS[s.format], `pedido el ${fmtDate(s.createdAt)}`].join(' · ')}
                </p>
                {s.neededBy && <p className="mt-0.5 text-xs font-semibold">Para el {fmtDate(s.neededBy)}</p>}
                <p className="mt-2 whitespace-pre-line text-sm">{s.details}</p>
                {s.response && <p className="mt-2 whitespace-pre-line rounded-[var(--aula-radius-sm)] bg-[var(--aula-neutral-soft)] p-2.5 text-sm">{s.response}</p>}
              </div>
              <Button size="sm" variant="secondary" icon={MessageSquareReply} onClick={() => setAbierto(s)}>Responder</Button>
            </li>
          ))}
        </ul>
      ) : <EmptyState icon={Inbox} title={estado ? 'No hay pedidos en ese estado' : 'Aún no hay pedidos'} description="Llegan aquí cuando alguien del equipo pide material desde su página de materiales." />)}
      {abierto && <Responder pedido={abierto} onClose={() => setAbierto(null)} onSaved={() => { lista.reload(); toast.success('Respuesta guardada.'); }} />}
    </Card>
  );
}
