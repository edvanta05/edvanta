/**
 * Programa de afiliados, administración (/aula/admin/afiliados).
 *
 * El dinero se transfiere por fuera (Nequi, banco, PayPal): aquí se ve a
 * quién y cuánto, y se registra el pago con su comprobante. El registro
 * marca las comisiones como pagadas y crea el gasto en Finanzas.
 */
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Handshake, MousePointerClick, ShoppingBag, Wallet } from 'lucide-react';
import { ganado } from '../../afiliados/comunes';
import { get, post } from '../../api';
import { bogotaDia, cop, dia, dinero, entero } from '../../formato';
import { useAsync } from '../../hooks';
import { Badge } from '../../ui/Badge';
import { Button } from '../../ui/Button';
import { ConfirmDialog, Modal } from '../../ui/Dialog';
import { TextInput } from '../../ui/Form';
import { Card, PageHeader, StatCard } from '../../ui/Page';
import { Alert, EmptyState, ErrorState, LoadingBlock } from '../../ui/States';
import { DataTable } from '../../ui/Table';
import { useToast } from '../../ui/Toast';
import { TablaComisiones, TablaPagos, nombreMedio } from '../Afiliados';

const sumar = (filas, f) => filas.reduce((s, x) => s + f(x), 0);
const Estado = ({ estado }) => <Badge tone={estado === 'activo' ? 'success' : 'danger'}>{estado === 'activo' ? 'Activo' : 'Suspendido'}</Badge>;

export default function AfiliadosAdmin() {
  const consulta = useAsync(({ signal }) => get('/admin/afiliados', { signal }), []);
  const filas = consulta.data?.afiliados;
  return (
    <>
      <PageHeader title="Afiliados" description={consulta.data ? `Comisión del ${consulta.data.condiciones.porcentaje} % por cada venta propia que llega por sus enlaces.` : undefined} />
      {filas?.length > 0 && (
        <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Por pagar hoy" icon={Wallet} tone="primary" value={ganado({ COP: sumar(filas, (f) => Math.max(0, f.disponible.COP)), USD: sumar(filas, (f) => Math.max(0, f.disponible.USD)) })} hint="Comisiones que ya cumplieron el plazo" />
          <StatCard label="Vendido por afiliados" icon={ShoppingBag} value={cop(sumar(filas, (f) => f.vendido))} hint={`${entero(sumar(filas, (f) => f.ventas))} ventas en total`} />
          <StatCard label="Clics" icon={MousePointerClick} value={entero(sumar(filas, (f) => f.clics))} />
          <StatCard label="Afiliados" icon={Handshake} value={entero(filas.length)} hint={`${entero(filas.filter((f) => f.clics > 0).length)} con al menos un clic`} />
        </div>
      )}
      <DataTable caption="Afiliados" rows={filas} loading={consulta.loading} error={consulta.error} onRetry={consulta.reload} rowHref={(f) => `/aula/admin/afiliados/${f.id}`}
        empty={<EmptyState icon={Handshake} title="Aún no hay afiliados" description="Comparte https://edvanta.co/programa-de-afiliados para que se inscriban." />}
        columns={[
          { key: 'nombre', header: 'Persona', render: (f) => <><span className="font-semibold">{f.nombre || f.correo}</span><span className="block text-xs text-[var(--aula-muted)]">{f.correo}</span></> },
          { key: 'estado', header: 'Estado', render: (f) => <Estado estado={f.estado} /> },
          { key: 'enlaces', header: 'Enlaces', align: 'right', render: (f) => entero(f.enlaces) },
          { key: 'clics', header: 'Clics', align: 'right', render: (f) => entero(f.clics) },
          { key: 'ventas', header: 'Ventas', align: 'right', render: (f) => entero(f.ventas) },
          { key: 'ganado', header: 'Comisiones', align: 'right', className: 'whitespace-nowrap', render: (f) => ganado(f.ganado) },
          { key: 'disponible', header: 'Por pagar', align: 'right', className: 'whitespace-nowrap', render: (f) => (
            <><span className="font-semibold">{ganado(f.disponible)}</span>{!f.conDatosDePago && f.disponible.COP + f.disponible.USD > 0 && <span className="block text-xs text-[var(--aula-warning)]">Sin datos de pago</span>}</>
          ) },
        ]} />
    </>
  );
}

export function AfiliadoDetalle() {
  const { id } = useParams();
  const consulta = useAsync(({ signal }) => get(`/admin/afiliados/${id}`, { signal }), [id]);
  const [pagar, setPagar] = useState(null);
  const [anular, setAnular] = useState(null);
  const [estado, setEstado] = useState(false);
  const toast = useToast();
  const a = consulta.data;
  if (consulta.error) return <ErrorState error={consulta.error} onRetry={consulta.reload} />;
  if (!a) return <LoadingBlock rows={5} />;
  const activo = a.estado === 'activo';
  const d = a.datosDePago;
  return (
    <div className="space-y-6">
      <PageHeader back={{ to: '/aula/admin/afiliados', label: 'Afiliados' }} title={a.nombre || a.correo} description={`${a.correo} · inscrito el ${dia(bogotaDia(a.desde))}`}
        actions={<><Estado estado={a.estado} /><Button size="sm" variant={activo ? 'danger-soft' : 'secondary'} onClick={() => setEstado(true)}>{activo ? 'Suspender' : 'Reactivar'}</Button></>} />
      {a.motivoEstado && <Alert tone="warning" title="Suspendido">{a.motivoEstado}</Alert>}
      <Card title="Saldo" description={d ? `${nombreMedio(d.medio)}${d.banco ? ` · ${d.banco}` : ''} · ${d.cuenta} · ${d.titular} · documento ${d.documento}` : 'Esta persona todavía no ha registrado a qué cuenta pagarle.'}>
        <ul className="divide-y divide-[var(--aula-border)]">
          {a.saldos.map((s) => (
            <li key={s.moneda} className="flex flex-wrap items-center gap-x-8 gap-y-2 py-3">
              <p>Disponible <strong className="tabular-nums">{dinero(s.disponible, s.moneda)}</strong></p>
              <p className="text-sm text-[var(--aula-muted)]">En validación {dinero(s.enValidacion, s.moneda)} · Pagado {dinero(s.pagado, s.moneda)}</p>
              <Button size="sm" className="sm:ml-auto" disabled={!d || s.disponible <= 0} onClick={() => setPagar(s)}>Registrar pago</Button>
            </li>
          ))}
        </ul>
      </Card>
      <Card title="Comisiones">
        <TablaComisiones filas={a.comisiones} vacio={<p className="text-sm text-[var(--aula-muted)]">Todavía no hay comisiones.</p>}
          accion={(c) => (['validacion', 'disponible'].includes(c.estado) && c.tipo === 'venta' ? <Button size="sm" variant="ghost" onClick={() => setAnular(c)}>Anular</Button> : null)} />
      </Card>
      <Card title="Pagos"><TablaPagos filas={a.pagos} /></Card>
      <Card title="Enlaces">
        <DataTable caption="Enlaces" rows={a.enlaces} empty={<p className="text-sm text-[var(--aula-muted)]">Todavía no ha creado enlaces.</p>} columns={[
          { key: 'nombre', header: 'Enlace', render: (e) => <><span className="font-semibold">{e.nombre}</span><span className="block break-all text-xs text-[var(--aula-muted)]">{e.url}</span></> },
          { key: 'clics', header: 'Clics', align: 'right', render: (e) => entero(e.clics) },
          { key: 'visitantes', header: 'Visitantes', align: 'right', render: (e) => entero(e.visitantes) },
          { key: 'ventas', header: 'Ventas', align: 'right', render: (e) => entero(e.ventas) },
          { key: 'ganado', header: 'Comisión', align: 'right', className: 'whitespace-nowrap', render: (e) => ganado(e.ganado) },
        ]} />
      </Card>
      {pagar && <RegistrarPago id={id} saldo={pagar} onClose={() => setPagar(null)} onListo={() => { toast.success('Pago registrado. También quedó como gasto en Finanzas.'); consulta.reload(); }} />}
      <ConfirmDialog open={Boolean(anular)} onClose={() => setAnular(null)} title="Anular comisión" confirmLabel="Anular comisión" tone="danger" requireReason
        description={anular ? `${dinero(anular.comision, anular.moneda)} por ${anular.productos.join(' + ')}. La persona verá el motivo.` : ''}
        onConfirm={async (motivo) => { await post(`/admin/afiliados/comisiones/${anular.id}/anular`, { motivo }); consulta.reload(); }} />
      <ConfirmDialog open={estado} onClose={() => setEstado(false)} title={activo ? 'Suspender afiliado' : 'Reactivar afiliado'} confirmLabel={activo ? 'Suspender' : 'Reactivar'} tone={activo ? 'danger' : 'primary'} requireReason={activo}
        description={activo ? 'Sus enlaces dejan de contar clics y ventas nuevas. Las comisiones que ya ganó se conservan. La persona verá el motivo.' : 'Sus enlaces vuelven a contar clics y ventas.'}
        onConfirm={async (motivo) => { consulta.setData(await post(`/admin/afiliados/${id}/estado`, { estado: activo ? 'suspendido' : 'activo', motivo })); }} />
    </div>
  );
}

function RegistrarPago({ id, saldo, onClose, onListo }) {
  const [comprobante, setComprobante] = useState('');
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const enviar = async (e) => {
    e.preventDefault();
    setEnviando(true); setError(null);
    try { await post(`/admin/afiliados/${id}/pagos`, { moneda: saldo.moneda, valor: saldo.disponible, comprobante }); onListo(); onClose(); } catch (err) { setError(err); setEnviando(false); }
  };
  return (
    <Modal open onClose={onClose} dismissable={!enviando} title={`Registrar pago de ${dinero(saldo.disponible, saldo.moneda)}`} description="Primero haz la transferencia por ese valor. Esto solo la registra: no mueve dinero." size="sm">
      <form onSubmit={enviar} className="flex flex-col gap-4">
        <TextInput label="Número de comprobante" value={comprobante} onChange={(e) => setComprobante(e.target.value)} maxLength={120} required data-autofocus error={error?.field === 'comprobante' ? error.message : undefined} hint="La persona lo verá en su panel." />
        {error && error.field !== 'comprobante' && <Alert tone="danger">{error.message}</Alert>}
        <div><Button type="submit" loading={enviando}>Ya transferí, registrar</Button></div>
      </form>
    </Modal>
  );
}
