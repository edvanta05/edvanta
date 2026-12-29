/**
 * «¿Qué pasa si…?»: parte de las cifras reales de los últimos 90 días y deja
 * mover cada una. Todo se calcula en el navegador; no guarda ni cambia nada.
 */
import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { get } from '../../../api';
import { cop, copCorto, entero } from '../../../formato';
import { useAsync } from '../../../hooks';
import { Button } from '../../../ui/Button';
import { TextInput } from '../../../ui/Form';
import { Card, StatCard } from '../../../ui/Page';
import { Alert, ErrorState, LoadingBlock } from '../../../ui/States';

/** Un mes de inscripciones → ventas → ingresos → resultado. */
export function simular({ inscritos, conversion, ticket, comision, inversion }) {
  const ventas = inscritos * (conversion / 100);
  const ingresos = ventas * ticket;
  const neto = ingresos * (1 - comision / 100);
  return { ventas, ingresos, neto, resultado: neto - inversion, costoPorVenta: ventas > 0 ? inversion / ventas : null, maximoPorVenta: ticket * (1 - comision / 100) };
}
/** Inscritos necesarios para que los ingresos lleguen a la meta. */
export const inscritosPara = (meta, { conversion, ticket }) => (conversion > 0 && ticket > 0 ? Math.ceil(meta / (ticket * (conversion / 100))) : null);

const Variable = ({ label, valor, base, onChange, min = 0, max, paso = 1, sufijo = '', hint }) => (
  <div>
    <div className="flex items-end gap-4">
      <TextInput className="w-40 shrink-0" label={label} type="number" min={min} step={paso} value={valor} onChange={(e) => onChange(e.target.value === '' ? '' : Number(e.target.value))} />
      <input type="range" aria-label={`${label}, deslizador`} min={min} max={max} step={paso} value={Number(valor) || 0} onChange={(e) => onChange(Number(e.target.value))} className="mb-3.5 w-full accent-[var(--aula-primary)]" />
    </div>
    <p className="mt-1 text-xs text-[var(--aula-muted)]">{hint || `Hoy: ${Number(base).toLocaleString('es-CO', { maximumFractionDigits: 2 })}${sufijo}`}</p>
  </div>
);
const n = (x) => Number(x) || 0;

function Panel({ base, meta }) {
  const [v, setV] = useState(base);
  const [objetivo, setObjetivo] = useState(meta || '');
  const poner = (k) => (x) => setV((d) => ({ ...d, [k]: x }));
  const limpio = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, n(x)]));
  const antes = simular(base);
  const ahora = simular(limpio);
  const cambio = (a, b) => (Math.abs(a - b) < 1 ? 'Igual que hoy' : b ? `${a >= b ? '+' : '−'}${Math.abs(Math.round(((a - b) / Math.abs(b)) * 100))} % frente a hoy (${copCorto(b)})` : 'Hoy: $0');
  const faltan = inscritosPara(n(objetivo), limpio);
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[repeat(2,minmax(0,1fr))]">
      <Card title="Mueve las cifras" description="Un mes típico, según los últimos 90 días." actions={<Button size="sm" variant="ghost" icon={RotateCcw} onClick={() => setV(base)}>Volver a hoy</Button>}>
        <div className="space-y-5">
          <Variable label="Inscritos al mes" valor={v.inscritos} base={base.inscritos} onChange={poner('inscritos')} max={Math.max(100, base.inscritos * 4)} />
          <Variable label="Pagan (%)" valor={v.conversion} base={base.conversion} onChange={poner('conversion')} max={Math.min(100, Math.max(20, Math.ceil(base.conversion * 4)))} paso={0.1} sufijo=" %" />
          <Variable label="Valor promedio" valor={v.ticket} base={base.ticket} onChange={poner('ticket')} max={Math.max(200000, base.ticket * 3)} paso={1000} hint={`Hoy: ${cop(base.ticket)}. Mover esto aquí no cambia ningún precio.`} />
          <Variable label="Comisión de pago (%)" valor={v.comision} base={base.comision} onChange={poner('comision')} max={15} paso={0.1} sufijo=" %" hint="Lo que cobra el medio de pago. Ajústalo con tu comisión real en Finanzas." />
          <Variable label="Publicidad al mes" valor={v.inversion} base={base.inversion} onChange={poner('inversion')} max={Math.max(2000000, base.inversion * 4)} paso={1000} hint={`Hoy: ${cop(base.inversion)} al mes`} />
        </div>
      </Card>
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2" aria-live="polite">
          <StatCard label="Ventas al mes" value={ahora.ventas.toLocaleString('es-CO', { maximumFractionDigits: 1 })} tone="primary" hint={`Hoy: ${antes.ventas.toLocaleString('es-CO', { maximumFractionDigits: 1 })}`} />
          <StatCard label="Ingresos" value={copCorto(ahora.ingresos)} hint={cambio(ahora.ingresos, antes.ingresos)} />
          <StatCard label="Queda después de comisión y publicidad" value={copCorto(ahora.resultado)} tone={ahora.resultado < 0 ? 'danger' : 'success'} hint={cambio(ahora.resultado, antes.resultado)} />
          <StatCard label="Publicidad por venta" value={ahora.costoPorVenta === null ? '—' : copCorto(ahora.costoPorVenta)} tone={ahora.costoPorVenta > ahora.maximoPorVenta ? 'danger' : 'neutral'} hint={`Por encima de ${cop(ahora.maximoPorVenta)} se pierde en cada venta`} />
        </div>
        <Card title="Al revés: ¿qué necesito para la meta?">
          <TextInput className="max-w-xs" label="Ingresos que quiero al mes (COP)" type="number" min="0" value={objetivo} onChange={(e) => setObjetivo(e.target.value)} />
          <p className="mt-4 text-sm" aria-live="polite">{!n(objetivo) ? 'Escribe una meta.' : faltan === null ? 'Con 0 % de conversión o valor 0 no se puede llegar.' : <><strong>{entero(faltan)} inscritos al mes</strong> con la conversión y el valor de la izquierda. {base.inscritos > 0 && (faltan <= base.inscritos ? 'Ya los tienes.' : `Hoy llegan ${entero(base.inscritos)}: hacen falta ${(faltan / base.inscritos).toLocaleString('es-CO', { maximumFractionDigits: 1 })} veces los de hoy.`)}</>}</p>
        </Card>
        <Alert tone="info">Es una cuenta, no un pronóstico: si subes el valor, es probable que pague menos gente, y eso no lo sabe esta calculadora. Para averiguarlo, haz una prueba.</Alert>
      </div>
    </div>
  );
}

export default function Simulador() {
  const cu = useAsync(({ signal }) => get('/admin/estrategia/cursos?dias=90', { signal }), []);
  const ca = useAsync(({ signal }) => get('/admin/estrategia/campanas?dias=90', { signal }), []);
  const pr = useAsync(({ signal }) => get('/admin/estrategia/pronostico', { signal }), []);
  const error = cu.error || ca.error || pr.error;
  if (error) return <ErrorState error={error} onRetry={() => { cu.reload(); ca.reload(); pr.reload(); }} />;
  if (!cu.data || !ca.data || !pr.data) return <LoadingBlock rows={5} label="Leyendo las cifras de hoy" />;
  const t = cu.data.totales;
  if (!t.inscritos) return <Alert tone="info" title="Faltan inscripciones">El simulador parte de lo que pasó en los últimos 90 días, y en ese tiempo no hay inscripciones.</Alert>;
  const base = {
    inscritos: Math.round(t.inscritos / 3), conversion: Math.round(t.conversion * 1000) / 10, ticket: Math.round((t.pagaron ? t.ingresos / t.pagaron : pr.data.ticket || 0) / 1000) * 1000,
    comision: 4, inversion: Math.round(ca.data.totales.inversion / 3000) * 1000,
  };
  return <Panel base={base} meta={pr.data.metaIngresos} />;
}
