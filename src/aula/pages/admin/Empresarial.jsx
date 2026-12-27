/**
 * ============================================================
 *  Empresarial.jsx — Capacitación empresarial
 *
 *  La vista de Edvanta sobre sus clientes: cómo va cada empresa, su
 *  equipo, sus cursos privados, el material de campo que su fuerza de
 *  visita se lleva a la calle y las solicitudes de piezas nuevas.
 *
 *  La clasificación de canal de cada material no es decorativa: dice si
 *  la pieza se puede imprimir, mostrar, enviar por correo o compartir por
 *  mensajería. Mensajería y redes solo se encienden con una nota que diga
 *  quién lo autorizó (Decreto 334 de 2022, art. 11).
 * ============================================================
 */
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Building2, Check, Download, FolderOpen, Inbox, Pencil, Plus, Printer, Send, Smartphone, Trash2, X,
} from 'lucide-react';
import { del, downloadFrom, get, patch, post } from '../../api';
import { useAsync } from '../../hooks';
import { fmtDate, fmtPct, plural } from '../../labels';
import { Badge } from '../../ui/Badge';
import { Button } from '../../ui/Button';
import { ConfirmDialog, Modal } from '../../ui/Dialog';
import {
  checkForm, errorsFrom, isBlank, Select, TextArea, TextInput, Toggle,
} from '../../ui/Form';
import { Card, PageHeader, ProgressBar, StatCard } from '../../ui/Page';
import { EmptyState, ErrorState, LoadingBlock } from '../../ui/States';
import { DataTable, SearchInput } from '../../ui/Table';
import { Segmented } from '../../ui/Tabs';
import { useToast } from '../../ui/Toast';

const TIPOS = [
  { value: 'lamina', label: 'Lámina' }, { value: 'ficha', label: 'Ficha' },
  { value: 'triptico', label: 'Tríptico' }, { value: 'guia', label: 'Guía' },
  { value: 'video', label: 'Video' }, { value: 'formato', label: 'Formato' },
  { value: 'otro', label: 'Otro' },
];
const PUBLICOS = [
  { value: 'medico', label: 'Médico' }, { value: 'farmaceutico', label: 'Químico farmacéutico' },
  { value: 'paciente', label: 'Paciente' }, { value: 'interno', label: 'Equipo interno' },
];
const CANALES = [
  { clave: 'mostrar', label: 'Mostrar en consulta', icon: Smartphone },
  { clave: 'imprimir', label: 'Imprimir y dejar', icon: Printer },
  { clave: 'correo', label: 'Enviar por correo', icon: Send },
  { clave: 'mensajeria', label: 'WhatsApp', icon: Smartphone },
  { clave: 'redes', label: 'Redes', icon: Send },
];
const ESTADOS_SOLICITUD = [
  { value: 'nueva', label: 'Nueva' }, { value: 'en_proceso', label: 'En proceso' },
  { value: 'entregada', label: 'Entregada' }, { value: 'rechazada', label: 'Rechazada' },
];

/** Sellos de canal: verde lo permitido, gris lo que no. */
export function Canales({ canales }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {CANALES.map((c) => (
        <li key={c.clave}>
          <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
            canales?.[c.clave] ? 'bg-[#ECFDF3] text-[#067647]' : 'bg-[var(--aula-neutral-soft)] text-[var(--aula-muted)] line-through'
          }`}
          >
            {canales?.[c.clave] ? <Check className="h-3 w-3" aria-hidden="true" /> : <X className="h-3 w-3" aria-hidden="true" />}
            {c.label}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function Empresarial() {
  const [q, setQ] = useState('');
  const list = useAsync(({ signal }) => get(`/admin/empresarial${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`, { signal }), [q]);
  const pendientes = useAsync(({ signal }) => get('/admin/empresarial/solicitudes-material?status=nueva', { signal }), []);

  const columns = [
    {
      key: 'name',
      header: 'Empresa',
      render: (c) => (
        <div className="min-w-0">
          <p className="font-semibold">{c.name}</p>
          <p className="truncate text-xs text-[var(--aula-muted)]">{c.contact_name || c.contact_email || 'Sin contacto registrado'}</p>
        </div>
      ),
    },
    { key: 'personas', header: 'Equipo', align: 'right', render: (c) => <span className="tabular-nums">{c.personas}</span> },
    { key: 'cursos', header: 'Cursos privados', align: 'right', render: (c) => <span className="tabular-nums">{c.cursos_publicados} de {c.cursos_privados}</span> },
    {
      key: 'avance',
      header: 'Avance',
      render: (c) => (c.inscripciones
        ? <div className="w-32"><ProgressBar value={c.avance} label={`Avance de ${c.name}`} /></div>
        : <span className="text-xs text-[var(--aula-muted)]">Sin cursos asignados</span>),
    },
    {
      key: 'atrasados',
      header: 'Atrasados',
      align: 'right',
      render: (c) => (c.atrasados
        ? <Badge tone="warning">{c.atrasados}</Badge>
        : <span className="text-xs text-[var(--aula-muted)]">0</span>),
    },
    { key: 'certificados', header: 'Certificados', align: 'right', render: (c) => <span className="tabular-nums">{c.certificados}</span> },
  ];

  return (
    <div>
      <PageHeader
        title="Capacitación empresarial"
        description="Cómo va cada empresa cliente: su equipo, sus cursos privados y el material que usa su fuerza de visita."
      />
      {pendientes.data?.items?.length > 0 && (
        <Card className="mb-6" title="Solicitudes de material sin atender">
          <ul className="divide-y divide-[var(--aula-border)]">
            {pendientes.data.items.slice(0, 5).map((s) => (
              <li key={s.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm">
                <span>
                  <b>{s.userName || 'Alguien'}</b> pidió {s.quantity ? `${s.quantity} ` : ''}{s.product || 'material'}
                  <span className="text-[var(--aula-muted)]"> · {fmtDate(s.createdAt)}</span>
                </span>
                <Button size="sm" variant="secondary" to={`/aula/admin/empresarial/${s.companyId}#solicitudes`}>Atender</Button>
              </li>
            ))}
          </ul>
        </Card>
      )}
      <Card bodyClassName="flex flex-col gap-4">
        <SearchInput value={q} onChange={setQ} placeholder="Buscar empresa" className="max-w-xs" />
        <DataTable
          caption="Empresas con capacitación"
          columns={columns}
          rows={list.data?.items}
          loading={list.loading}
          error={list.error}
          onRetry={list.reload}
          rowHref={(c) => `/aula/admin/empresarial/${c.id}`}
          empty={<EmptyState icon={Building2} title="Aún no hay empresas" description="Crea la empresa en Formación › Empresas y vuelve aquí." />}
        />
      </Card>
    </div>
  );
}

function MaterialModal({ open, onClose, empresaId, material, onSaved }) {
  const vacio = {
    title: '', summary: '', product: '', kind: 'lamina', audience: 'medico', externalUrl: '',
    code: '', version: '', channelNote: '', status: 'borrador',
    canales: { mostrar: true, imprimir: false, correo: false, mensajeria: false, redes: false },
  };
  const [form, setForm] = useState(material ? { ...vacio, ...material, externalUrl: material.externalUrl || '' } : vacio);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const fields = errorsFrom(error);

  const submit = async (e) => {
    e.preventDefault();
    const problems = checkForm([
      ['title', isBlank(form.title), 'Escribe el título del material.'],
      ['externalUrl', isBlank(form.externalUrl), 'Escribe el enlace del archivo en el almacenamiento del titular.'],
    ]);
    if (problems) { setError(problems); return; }
    setBusy(true);
    try {
      const body = { ...form, canales: form.canales };
      if (material) await patch(`/admin/empresarial/materiales/${material.id}`, body);
      else await post(`/admin/empresarial/${empresaId}/materiales`, body);
      onSaved();
      onClose();
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={material ? 'Editar material' : 'Nuevo material de campo'} size="lg">
      <form onSubmit={submit} className="flex flex-col gap-4">
        <TextInput label="Título" required value={form.title} error={fields.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <TextArea label="Para qué sirve" rows={2} value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} />
        <div className="grid gap-4 sm:grid-cols-3">
          <TextInput label="Producto" value={form.product} onChange={(e) => setForm({ ...form, product: e.target.value })} />
          <Select label="Tipo" options={TIPOS} value={form.kind} onChange={(e) => setForm({ ...form, kind: e.target.value })} />
          <Select label="Público" options={PUBLICOS} value={form.audience} onChange={(e) => setForm({ ...form, audience: e.target.value })} />
        </div>
        <TextInput
          label="Enlace del archivo"
          required
          hint="El material del titular no se guarda en el repositorio: enlaza su almacenamiento."
          value={form.externalUrl}
          error={fields.externalUrl}
          onChange={(e) => setForm({ ...form, externalUrl: e.target.value })}
        />
        <div className="grid gap-4 sm:grid-cols-3">
          <TextInput label="Código de la pieza" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} />
          <TextInput label="Versión" value={form.version} onChange={(e) => setForm({ ...form, version: e.target.value })} />
          <Select label="Estado" options={[{ value: 'borrador', label: 'Borrador' }, { value: 'publicado', label: 'Publicado' }, { value: 'retirado', label: 'Retirado' }]}
            value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} />
        </div>
        <fieldset className="rounded-[var(--aula-radius)] border border-[var(--aula-border)] p-4">
          <legend className="px-1 text-sm font-bold">Qué puede hacer el visitador con la pieza</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {CANALES.map((c) => (
              <Toggle
                key={c.clave}
                label={c.label}
                checked={Boolean(form.canales[c.clave])}
                onChange={(v) => setForm({ ...form, canales: { ...form.canales, [c.clave]: v } })}
              />
            ))}
          </div>
          <TextArea
            label="Nota de canal"
            rows={2}
            className="mt-3"
            hint="Obligatoria para habilitar WhatsApp o redes: escribe quién lo autorizó y con qué base."
            value={form.channelNote}
            onChange={(e) => setForm({ ...form, channelNote: e.target.value })}
          />
        </fieldset>
        {error && !Object.keys(fields).length && <p role="alert" className="text-sm font-medium text-[var(--aula-danger)]">{error.message}</p>}
        <div className="flex justify-end gap-2">
          <Button variant="secondary" type="button" onClick={onClose}>Cancelar</Button>
          <Button type="submit" loading={busy}>{material ? 'Guardar' : 'Crear material'}</Button>
        </div>
      </form>
    </Modal>
  );
}

export function EmpresaCapacitacion() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const [tab, setTab] = useState('equipo');
  const [nuevo, setNuevo] = useState(false);
  const [editando, setEditando] = useState(null);
  const [borrando, setBorrando] = useState(null);

  const detalle = useAsync(({ signal }) => get(`/admin/empresarial/${id}`, { signal }), [id]);
  const materiales = useAsync(({ signal }) => get(`/admin/empresarial/${id}/materiales`, { signal }), [id]);
  const solicitudes = useAsync(({ signal }) => get(`/admin/empresarial/solicitudes-material?companyId=${id}`, { signal }), [id]);

  if (detalle.loading && !detalle.data) return <LoadingBlock rows={4} />;
  if (detalle.error) return <ErrorState error={detalle.error} onRetry={detalle.reload} />;
  const { empresa, cursos, personas } = detalle.data;

  const responder = async (solicitud, status) => {
    await patch(`/admin/empresarial/solicitudes-material/${solicitud.id}`, { status });
    toast.success('Solicitud actualizada.');
    solicitudes.reload();
  };

  return (
    <div>
      <PageHeader
        eyebrow="Capacitación empresarial"
        title={empresa.name}
        description={empresa.contact_email ? `Contacto: ${empresa.contact_email}` : 'Sin contacto registrado'}
        back={{ to: '/aula/admin/empresarial', label: 'Empresas' }}
        actions={(
          <Button variant="secondary" icon={Download} onClick={() => downloadFrom(`/admin/empresarial/${id}/equipo.csv`, `equipo-${empresa.name}.csv`)}>
            Descargar el equipo
          </Button>
        )}
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        <StatCard label="Personas" value={personas.length} />
        <StatCard label="Cursos" value={cursos.length} />
        <StatCard label="Material publicado" value={(materiales.data?.items || []).filter((m) => m.status === 'publicado').length} />
        <StatCard label="Solicitudes nuevas" value={(solicitudes.data?.items || []).filter((s) => s.status === 'nueva').length} tone={(solicitudes.data?.items || []).some((s) => s.status === 'nueva') ? 'warning' : 'neutral'} />
      </div>

      <div className="mb-4">
        <Segmented
          label="Secciones"
          value={tab}
          onChange={setTab}
          options={[
            { value: 'equipo', label: 'Equipo' },
            { value: 'cursos', label: 'Cursos' },
            { value: 'materiales', label: 'Materiales de campo' },
            { value: 'solicitudes', label: 'Solicitudes' },
          ]}
        />
      </div>

      {tab === 'equipo' && (
        <Card>
          <DataTable
            caption="Equipo de la empresa"
            columns={[
              {
                key: 'nombre',
                header: 'Persona',
                render: (p) => (
                  <div className="min-w-0">
                    <p className="font-semibold">{p.first_name} {p.last_name}</p>
                    <p className="truncate text-xs text-[var(--aula-muted)]">{p.email}{p.job_title ? ` · ${p.job_title}` : ''}</p>
                  </div>
                ),
              },
              { key: 'grupos', header: 'Grupo', render: (p) => p.grupos || '—' },
              { key: 'cursos', header: 'Cursos', align: 'right', render: (p) => <span className="tabular-nums">{p.completados} de {p.inscripciones}</span> },
              { key: 'avance', header: 'Avance', render: (p) => <div className="w-28"><ProgressBar value={p.avance} label={`Avance de ${p.first_name}`} /></div> },
              { key: 'atraso', header: 'Atrasados', align: 'right', render: (p) => (p.atrasados ? <Badge tone="warning">{p.atrasados}</Badge> : '—') },
            ]}
            rows={personas}
            rowHref={(p) => `/aula/admin/participantes/${p.id}`}
            empty={<EmptyState title="Esta empresa aún no tiene personas" description="Agrégalas desde Formación › Participantes." />}
          />
        </Card>
      )}

      {tab === 'cursos' && (
        <Card>
          <DataTable
            caption="Cursos de la empresa"
            columns={[
              {
                key: 'title',
                header: 'Curso',
                render: (c) => (
                  <div className="min-w-0">
                    <p className="font-semibold">{c.title}</p>
                    <p className="text-xs text-[var(--aula-muted)]">{c.kind === 'empresa' ? 'Privado de la empresa' : 'Del catálogo de Edvanta'}</p>
                  </div>
                ),
              },
              { key: 'status', header: 'Estado', render: (c) => <Badge tone={c.status === 'publicado' ? 'success' : 'neutral'}>{c.status}</Badge> },
              { key: 'inscripciones', header: 'Inscritos', align: 'right', render: (c) => <span className="tabular-nums">{c.inscripciones}</span> },
              { key: 'completados', header: 'Completados', align: 'right', render: (c) => <span className="tabular-nums">{c.completados}</span> },
              { key: 'avance', header: 'Avance', render: (c) => <div className="w-28"><ProgressBar value={c.avance} label={`Avance en ${c.title}`} /></div> },
            ]}
            rows={cursos}
            rowHref={(c) => `/aula/admin/cursos/${c.id}`}
            empty={<EmptyState title="Sin cursos todavía" description="Crea un curso privado en Formación › Cursos y asígnalo a la empresa." />}
          />
        </Card>
      )}

      {tab === 'materiales' && (
        <Card
          title="Material de campo"
          description="Lo que el equipo se lleva a la visita. La clasificación de canal dice qué puede hacer con cada pieza."
          actions={<Button size="sm" icon={Plus} onClick={() => setNuevo(true)}>Nuevo material</Button>}
        >
          {materiales.loading && !materiales.data && <LoadingBlock rows={2} />}
          {materiales.error && <ErrorState error={materiales.error} onRetry={materiales.reload} />}
          {materiales.data && (materiales.data.items.length ? (
            <ul className="flex flex-col gap-3">
              {materiales.data.items.map((m) => (
                <li key={m.id} className="rounded-[var(--aula-radius)] border border-[var(--aula-border)] p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold">{m.title}</p>
                      <p className="text-xs text-[var(--aula-muted)]">
                        {[m.product, TIPOS.find((t) => t.value === m.kind)?.label, m.code, m.version].filter(Boolean).join(' · ')}
                      </p>
                      {m.summary && <p className="mt-1 text-sm">{m.summary}</p>}
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge tone={m.status === 'publicado' ? 'success' : 'neutral'}>{m.status}</Badge>
                      <Button size="sm" variant="ghost" icon={Pencil} onClick={() => setEditando(m)}>Editar</Button>
                      <Button size="sm" variant="danger-soft" icon={Trash2} onClick={() => setBorrando(m)}>Retirar</Button>
                    </div>
                  </div>
                  <div className="mt-3"><Canales canales={m.canales} /></div>
                  {m.channelNote && <p className="mt-2 text-xs text-[var(--aula-muted)]">{m.channelNote}</p>}
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              icon={FolderOpen}
              title="Sin material de campo"
              description="Carga las láminas, fichas y formatos que el equipo usa en la visita."
              action={<Button icon={Plus} onClick={() => setNuevo(true)}>Nuevo material</Button>}
            />
          ))}
        </Card>
      )}

      {tab === 'solicitudes' && (
        <Card id="solicitudes" title="Solicitudes de material" description="Lo que pide el equipo desde el aula.">
          {solicitudes.loading && !solicitudes.data && <LoadingBlock rows={2} />}
          {solicitudes.data && (solicitudes.data.items.length ? (
            <ul className="flex flex-col gap-3">
              {solicitudes.data.items.map((s) => (
                <li key={s.id} className="rounded-[var(--aula-radius)] border border-[var(--aula-border)] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold">{s.userName || 'Sin nombre'} <span className="font-normal text-[var(--aula-muted)]">· {fmtDate(s.createdAt)}</span></p>
                    <Badge tone={s.status === 'nueva' ? 'warning' : s.status === 'entregada' ? 'success' : 'neutral'}>
                      {ESTADOS_SOLICITUD.find((e) => e.value === s.status)?.label}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-[var(--aula-muted)]">
                    {[s.product, PUBLICOS.find((p) => p.value === s.audience)?.label, s.format, s.quantity ? plural(s.quantity, 'unidad', 'unidades') : null,
                      s.neededBy ? `para el ${fmtDate(s.neededBy)}` : null].filter(Boolean).join(' · ')}
                  </p>
                  <p className="mt-2 text-sm">{s.details}</p>
                  {s.response && <p className="mt-2 rounded-[var(--aula-radius-sm)] bg-[var(--aula-neutral-soft)] p-2 text-sm">{s.response}</p>}
                  {s.status !== 'entregada' && (
                    <div className="mt-3 flex gap-2">
                      <Button size="sm" variant="secondary" onClick={() => responder(s, 'en_proceso')}>En proceso</Button>
                      <Button size="sm" onClick={() => responder(s, 'entregada')}>Entregada</Button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          ) : <EmptyState icon={Inbox} title="Sin solicitudes" description="Cuando el equipo pida material desde el aula, aparecerá aquí." />)}
        </Card>
      )}

      <MaterialModal open={nuevo} onClose={() => setNuevo(false)} empresaId={id} onSaved={materiales.reload} />
      {editando && (
        <MaterialModal open onClose={() => setEditando(null)} empresaId={id} material={editando} onSaved={materiales.reload} />
      )}
      <ConfirmDialog
        open={Boolean(borrando)}
        onClose={() => setBorrando(null)}
        tone="danger"
        title={borrando ? `¿Retirar «${borrando.title}»?` : ''}
        description="El equipo dejará de verlo en el aula. Queda en la bitácora."
        confirmLabel="Retirar material"
        onConfirm={async () => {
          await del(`/admin/empresarial/materiales/${borrando.id}`);
          toast.success('Material retirado.');
          setBorrando(null);
          materiales.reload();
        }}
      />
    </div>
  );
}
