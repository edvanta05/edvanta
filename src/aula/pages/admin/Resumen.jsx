/** Inicio del panel: cómo va el mes, qué hay que atender y a dónde ir. */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlarmClock, ArrowRight, BookOpen, Building2, Copy, GraduationCap, Handshake, Inbox, KeyRound, MailPlus, Plus, Receipt, ShoppingBag, TrendingUp, UserCheck, Wallet,
} from 'lucide-react';
import { get, post } from '../../api';
import { cambio, cop, copCorto, entero, mesLargo } from '../../formato';
import { useAsync } from '../../hooks';
import { useAulaSession } from '../../session';
import { Button } from '../../ui/Button';
import { BarrasApiladas } from '../../ui/Graficas';
import { Card, PageHeader, ProgressBar, StatCard } from '../../ui/Page';
import { ErrorState, LoadingBlock } from '../../ui/States';
import { SERIES_DE_INGRESO, mesesParaGrafica, tituloDeMes } from './Finanzas';

export default function Resumen() {
  const { user } = useAulaSession();
  // Cada bloque carga por su lado: si uno falla, los demás se ven.
  const mes = useAsync(({ signal }) => get('/admin/finanzas/mes', { signal }), []);
  const anio = useAsync(({ signal }) => get('/admin/finanzas', { signal }), []);
  const ventas = useAsync(({ signal }) => get('/admin/oportunidades', { signal }), []);
  const pedidos = useAsync(({ signal }) => get('/admin/solicitudes?estado=nueva', { signal }), []);
  const aula = useAsync(({ signal }) => get('/admin/summary', { signal }), []);
  const m = mes.data; const s = aula.data; const v = ventas.data?.cifras;

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Panel de Edvanta" title={`Hola, ${user.firstName}`}
        description={m ? `Así va ${mesLargo(m.mes)}, comparado con los primeros ${m.dia} días del mes pasado.` : 'Cómo va el negocio y qué hay que atender.'}
        actions={(
          <>
            <Button to="/aula/admin/embudo" icon={Plus}>Nueva venta</Button>
            <Button to="/aula/admin/finanzas" variant="secondary" icon={Receipt}>Registrar gasto</Button>
            <Button to="/aula/admin/contactos/importar" variant="secondary" icon={MailPlus}>Cargar correos</Button>
          </>
        )} />

      {mes.error && <ErrorState error={mes.error} onRetry={mes.reload} />}
      {!m && mes.loading && <LoadingBlock rows={2} label="Sumando el mes" />}
      {m && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Ingresos del mes" value={cop(m.actual.ingresos)} icon={Wallet} tone="primary" hint={cambio(m.actual.ingresos, m.anterior.ingresos).texto} to="/aula/admin/finanzas" />
            <StatCard label="Ventas del mes" value={entero(m.actual.ventas)} icon={ShoppingBag} hint={`${entero(m.anterior.ventas)} en el mismo tramo anterior`} to="/aula/admin/assist/ventas" />
            <StatCard label="Gastos del mes" value={cop(m.actual.gastos)} icon={Receipt} hint={m.actual.gastos ? cambio(m.actual.gastos, m.anterior.gastos).texto.replace('sin ventas', 'sin gastos') : 'Aún no registras gastos'} to="/aula/admin/finanzas" />
            <StatCard label="Resultado del mes" value={cop(m.actual.resultado)} icon={TrendingUp} tone={m.actual.resultado < 0 ? 'danger' : 'success'} hint="Ingresos menos gastos" to="/aula/admin/finanzas" />
          </div>
          {m.metaIngresos > 0 && (
            <Card>
              <p className="mb-2 flex flex-wrap items-baseline justify-between gap-2 text-sm"><span className="font-semibold">Meta de {mesLargo(m.mes)}</span><span className="tabular-nums text-[var(--aula-muted)]">{cop(m.actual.ingresos)} de {cop(m.metaIngresos)} · {Math.round((m.actual.ingresos / m.metaIngresos) * 100)} %</span></p>
              <ProgressBar value={(m.actual.ingresos / m.metaIngresos) * 100} label="Avance de la meta de ingresos" tone="primary" />
            </Card>
          )}
        </>
      )}

      <div className="grid items-start gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2" title="Ingresos del año" description="Pesos colombianos por mes." actions={<Button size="sm" variant="ghost" to="/aula/admin/finanzas">Ver finanzas</Button>}>
          {anio.data ? <BarrasApiladas datos={mesesParaGrafica(anio.data.meses)} series={SERIES_DE_INGRESO} formato={cop} formatoEje={copCorto} etiqueta="corto" titulo={tituloDeMes} descripcion="Ingresos por mes de este año. En Finanzas están los mismos datos en tabla." />
            : anio.error ? <ErrorState error={anio.error} onRetry={anio.reload} /> : <LoadingBlock rows={3} />}
        </Card>
        <Card title="Para atender" bodyClassName="!p-0">
          <ul className="divide-y divide-[var(--aula-border)]">
            <Tarea to="/aula/admin/solicitudes" icon={Inbox} titulo="Solicitudes nuevas de la web" n={pedidos.data?.porEstado?.nueva} error={pedidos.error} />
            <Tarea to="/aula/admin/embudo" icon={AlarmClock} titulo="Ventas con un paso atrasado o para hoy" n={v && v.vencidas + v.paraHoy} error={ventas.error} />
            <Tarea to="/aula/admin/embudo" icon={Handshake} titulo="Ventas abiertas sin próximo paso" n={v?.sinAccion} error={ventas.error} />
            <Tarea to="/aula/admin/assist" icon={UserCheck} titulo="Personas por contactar hoy" texto="Abrir la bandeja" />
          </ul>
        </Card>
      </div>

      <CodigoDeEbooks />

      {aula.error && <ErrorState error={aula.error} onRetry={aula.reload} />}
      {s && (
        <section aria-label="El aula">
          <h2 className="mb-3 text-base font-bold">El aula</h2>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Participantes activos" value={entero(s.participants.active)} icon={UserCheck} hint={`${entero(s.participants.invited)} con invitación pendiente`} to="/aula/admin/participantes" />
            <StatCard label="Inscripciones activas" value={entero(s.enrollments.active)} icon={GraduationCap} to="/aula/admin/seguimiento" />
            <StatCard label="Cursos publicados" value={entero(s.courses.published)} icon={BookOpen} hint={`${entero(s.courses.drafts)} en borrador o revisión`} to="/aula/admin/cursos" />
            <StatCard label="Empresas" value={entero(s.companies)} icon={Building2} hint={`${entero(s.groups)} grupos o cohortes`} to="/aula/admin/empresas" />
          </div>
        </section>
      )}
    </div>
  );
}

/**
 * Código de 6 horas para subir los PDF de los ebooks a la tienda
 * (api/routes/aula/admin-ebooks.js). Solo abre la subida de ebooks y queda
 * en la bitácora.
 */
function CodigoDeEbooks() {
  const [estado, setEstado] = useState({ cargando: false, codigo: null, vence: null, error: null, copiado: false });
  const pedir = async () => {
    setEstado({ cargando: true, codigo: null, vence: null, error: null, copiado: false });
    try {
      const r = await post('/admin/ebooks/codigo-de-subida');
      setEstado({ cargando: false, codigo: r.codigo, vence: r.vence, error: null, copiado: false });
    } catch (e) {
      setEstado({ cargando: false, codigo: null, vence: null, error: e, copiado: false });
    }
  };
  const copiar = async () => {
    try { await navigator.clipboard.writeText(estado.codigo); setEstado((x) => ({ ...x, copiado: true })); } catch { /* se copia a mano */ }
  };
  const hora = estado.vence ? new Date(estado.vence).toLocaleString('es-CO', { hour: 'numeric', minute: '2-digit', day: 'numeric', month: 'short' }) : '';
  return (
    <Card title="Subir ebooks a la tienda" description="Un código de 6 horas que solo sirve para subir los PDF de los ebooks. Queda en la bitácora."
      actions={<Button size="sm" icon={KeyRound} onClick={pedir} loading={estado.cargando} loadingLabel="Generando">Generar código</Button>}>
      {estado.error && <ErrorState error={estado.error} onRetry={pedir} />}
      {estado.codigo ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <input readOnly value={estado.codigo} aria-label="Código para subir ebooks" onFocus={(ev) => ev.target.select()}
              className="min-w-0 flex-1 rounded-[var(--aula-radius-sm)] border border-[var(--aula-border)] bg-[var(--aula-surface-muted)] px-3 py-2 font-mono text-sm" />
            <Button size="sm" variant="secondary" icon={Copy} onClick={copiar}>{estado.copiado ? 'Copiado' : 'Copiar'}</Button>
          </div>
          <p className="text-sm text-[var(--aula-muted)]">Vence el {hora}. Pégalo solo en el formulario seguro que te abre Claude; no lo envíes por chat ni por correo.</p>
        </div>
      ) : !estado.error && (
        <p className="text-sm text-[var(--aula-muted)]">Úsalo cuando haya PDF nuevos para la tienda de ebooks. No da acceso a pedidos, personas ni pagos.</p>
      )}
    </Card>
  );
}

function Tarea({ to, icon: Icon, titulo, n, texto, error }) {
  return (
    <li>
      <Link to={to} className="flex items-center gap-3 px-5 py-4 hover:bg-[var(--aula-surface-muted)]">
        <Icon className="h-4 w-4 shrink-0 text-[var(--aula-secondary)]" aria-hidden="true" />
        <span className="min-w-0 flex-1 text-sm">{titulo}</span>
        <span className={`shrink-0 text-sm font-bold tabular-nums ${n > 0 ? 'text-[var(--aula-primary)]' : 'text-[var(--aula-muted)]'}`}>{texto ? '' : error ? 'no cargó' : n ?? '…'}</span>
        <ArrowRight className="h-4 w-4 shrink-0 text-[var(--aula-subtle)]" aria-hidden="true" />
      </Link>
    </li>
  );
}
