/**
 * Finanzas (/aula/admin/finanzas): ingresos, gastos y resultado del año.
 *
 * Los ingresos se leen solos de las ventas; los gastos se registran aquí.
 * Nada se borra: un movimiento mal escrito se anula con su motivo.
 * Es control de caja: no reemplaza la contabilidad ni la facturación.
 */
import { useState } from 'react';
import { Banknote, Download, Percent, Plus, Receipt, Target, TrendingUp, Wallet } from 'lucide-react';
import { downloadFrom, get, post, put } from '../../api';
import { cop, copCorto, dia, dinero, entero, hoyBogota, mesCorto, mesLargo } from '../../formato';
import { useAsync } from '../../hooks';
import { Badge } from '../../ui/Badge';
import { Button } from '../../ui/Button';
import { ConfirmDialog, Modal } from '../../ui/Dialog';
import { Select, TextArea, TextInput, errorsFrom } from '../../ui/Form';
import { BarrasApiladas, BarrasHorizontales, COLOR, Lineas } from '../../ui/Graficas';
import { Card, PageHeader, ProgressBar, StatCard } from '../../ui/Page';
import { Alert, EmptyState, ErrorState, LoadingBlock } from '../../ui/States';
import { Segmented } from '../../ui/Tabs';
import { useToast } from '../../ui/Toast';

export const SERIES_DE_INGRESO = [
  { clave: 'certificados', nombre: 'Certificados', color: COLOR.certificados },
  { clave: 'guias', nombre: 'Guías', color: COLOR.guias },
  { clave: 'servicios', nombre: 'Servicios', color: COLOR.servicios },
  { clave: 'tiendaYOtros', nombre: 'Tienda y otros', color: COLOR.tienda },
];
export const mesesParaGrafica = (meses) => meses.map((m) => ({
  ...m.ingresos, tiendaYOtros: m.ingresos.tienda + m.ingresos.otros, mes: m.mes, corto: mesCorto(m.mes),
  totalIngresos: m.futuro ? null : m.totalIngresos, totalGastos: m.futuro ? null : m.totalGastos,
}));
export const tituloDeMes = (d) => `${mesLargo(d.mes)} de ${d.mes.slice(0, 4)}`;

export default function Finanzas() {
  const anioActual = Number(hoyBogota().slice(0, 4));
  const [anio, setAnio] = useState(anioActual);
  const [vista, setVista] = useState('resumen');
  const [nuevo, setNuevo] = useState(null);
  const [descargando, setDescargando] = useState(false);
  const toast = useToast();
  const datos = useAsync(({ signal }) => get(`/admin/finanzas?anio=${anio}`, { signal }), [anio]);
  const movimientos = useAsync(({ signal }) => get(`/admin/finanzas/movimientos?anio=${anio}`, { signal }), [anio]);
  const r = datos.data;
  const recargar = () => { datos.reload(); movimientos.reload(); };

  const excel = async () => {
    setDescargando(true);
    try { await downloadFrom(`/admin/finanzas/excel?anio=${anio}`, `edvanta-finanzas-${anio}.xlsx`); toast.success('Excel descargado.'); }
    catch (err) { toast.error(err.message); } finally { setDescargando(false); }
  };

  return (
    <div>
      <PageHeader title="Finanzas" description="Las ventas llegan solas. Registra aquí los gastos y otros ingresos."
        actions={(
          <>
            <Button icon={Plus} onClick={() => setNuevo('gasto')}>Registrar gasto</Button>
            <Button variant="soft" icon={Plus} onClick={() => setNuevo('ingreso')}>Registrar ingreso</Button>
          </>
        )} />
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <Segmented label="Vista" value={vista} onChange={setVista} options={[{ value: 'resumen', label: 'Resultados' }, { value: 'movimientos', label: 'Movimientos' }]} />
        <Segmented label="Año" value={anio} onChange={setAnio} options={[anioActual - 2, anioActual - 1, anioActual].map((a) => ({ value: a, label: String(a) }))} />
        <Button variant="secondary" size="sm" className="sm:ml-auto" icon={Download} loading={descargando} onClick={excel}>Descargar Excel {anio}</Button>
      </div>
      {datos.error && <ErrorState error={datos.error} onRetry={datos.reload} />}
      {!r && datos.loading && <LoadingBlock rows={5} label="Sumando el año" />}
      {r && vista === 'resumen' && <Resultados r={r} actual={anio === anioActual} onCambio={recargar} />}
      {vista === 'movimientos' && <Movimientos consulta={movimientos} onCambio={recargar} />}
      {r && nuevo && <NuevoMovimiento tipo={nuevo} etiquetas={r.etiquetas} onClose={() => setNuevo(null)} onListo={recargar} />}
    </div>
  );
}

function Resultados({ r, actual, onCambio }) {
  const t = r.totales;
  const filas = mesesParaGrafica(r.meses);
  const difer = t.ingresosAnioAnterior > 0 ? Math.round(((t.ingresos - t.ingresosAnioAnterior) / t.ingresosAnioAnterior) * 100) : null;
  const otras = [...Object.entries(r.otrasMonedas.ingresos).map(([m, v]) => `${dinero(v, m)} de ingresos`), ...Object.entries(r.otrasMonedas.gastos).map(([m, v]) => `${dinero(v, m)} de gastos`)];
  const gastos = Object.entries(t.porCategoria).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={`Ingresos de ${r.anio}`} value={cop(t.ingresos)} icon={Wallet} tone="primary"
          hint={difer === null ? `${entero(t.ventas)} ventas` : `${difer >= 0 ? '+' : '−'}${Math.abs(difer)} % frente a ${r.anio - 1}${actual ? ' a esta fecha' : ''}`} />
        <StatCard label="Gastos registrados" value={cop(t.gastos)} icon={Receipt} hint={t.gastos ? `${gastos.length} categorías` : 'Aún no hay gastos: regístralos para ver el resultado real'} />
        <StatCard label="Resultado" value={cop(t.resultado)} icon={TrendingUp} tone={t.resultado < 0 ? 'danger' : 'success'} hint="Ingresos menos gastos registrados" />
        <StatCard label="Margen" value={t.margen === null ? '—' : `${Math.round(t.margen * 100)} %`} icon={Percent} hint="De cada $100 que entran, cuánto queda" />
      </div>
      {otras.length > 0 && <Alert tone="info" title="En otras monedas, sin sumar al total">{otras.join(' · ')}. No se convierten porque no hay una tasa de cambio registrada.</Alert>}

      <Card title="Ingresos por mes" description="Pesos colombianos, según de dónde vienen.">
        <BarrasApiladas datos={filas} series={SERIES_DE_INGRESO} formato={cop} formatoEje={copCorto} etiqueta="corto" titulo={tituloDeMes} descripcion={`Ingresos por mes de ${r.anio}, por línea de negocio. La tabla de resultados de abajo tiene los mismos datos.`} />
      </Card>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card title="Ingresos y gastos" description="La distancia entre las dos líneas es el resultado del mes.">
          <Lineas datos={filas} formato={cop} formatoEje={copCorto} etiqueta="corto" titulo={tituloDeMes} descripcion={`Ingresos y gastos por mes de ${r.anio}`}
            series={[{ clave: 'totalIngresos', nombre: 'Ingresos', color: COLOR.ingresos }, { clave: 'totalGastos', nombre: 'Gastos', color: COLOR.gastos }]} />
        </Card>
        <Card title="En qué se gasta" description="Gastos del año por categoría.">
          <BarrasHorizontales color={COLOR.gastos} vacio="Todavía no hay gastos registrados este año."
            filas={gastos.map(([k, v]) => ({ clave: k, nombre: r.etiquetas.categorias.gasto[k], valor: v, texto: cop(v), nota: `${Math.round((v / t.gastos) * 100)} %` }))} />
        </Card>
      </div>
      {actual && <Meta meses={r.meses} hoy={r.hoy} onCambio={onCambio} />}
      <EstadoDeResultados r={r} />
      <p className="text-xs leading-relaxed text-[var(--aula-muted)]">Este tablero lleva el control de lo que entra y sale. No reemplaza la contabilidad oficial ni la facturación electrónica: el Excel sirve para enviárselo a tu contador.</p>
    </div>
  );
}

function Meta({ meses, hoy, onCambio }) {
  const m = meses.find((x) => x.mes === hoy.slice(0, 7));
  const [editar, setEditar] = useState(false);
  const [v, setV] = useState({ ingresos: m.metaIngresos ?? '', gastos: m.topeGastos ?? '' });
  const [error, setError] = useState(null);
  const [guardando, setGuardando] = useState(false);
  const toast = useToast();
  const campos = errorsFrom(error).fields;
  const guardar = async (e) => {
    e.preventDefault();
    setGuardando(true); setError(null);
    try {
      await put(`/admin/finanzas/metas/${m.mes}`, { ingresos: v.ingresos === '' ? null : Number(v.ingresos), gastos: v.gastos === '' ? null : Number(v.gastos) });
      toast.success('Meta guardada.'); setEditar(false); onCambio();
    } catch (err) { setError(err); } finally { setGuardando(false); }
  };
  const barra = (titulo, valor, tope, vacio) => (
    <div>
      <p className="flex items-baseline justify-between gap-3 text-sm"><span className="font-semibold">{titulo}</span><span className="tabular-nums text-[var(--aula-muted)]">{cop(valor)}{tope ? ` de ${cop(tope)}` : ''}</span></p>
      {tope ? <div className="mt-2"><ProgressBar value={(valor / tope) * 100} label={`${titulo}: ${Math.round((valor / tope) * 100)} %`} tone="primary" /></div> : <p className="mt-1 text-xs text-[var(--aula-muted)]">{vacio}</p>}
    </div>
  );
  return (
    <Card title={`Meta de ${mesLargo(m.mes)}`} actions={!editar && <Button size="sm" variant="ghost" icon={Target} onClick={() => setEditar(true)}>{m.metaIngresos || m.topeGastos ? 'Cambiar' : 'Poner meta'}</Button>}>
      {editar ? (
        <form onSubmit={guardar} className="flex flex-wrap items-end gap-4">
          <TextInput label="Quiero vender (COP)" type="number" min={0} value={v.ingresos} error={campos.ingresos} onChange={(e) => setV({ ...v, ingresos: e.target.value })} className="w-full sm:w-56" />
          <TextInput label="Gastar máximo (COP)" type="number" min={0} value={v.gastos} error={campos.gastos} onChange={(e) => setV({ ...v, gastos: e.target.value })} className="w-full sm:w-56" />
          <div className="flex gap-2"><Button type="submit" size="sm" loading={guardando}>Guardar</Button><Button size="sm" variant="ghost" onClick={() => setEditar(false)}>Cancelar</Button></div>
          {error && !error.field && <p role="alert" className="w-full text-sm text-[var(--aula-danger)]">{error.message}</p>}
        </form>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {barra('Ingresos', m.totalIngresos, m.metaIngresos, 'Sin meta este mes.')}
          {barra('Gastos', m.totalGastos, m.topeGastos, 'Sin tope este mes.')}
        </div>
      )}
    </Card>
  );
}

function EstadoDeResultados({ r }) {
  const { lineas, categorias } = r.etiquetas;
  const conGasto = Object.keys(categorias.gasto).filter((k) => r.totales.porCategoria[k] > 0);
  const celda = 'whitespace-nowrap px-3 py-2 text-right tabular-nums';
  const fila = (titulo, de, total, fuerte) => (
    <tr key={titulo} className={fuerte ? 'bg-[var(--aula-surface-muted)] font-bold' : ''}>
      <th scope="row" className={`sticky left-0 whitespace-nowrap px-5 py-2 text-left ${fuerte ? 'bg-[var(--aula-surface-muted)] font-bold' : 'bg-white font-normal'}`}>{titulo}</th>
      {r.meses.map((m) => <td key={m.mes} className={celda}>{m.futuro || de(m) === 0 ? <span className="text-[var(--aula-subtle)]">–</span> : cop(de(m))}</td>)}
      <td className={`${celda} pr-5 font-semibold`}>{cop(total)}</td>
    </tr>
  );
  return (
    <Card title="Resultado mes por mes" description="Los mismos números del Excel." bodyClassName="!p-0">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[var(--aula-surface-muted)] text-xs uppercase tracking-wide text-[var(--aula-muted)]">
            <tr><th className="sticky left-0 bg-[var(--aula-surface-muted)] px-5 py-3 text-left">COP</th>{r.meses.map((m) => <th key={m.mes} className="px-3 py-3 text-right">{mesCorto(m.mes)}</th>)}<th className="px-3 py-3 pr-5 text-right">Año</th></tr>
          </thead>
          <tbody className="divide-y divide-[var(--aula-border)]">
            {Object.entries(lineas).map(([k, n]) => fila(n, (m) => m.ingresos[k], r.totales.porLinea[k]))}
            {fila('Total ingresos', (m) => m.totalIngresos, r.totales.ingresos, true)}
            {conGasto.map((k) => fila(categorias.gasto[k], (m) => m.gastos[k], r.totales.porCategoria[k]))}
            {fila('Total gastos', (m) => m.totalGastos, r.totales.gastos, true)}
            {fila('Resultado', (m) => m.resultado, r.totales.resultado, true)}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function Movimientos({ consulta, onCambio }) {
  const [tipo, setTipo] = useState('');
  const [anular, setAnular] = useState(null);
  const toast = useToast();
  if (consulta.error) return <ErrorState error={consulta.error} onRetry={consulta.reload} />;
  if (!consulta.data) return <LoadingBlock rows={4} />;
  const items = consulta.data.items.filter((m) => !tipo || m.tipo === tipo);
  return (
    <>
      <div className="mb-4"><Segmented label="Tipo" value={tipo} onChange={setTipo} options={[{ value: '', label: 'Todos' }, { value: 'gasto', label: 'Gastos' }, { value: 'ingreso', label: 'Ingresos' }]} /></div>
      {!items.length ? <EmptyState icon={Banknote} title="Sin movimientos" description="Registra el primer gasto o ingreso con los botones de arriba. Las ventas no se escriben aquí: ya se suman solas." /> : (
        <ul className="divide-y divide-[var(--aula-border)] rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white">
          {items.map((m) => (
            <li key={m.id} className={`flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3.5 ${m.anulado ? 'opacity-60' : ''}`}>
              <div className="min-w-0 flex-1 basis-64">
                <p className={`font-semibold ${m.anulado ? 'line-through' : ''}`}>{m.concepto}</p>
                <p className="mt-0.5 text-sm text-[var(--aula-muted)]">{[dia(m.fecha), m.categoriaNombre, m.tercero, m.medioPago, m.comprobante && `comprobante ${m.comprobante}`].filter(Boolean).join(' · ')}</p>
                {m.nota && <p className="mt-0.5 text-sm text-[var(--aula-muted)]">{m.nota}</p>}
                {m.anulado && <p className="mt-0.5 text-sm">Anulado: {m.motivoAnulacion}</p>}
              </div>
              <div className="flex items-center gap-3">
                <Badge tone={m.anulado ? 'neutral' : m.tipo === 'gasto' ? 'warning' : 'success'}>{m.anulado ? 'Anulado' : m.tipo === 'gasto' ? 'Gasto' : 'Ingreso'}</Badge>
                <span className="font-semibold tabular-nums">{m.tipo === 'gasto' ? '−' : ''}{dinero(m.valor, m.moneda)}</span>
                {!m.anulado && <Button size="sm" variant="ghost" onClick={() => setAnular(m)}>Anular</Button>}
              </div>
            </li>
          ))}
        </ul>
      )}
      <ConfirmDialog open={Boolean(anular)} onClose={() => setAnular(null)} title="Anular movimiento" tone="danger" requireReason confirmLabel="Anular"
        description={anular ? `«${anular.concepto}» dejará de sumar, pero seguirá en la lista con el motivo.` : ''}
        onConfirm={async (motivo) => { await post(`/admin/finanzas/movimientos/${anular.id}/anular`, { motivo }); toast.success('Movimiento anulado.'); onCambio(); }} />
    </>
  );
}

function NuevoMovimiento({ tipo, etiquetas, onClose, onListo }) {
  const [v, setV] = useState({ fecha: hoyBogota(), categoria: '', concepto: '', valor: '', moneda: 'COP', tercero: '', medioPago: '', comprobante: '', nota: '' });
  const [error, setError] = useState(null);
  const [guardando, setGuardando] = useState(false);
  const toast = useToast();
  const e = errorsFrom(error).fields;
  const campo = (k) => ({ value: v[k], error: e[k], onChange: (ev) => setV({ ...v, [k]: ev.target.value }) });
  const guardar = async (ev) => {
    ev.preventDefault();
    setGuardando(true); setError(null);
    try {
      await post('/admin/finanzas/movimientos', { ...v, tipo, valor: Number(v.valor) });
      toast.success(tipo === 'gasto' ? 'Gasto registrado.' : 'Ingreso registrado.'); onListo(); onClose();
    } catch (err) { setError(err); setGuardando(false); }
  };
  return (
    <Modal open onClose={onClose} title={tipo === 'gasto' ? 'Registrar un gasto' : 'Registrar un ingreso'} dismissable={!guardando}
      description={tipo === 'gasto' ? 'Lo que pagó Edvanta: publicidad, plataformas, honorarios, comisiones.' : 'Solo lo que no pasa por las ventas de la web: una alianza, un patrocinio, un reintegro.'}
      footer={<><Button variant="ghost" onClick={onClose}>Cancelar</Button><Button type="submit" form="nuevo-movimiento" loading={guardando}>Guardar</Button></>}>
      <form id="nuevo-movimiento" onSubmit={guardar} className="grid gap-4 sm:grid-cols-2">
        <TextInput label="Concepto" required maxLength={200} className="sm:col-span-2" placeholder={tipo === 'gasto' ? 'Pauta de Instagram de diciembre' : 'Patrocinio del webinar'} {...campo('concepto')} />
        <TextInput label="Valor" type="number" inputMode="decimal" min="0.01" step="any" required {...campo('valor')} />
        <Select label="Moneda" options={etiquetas.monedas.map((m) => ({ value: m, label: m }))} {...campo('moneda')} />
        <Select label="Categoría" required placeholder="Elige una" options={Object.entries(etiquetas.categorias[tipo]).map(([value, label]) => ({ value, label }))} {...campo('categoria')} />
        <TextInput label="Fecha" type="date" max={hoyBogota()} required {...campo('fecha')} />
        <TextInput label={tipo === 'gasto' ? 'A quién se pagó' : 'Quién pagó'} maxLength={160} {...campo('tercero')} />
        <TextInput label="Medio de pago" maxLength={60} placeholder="Tarjeta, transferencia…" {...campo('medioPago')} />
        <TextInput label="Número de factura o comprobante" maxLength={120} className="sm:col-span-2" {...campo('comprobante')} />
        <TextArea label="Nota" rows={2} maxLength={1000} className="sm:col-span-2" {...campo('nota')} />
        {error && !error.field && <p role="alert" className="text-sm text-[var(--aula-danger)] sm:col-span-2">{error.message}</p>}
      </form>
    </Modal>
  );
}
