/** Cómo va a cerrar el mes, los dos siguientes y qué cifras se salieron de lo normal. */
import { CalendarClock, Gauge, Target, TrendingUp } from 'lucide-react';
import { get } from '../../../api';
import { cop, copCorto, dia, entero, mesLargo } from '../../../formato';
import { useAsync } from '../../../hooks';
import { Badge } from '../../../ui/Badge';
import { Button } from '../../../ui/Button';
import { ComoTabla, LineaConPronostico } from '../../../ui/Graficas';
import { Card, StatCard } from '../../../ui/Page';
import { Alert, ErrorState, LoadingBlock } from '../../../ui/States';
import { Lista } from '../analitica/comun';

const corto = (d) => dia(d).replace(/ \d{4}$/, '');
const decimal = (n) => Number(n).toLocaleString('es-CO', { maximumFractionDigits: 1 });
const nombreDeMes = (m) => `${mesLargo(m)} de ${m.slice(0, 4)}`;
const alMil = (n) => cop(Math.round(n / 1000) * 1000);
export const probabilidadEnTexto = (p) => (p === null || p === undefined ? '—' : p >= 0.995 ? 'Casi segura' : p <= 0.005 ? 'Casi nula' : `${Math.round(p * 100)} %`);

export default function Pronostico() {
  const c = useAsync(({ signal }) => get('/admin/estrategia/pronostico', { signal }), []);
  const p = c.data;
  if (c.error) return <ErrorState error={c.error} onRetry={c.reload} />;
  if (!p) return <LoadingBlock rows={5} label="Calculando el pronóstico" />;
  const mapa = new Map(p.acumuladoReal.map((x) => [x.dia, { dia: x.dia, corto: corto(x.dia), real: x.valor }]));
  if (p.listo) {
    const hoy = mapa.get(p.hoy);
    // La franja sale del punto de hoy, para que no quede un salto.
    if (hoy) Object.assign(hoy, { medio: hoy.real, rango: [hoy.real, hoy.real] });
    for (const x of p.proyeccion) if (x.dia > p.hoy) mapa.set(x.dia, { dia: x.dia, corto: corto(x.dia), real: null, medio: x.medio, rango: [x.min, x.max] });
  }
  const datos = [...mapa.values()];
  return (
    <div className="space-y-6">
      {!p.listo && (
        <Alert tone="info" title="Todavía no hay ventas suficientes para pronosticar">
          Se necesitan 8 semanas de historia y 10 ventas. Hasta ahora hay {entero(p.necesita.tieneDias)} días y {entero(p.necesita.tieneVentas)} ventas. Con menos, cualquier número sería inventado.
        </Alert>
      )}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Vendido este mes" value={copCorto(p.llevamos)} icon={TrendingUp} tone="primary" hint={`${entero(p.ventasDelMes)} ventas · quedan ${p.faltanDias} días`} />
        {p.listo && <StatCard label="Cierre más probable" value={copCorto(p.cierre.medio)} icon={CalendarClock} hint={`Entre ${copCorto(p.cierre.min)} y ${copCorto(p.cierre.max)}`} />}
        <StatCard label="Meta del mes" value={p.metaIngresos === null ? 'Sin meta' : copCorto(p.metaIngresos)} icon={Target} hint={p.metaIngresos === null ? 'Se pone en Finanzas' : p.faltaParaMeta ? `Faltan ${copCorto(p.faltaParaMeta)}${p.ventasParaMeta ? `: ${entero(p.ventasParaMeta)} ventas` : ''}` : 'Meta cumplida'} to="/aula/admin/finanzas" />
        {p.listo && p.probabilidad !== null && <StatCard label="Probabilidad de llegar" value={probabilidadEnTexto(p.probabilidad)} icon={Gauge} tone={p.probabilidad >= 0.6 ? 'success' : p.probabilidad < 0.4 ? 'danger' : 'warning'} hint="Si las ventas siguen como en las últimas semanas" />}
      </div>

      <Card title={`Ventas acumuladas de ${nombreDeMes(p.mes)}`} description="Todas las ventas pagadas, en pesos.">
        <LineaConPronostico datos={datos} etiqueta="corto" meta={p.metaIngresos} formato={cop} formatoEje={copCorto} titulo={(d) => dia(d.dia)} descripcion="Ventas acumuladas del mes y pronóstico hasta el cierre" />
        <ComoTabla columnas={['Día', 'Vendido', 'Lo más probable', 'Bajo', 'Alto']} filas={datos.map((d) => [dia(d.dia), d.real == null ? '—' : cop(d.real), d.real == null ? alMil(d.medio) : '—', d.real == null ? alMil(d.rango[0]) : '—', d.real == null ? alMil(d.rango[1]) : '—'])} />
        {p.otrasMonedas > 0 && <p className="mt-3 text-sm text-[var(--aula-muted)]">{entero(p.otrasMonedas)} {p.otrasMonedas === 1 ? 'venta en otra moneda no tiene' : 'ventas en otras monedas no tienen'} tasa de cambio guardada y no se suma{p.otrasMonedas === 1 ? '' : 'n'}.</p>}
      </Card>

      {p.listo && (
        <Card title="Próximos meses">
          <Lista columnas={[{ titulo: 'Mes', valor: (m) => <span className="font-semibold">{nombreDeMes(m.mes).replace(/^./, (l) => l.toUpperCase())}</span> }, { titulo: 'Bajo', derecha: true, valor: (m) => alMil(m.min) }, { titulo: 'Lo más probable', derecha: true, valor: (m) => <strong>{alMil(m.medio)}</strong> }, { titulo: 'Alto', derecha: true, valor: (m) => alMil(m.max) }]} filas={p.meses} clave={(m) => m.mes} />
          <p className="mt-4 max-w-3xl text-sm text-[var(--aula-muted)]">
            8 de cada 10 veces el mes cae entre el bajo y el alto. Supone que todo sigue igual: no sabe de campañas nuevas, cambios de precio ni temporadas que aún no se han visto.
            {p.prueba && ` Puesto a prueba con ${p.prueba.bloques} ${p.prueba.bloques === 1 ? 'mes pasado' : 'meses pasados'}, acertó el rango en ${p.prueba.dentro}${p.prueba.error !== null ? ` y se desvió ${Math.round(p.prueba.error * 100)} % en promedio` : ''}.`}
          </p>
        </Card>
      )}

      <Card title="Esta semana frente a lo normal" description="Los últimos 7 días completos contra una semana típica de las 4 anteriores.">
        <Lista clave={(s) => s.clave} filas={p.series} columnas={[
          { titulo: 'Cifra', valor: (s) => s.nombre },
          { titulo: 'Últimos 7 días', derecha: true, valor: (s) => (s.dias ? entero(s.semana) : '—') },
          { titulo: 'Semana típica', derecha: true, valor: (s) => (s.normal === null ? 'Falta historia' : decimal(s.normal)) },
          { titulo: 'Días fuera de lo normal (14 días)', valor: (s) => (s.avisos.length ? <span className="flex flex-wrap gap-1.5">{s.avisos.map((a) => <Badge key={a.dia} tone={a.sube ? 'success' : 'danger'}>{corto(a.dia)}: {a.valor} ({a.sube ? 'subió' : 'bajó'}; normal {Math.round(a.esperado)})</Badge>)}</span> : <span className="text-[var(--aula-muted)]">Ninguno</span>) },
        ]} />
        <Button className="mt-4" size="sm" variant="secondary" to="/aula/admin/analitica">Buscar la causa en Analítica</Button>
      </Card>
    </div>
  );
}
