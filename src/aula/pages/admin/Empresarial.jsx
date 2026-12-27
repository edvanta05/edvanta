/**
 * Capacitación empresarial: cómo va cada empresa cliente, con sus cursos, su
 * equipo y sus materiales de campo, y los pedidos de material por atender.
 */
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Building2, Download, Pencil } from 'lucide-react';
import { downloadFrom, get } from '../../api';
import { useAsync, useTableState } from '../../hooks';
import { COURSE_STATUS, fmtDate, fmtPct } from '../../labels';
import { Badge, StatusBadge } from '../../ui/Badge';
import { Button } from '../../ui/Button';
import { Card, PageHeader, ProgressBar, StatCard } from '../../ui/Page';
import { EmptyState, ErrorState, LoadingBlock } from '../../ui/States';
import { DataTable, SearchInput } from '../../ui/Table';
import { Segmented } from '../../ui/Tabs';
import { useToast } from '../../ui/Toast';
import { Pedidos, Piezas } from './Materiales';

const numero = (key, header) => ({ key, header, align: 'right', render: (r) => <span className="tabular-nums">{r[key]}</span> });
const ATRASADOS = {
  key: 'atrasados', header: 'Atrasados', align: 'right',
  render: (r) => (r.atrasados ? <Badge tone="danger">{r.atrasados}</Badge> : <span className="tabular-nums">0</span>),
};
const AVANCE = {
  key: 'avance', header: 'Avance',
  render: (r) => (r.inscripciones ? (
    <div className="flex min-w-[120px] items-center gap-2">
      <ProgressBar value={r.avance} label={`Avance: ${fmtPct(r.avance)}`} size="sm" />
      <span className="shrink-0 text-xs tabular-nums">{fmtPct(r.avance)}</span>
    </div>
  ) : <span className="text-xs text-[var(--aula-muted)]">Sin inscripciones</span>),
};
const INGRESO = { key: 'ultima_actividad', header: 'Última actividad', render: (r) => (r.ultima_actividad ? fmtDate(r.ultima_actividad) : 'Sin actividad') };
const Doble = ({ titulo, detalle }) => (
  <div className="min-w-0">
    <p className="font-semibold">{titulo}</p>
    {detalle && <p className="text-xs text-[var(--aula-muted)]">{detalle}</p>}
  </div>
);

const EMPRESAS = [
  {
    key: 'name', header: 'Empresa',
    render: (r) => <Doble titulo={<>{r.name}{r.status !== 'activa' && <Badge className="ml-2">Inactiva</Badge>}</>} detalle={r.contact_name || r.contact_email} />,
  },
  numero('personas', 'Personas'),
  { key: 'cursos', header: 'Cursos privados', align: 'right', render: (r) => <span className="tabular-nums">{r.cursos_publicados} de {r.cursos_privados} publicados</span> },
  AVANCE, numero('completados', 'Completados'), ATRASADOS, numero('certificados', 'Certificados'), INGRESO,
];
const CURSOS = [
  {
    key: 'title', header: 'Curso',
    render: (r) => <Doble titulo={<Link to={`/aula/admin/cursos/${r.id}`} className="hover:text-[var(--aula-primary)]">{r.title}</Link>} detalle={r.kind === 'empresa' ? 'Privado' : 'Edvanta'} />,
  },
  { key: 'status', header: 'Estado', render: (r) => <Badge tone={COURSE_STATUS[r.status]?.tone}>{COURSE_STATUS[r.status]?.label}</Badge> },
  numero('inscripciones', 'Inscritos'), AVANCE, numero('completados', 'Completados'), ATRASADOS,
];
const PERSONAS = [
  {
    key: 'first_name', header: 'Persona',
    render: (r) => <Doble titulo={<Link to={`/aula/admin/participantes/${r.id}`} className="hover:text-[var(--aula-primary)]">{r.first_name} {r.last_name}</Link>} detalle={[r.job_title, r.email, r.grupos].filter(Boolean).join(' · ')} />,
  },
  { key: 'status', header: 'Cuenta', render: (r) => <StatusBadge kind="user" status={r.status} /> },
  numero('inscripciones', 'Cursos'), AVANCE, numero('completados', 'Completados'), ATRASADOS, INGRESO,
];

function Lista() {
  const { state, update } = useTableState({});
  const { q } = state;
  const lista = useAsync(({ signal }) => get(`/admin/empresarial${q ? `?q=${encodeURIComponent(q)}` : ''}`, { signal }), [q]);
  return (
    <Card bodyClassName="flex flex-col gap-4">
      <SearchInput value={q} onChange={(v) => update({ q: v })} placeholder="Buscar una empresa" className="max-w-md" />
      <DataTable caption="Avance por empresa" columns={EMPRESAS} rows={lista.data?.items} loading={lista.loading} error={lista.error} onRetry={lista.reload}
        rowHref={(r) => `/aula/admin/empresarial/${r.id}`}
        empty={<EmptyState icon={Building2} title={q ? 'Ninguna empresa coincide' : 'Aún no hay empresas'}
          description={q ? 'Prueba con otro nombre.' : 'Crea la primera empresa y agrega a su equipo para ver aquí su avance.'}
          action={!q && <Button to="/aula/admin/empresas">Ir a Empresas</Button>} />} />
    </Card>
  );
}

export default function Empresarial() {
  const { state, update } = useTableState({ ver: 'empresas' });
  return (
    <div>
      <PageHeader title="Capacitación empresarial" description="El avance de cada empresa cliente, sus materiales de campo y lo que pide su equipo." />
      <div className="mb-5">
        <Segmented label="Ver" value={state.ver} onChange={(ver) => update({ ver })}
          options={[{ value: 'empresas', label: 'Empresas' }, { value: 'pedidos', label: 'Pedidos de material' }]} />
      </div>
      {state.ver === 'pedidos' ? <Pedidos /> : <Lista />}
    </div>
  );
}

export function EmpresarialDetalle() {
  const { id } = useParams();
  const toast = useToast();
  const datos = useAsync(({ signal }) => get(`/admin/empresarial/${id}`, { signal }), [id]);
  const [bajando, setBajando] = useState(false);
  if (datos.loading && !datos.data) return <LoadingBlock rows={4} />;
  if (datos.error) return <ErrorState error={datos.error} onRetry={datos.reload} />;
  const { empresa, cursos, personas } = datos.data;
  const suma = (k) => personas.reduce((n, p) => n + p[k], 0);
  const inscripciones = suma('inscripciones');
  const avance = inscripciones ? personas.reduce((n, p) => n + p.avance * p.inscripciones, 0) / inscripciones : 0;
  const descargar = async () => {
    setBajando(true);
    try { await downloadFrom(`/admin/empresarial/${id}/equipo.csv`, 'equipo-de-la-empresa.csv'); } catch (err) { toast.error(err.message); }
    setBajando(false);
  };
  return (
    <div className="flex flex-col gap-6">
      <PageHeader back={{ to: '/aula/admin/empresarial', label: 'Capacitación empresarial' }} title={empresa.name}
        description={[empresa.contact_name, empresa.contact_email, empresa.contact_phone].filter(Boolean).join(' · ') || 'Sin datos de contacto'}
        actions={<Button variant="secondary" icon={Pencil} to={`/aula/admin/empresas/${id}`}>Datos y grupos</Button>} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Personas" value={personas.length} />
        <StatCard label="Avance promedio" value={inscripciones ? fmtPct(avance) : 'Sin datos'} />
        <StatCard label="Cursos completados" value={suma('completados')} hint={`de ${inscripciones} inscripciones`} />
        <StatCard label="Atrasados" value={suma('atrasados')} hint="Pasaron su fecha límite sin terminar" />
      </div>
      <Card title="Cursos">
        <DataTable caption="Cursos de la empresa" columns={CURSOS} rows={cursos}
          empty={<EmptyState title="Aún no hay cursos" description="Aparecen aquí los cursos privados de la empresa y los abiertos que toma su equipo." />} />
      </Card>
      <Card title="Equipo" actions={<Button size="sm" variant="secondary" icon={Download} onClick={descargar} loading={bajando} loadingLabel="Preparando…" disabled={!inscripciones}>Descargar CSV</Button>}>
        <DataTable caption="Avance del equipo" columns={PERSONAS} rows={personas}
          empty={<EmptyState title="Aún no hay personas" description="Agrega participantes a esta empresa para seguir su avance." />} />
      </Card>
      <Piezas companyId={id} />
    </div>
  );
}
