/**
 * Gráficas de administración: un solo eje, colores fijos por serie
 * (validados para daltonismo), leyenda, detalle al pasar el cursor o al
 * navegar con el teclado, y siempre la misma información como tabla.
 */
import {
  Area, Bar, BarChart, CartesianGrid, ComposedChart, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts';

// El color sigue a la línea de negocio, no a su puesto en la lista.
export const COLOR = {
  certificados: '#2A5BC4', guias: '#0F9AA0', servicios: '#C77700', tienda: '#8179C9',
  ingresos: '#082E86', gastos: '#8592A8',
};
const EJE = { fontSize: 12, fill: 'var(--aula-muted)' };

function Leyenda({ series }) {
  if (series.length < 2) return null;
  return (
    <ul className="mb-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-[var(--aula-muted)]">
      {series.map((s) => (
        <li key={s.clave} className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} aria-hidden="true" />{s.nombre}
        </li>
      ))}
    </ul>
  );
}

function Detalle({ active, payload, series, formato, titulo, conTotal }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  const filas = series.filter((s) => d[s.clave] !== null && d[s.clave] !== undefined);
  return (
    <div className="rounded-[var(--aula-radius)] border border-[var(--aula-border)] bg-white px-3 py-2 text-sm shadow-[var(--aula-shadow-lg)]">
      <p className="font-semibold">{titulo(d)}</p>
      {filas.map((s) => (
        <p key={s.clave} className="mt-1 flex items-center justify-between gap-6">
          <span className="inline-flex items-center gap-2 text-[var(--aula-muted)]"><span className="h-2 w-2 rounded-full" style={{ background: s.color }} aria-hidden="true" />{s.nombre}</span>
          <span className="font-semibold tabular-nums">{formato(d[s.clave])}</span>
        </p>
      ))}
      {conTotal && filas.length > 1 && (
        <p className="mt-1 flex justify-between gap-6 border-t border-[var(--aula-border)] pt-1 font-semibold"><span>Total</span><span className="tabular-nums">{formato(filas.reduce((t, s) => t + d[s.clave], 0))}</span></p>
      )}
    </div>
  );
}

export function ComoTabla({ columnas, filas }) {
  return (
    <details className="mt-4 text-sm">
      <summary className="cursor-pointer font-semibold text-[var(--aula-primary)]">Ver como tabla</summary>
      <div className="mt-2 max-h-80 overflow-auto">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-[var(--aula-surface-muted)] text-left text-xs uppercase tracking-wide text-[var(--aula-muted)]">
            <tr>{columnas.map((c, i) => <th key={c} className={`px-3 py-2 ${i ? 'text-right' : ''}`}>{c}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-[var(--aula-border)]">
            {filas.map((f) => <tr key={f[0]}>{f.map((v, i) => <td key={i} className={`whitespace-nowrap px-3 py-1.5 ${i ? 'text-right tabular-nums' : ''}`}>{v}</td>)}</tr>)}
          </tbody>
        </table>
      </div>
    </details>
  );
}

/** Barras apiladas por periodo. `meta` (opcional) dibuja una línea de referencia. */
export function BarrasApiladas({ datos, series, formato, formatoEje = formato, titulo, etiqueta, descripcion, alto = 280, meta = null }) {
  // Solo el segmento de arriba lleva la punta redondeada.
  const techo = (d) => [...series].reverse().find((s) => d[s.clave] > 0)?.clave;
  const forma = (clave) => function Segmento({ x, y, width, height, fill, payload }) {
    if (!height || height <= 0) return null;
    const alta = techo(payload) === clave;
    const h = Math.max(1, height - (alta ? 0 : 2));
    const top = y + (alta ? 0 : 2);
    const r = alta ? Math.min(4, h, width / 2) : 0;
    return <path fill={fill} d={`M${x},${top + h}V${top + r}Q${x},${top} ${x + r},${top}H${x + width - r}Q${x + width},${top} ${x + width},${top + r}V${top + h}Z`} />;
  };
  return (
    <figure role="group" aria-label={descripcion}>
      <Leyenda series={series} />
      <ResponsiveContainer width="100%" height={alto}>
        <BarChart data={datos} margin={{ top: 12, right: 8, left: 0, bottom: 0 }} accessibilityLayer>
          <CartesianGrid vertical={false} stroke="var(--aula-border)" />
          <XAxis dataKey={etiqueta} tick={EJE} tickLine={false} axisLine={{ stroke: 'var(--aula-border-strong)' }} interval="preserveStartEnd" />
          <YAxis tick={EJE} tickLine={false} axisLine={false} width={72} tickFormatter={formatoEje} />
          <Tooltip cursor={{ fill: 'rgba(8,46,134,.05)' }} content={<Detalle series={series} formato={formato} titulo={titulo} conTotal />} />
          {series.map((s) => <Bar key={s.clave} dataKey={s.clave} stackId="a" fill={s.color} maxBarSize={24} shape={forma(s.clave)} isAnimationActive={false} />)}
          {meta > 0 && <ReferenceLine y={meta} ifOverflow="extendDomain" stroke="var(--aula-text)" strokeWidth={1} label={{ value: `Meta ${formatoEje(meta)}`, position: 'insideTopRight', fontSize: 12, fill: 'var(--aula-muted)' }} />}
        </BarChart>
      </ResponsiveContainer>
    </figure>
  );
}

/** Líneas comparables en un mismo eje. Un valor null corta la línea (mes que aún no llega). */
export function Lineas({ datos, series, formato, formatoEje = formato, titulo, etiqueta, descripcion, alto = 260 }) {
  return (
    <figure role="group" aria-label={descripcion}>
      <Leyenda series={series} />
      <ResponsiveContainer width="100%" height={alto}>
        <LineChart data={datos} margin={{ top: 12, right: 16, left: 0, bottom: 0 }} accessibilityLayer>
          <CartesianGrid vertical={false} stroke="var(--aula-border)" />
          <XAxis dataKey={etiqueta} tick={EJE} tickLine={false} axisLine={{ stroke: 'var(--aula-border-strong)' }} interval="preserveStartEnd" />
          <YAxis tick={EJE} tickLine={false} axisLine={false} width={72} tickFormatter={formatoEje} />
          <Tooltip cursor={{ stroke: 'var(--aula-border-strong)' }} content={<Detalle series={series} formato={formato} titulo={titulo} />} />
          {series.map((s) => (
            <Line key={s.clave} dataKey={s.clave} stroke={s.color} strokeWidth={2} dot={{ r: 4, fill: s.color, stroke: '#fff', strokeWidth: 2 }} activeDot={{ r: 5, stroke: '#fff', strokeWidth: 2 }} connectNulls={false} isAnimationActive={false} />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </figure>
  );
}

/**
 * Lo que va y lo que se espera, en un mismo eje. `real` es la línea llena,
 * `medio` la punteada (aún no pasa) y `rango` [bajo, alto] la franja.
 */
export function LineaConPronostico({ datos, formato, formatoEje = formato, titulo, etiqueta, descripcion, meta = null, alto = 300 }) {
  const color = COLOR.certificados;
  const Punta = ({ active, payload }) => {
    const d = payload?.[0]?.payload;
    if (!active || !d) return null;
    const filas = [d.real != null && ['Vendido', formato(d.real)], d.real == null && d.medio != null && ['Lo más probable', formato(d.medio)], d.real == null && d.rango && ['Entre', `${formato(d.rango[0])} y ${formato(d.rango[1])}`], meta > 0 && ['Meta', formato(meta)]].filter(Boolean);
    return (
      <div className="rounded-[var(--aula-radius)] border border-[var(--aula-border)] bg-white px-3 py-2 text-sm shadow-[var(--aula-shadow-lg)]">
        <p className="font-semibold">{titulo(d)}</p>
        {filas.map(([a, b]) => <p key={a} className="mt-1 flex justify-between gap-6"><span className="text-[var(--aula-muted)]">{a}</span><span className="font-semibold tabular-nums">{b}</span></p>)}
      </div>
    );
  };
  return (
    <figure role="group" aria-label={descripcion}>
      <ul className="mb-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-[var(--aula-muted)]">
        <li className="inline-flex items-center gap-2"><span className="h-0.5 w-5" style={{ background: color }} aria-hidden="true" />Vendido</li>
        <li className="inline-flex items-center gap-2"><span className="w-5 border-t-2 border-dashed" style={{ borderColor: color }} aria-hidden="true" />Lo más probable</li>
        <li className="inline-flex items-center gap-2"><span className="h-3 w-5 rounded-sm" style={{ background: color, opacity: 0.14 }} aria-hidden="true" />8 de cada 10 veces cae aquí</li>
      </ul>
      <ResponsiveContainer width="100%" height={alto}>
        <ComposedChart data={datos} margin={{ top: 16, right: 16, left: 0, bottom: 0 }} accessibilityLayer>
          <CartesianGrid vertical={false} stroke="var(--aula-border)" />
          <XAxis dataKey={etiqueta} tick={EJE} tickLine={false} axisLine={{ stroke: 'var(--aula-border-strong)' }} interval="preserveStartEnd" minTickGap={24} />
          <YAxis tick={EJE} tickLine={false} axisLine={false} width={72} tickFormatter={formatoEje} />
          <Tooltip cursor={{ stroke: 'var(--aula-border-strong)' }} content={<Punta />} />
          <Area dataKey="rango" stroke="none" fill={color} fillOpacity={0.14} isAnimationActive={false} activeDot={false} connectNulls={false} />
          {meta > 0 && <ReferenceLine y={meta} ifOverflow="extendDomain" stroke="var(--aula-muted)" strokeWidth={1.5} strokeDasharray="6 4" label={{ value: `Meta ${formatoEje(meta)}`, position: 'insideTopLeft', fontSize: 12, fill: 'var(--aula-muted)' }} />}
          <Line dataKey="medio" stroke={color} strokeWidth={2} strokeDasharray="4 4" dot={false} activeDot={{ r: 4, stroke: '#fff', strokeWidth: 2 }} isAnimationActive={false} />
          <Line dataKey="real" stroke={color} strokeWidth={2} dot={false} activeDot={{ r: 5, stroke: '#fff', strokeWidth: 2 }} isAnimationActive={false} />
        </ComposedChart>
      </ResponsiveContainer>
    </figure>
  );
}

/** Un porcentaje con su margen: el punto es lo medido; la barra, lo que puede ser. */
export function ConMargen({ intervalo, max = 1, referencia = null, nombre = 'Conversión' }) {
  if (!intervalo) return <span className="text-[var(--aula-muted)]">—</span>;
  const x = (v) => `${Math.min(100, (v / max) * 100)}%`;
  const p = (v) => `${(v * 100).toLocaleString('es-CO', { maximumFractionDigits: v < 0.1 ? 1 : 0 })} %`;
  const texto = `${nombre}: ${p(intervalo.tasa)}, entre ${p(intervalo.min)} y ${p(intervalo.max)}`;
  return (
    <span className="inline-flex items-center gap-3" title={texto}>
      <span className="w-14 text-right font-semibold tabular-nums">{p(intervalo.tasa)}</span>
      <span className="relative h-4 w-28 shrink-0" role="img" aria-label={texto}>
        <span className="absolute inset-x-0 top-1/2 h-px bg-[var(--aula-border)]" />
        <span className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full" style={{ left: x(intervalo.min), width: `calc(${x(intervalo.max)} - ${x(intervalo.min)})`, background: COLOR.certificados, opacity: 0.3 }} />
        {referencia !== null && <span className="absolute inset-y-0 w-px bg-[var(--aula-muted)]" style={{ left: x(referencia) }} />}
        <span className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white" style={{ left: x(intervalo.tasa), background: COLOR.certificados }} />
      </span>
    </span>
  );
}

/** Días × franjas de 3 horas, un solo tono de claro a oscuro. `valores`: 56 números, lunes primero. */
export function MapaDeHoras({ valores, nombre, unidad }) {
  const max = Math.max(1, ...valores);
  const DIAS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
  const franja = (h) => `${h * 3}–${h * 3 + 3} h`;
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[460px] table-fixed border-separate border-spacing-[2px] text-xs">
        <caption className="sr-only">{nombre}</caption>
        <thead><tr><th className="w-20" scope="col"><span className="sr-only">Día</span></th>{Array.from({ length: 8 }, (_, h) => <th key={h} scope="col" className="pb-1 font-medium text-[var(--aula-muted)]">{franja(h)}</th>)}</tr></thead>
        <tbody>
          {DIAS.map((d, i) => (
            <tr key={d}>
              <th scope="row" className="pr-2 text-left font-medium text-[var(--aula-muted)]">{d}</th>
              {Array.from({ length: 8 }, (_, h) => {
                const v = valores[i * 8 + h];
                const f = v / max;
                return <td key={h} title={`${d}, ${franja(h)}: ${v} ${unidad}`} className="h-8 rounded-[8px] text-center font-semibold tabular-nums" style={{ background: v ? `color-mix(in srgb, #0D3A9E ${Math.round(12 + f * 88)}%, white)` : 'var(--aula-surface-muted)', color: f > 0.5 ? '#fff' : v ? 'var(--aula-text)' : 'var(--aula-muted)' }}>{v}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Barras horizontales con el valor escrito: listas ordenadas y embudos. */
export function BarrasHorizontales({ filas, color = COLOR.certificados, vacio = 'Sin datos en el periodo.' }) {
  const max = Math.max(0, ...filas.map((f) => f.valor));
  if (!filas.length || max === 0) return <p className="text-sm text-[var(--aula-muted)]">{vacio}</p>;
  return (
    <ul className="space-y-3">
      {filas.map((f) => (
        <li key={f.clave}>
          <div className="flex items-baseline justify-between gap-4 text-sm">
            <span className="min-w-0 break-words">{f.nombre}{f.nota && <span className="text-xs text-[var(--aula-muted)]"> · {f.nota}</span>}</span>
            <span className="shrink-0 font-semibold tabular-nums">{f.texto}</span>
          </div>
          <div className="mt-1 h-2.5"><div className="h-full rounded-r-[4px]" style={{ width: `${f.valor ? Math.max(1, (f.valor / max) * 100) : 0}%`, background: f.color || color }} /></div>
        </li>
      ))}
    </ul>
  );
}
