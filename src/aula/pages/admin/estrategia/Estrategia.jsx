/**
 * Estrategia comercial (/aula/admin/estrategia): qué hacer, cómo va a cerrar
 * el mes, qué clientes hay, qué campaña vende y qué prueba ganó.
 * Los cálculos están en api/lib/aula/estrategia; ver docs/ESTRATEGIA-COMERCIAL.md.
 * Este panel propone: no envía correos, no cambia precios ni publica nada.
 */
import { Suspense, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { BookOpen, Check, Clock3, Download, FlaskConical, ListChecks, Mail, Megaphone, RotateCcw, SlidersHorizontal, TrendingUp, UsersRound, X } from 'lucide-react';
import { downloadFrom, get, post } from '../../../api';
import { bogotaDia, copCorto, dia, hoyBogota } from '../../../formato';
import { useAsync } from '../../../hooks';
import { Badge } from '../../../ui/Badge';
import { Button } from '../../../ui/Button';
import { Card, PageHeader } from '../../../ui/Page';
import { EmptyState, ErrorState, LoadingBlock } from '../../../ui/States';
import { TabNav } from '../../../ui/Tabs';
import { useToast } from '../../../ui/Toast';

export const BASE = '/aula/admin/estrategia';

export default function EstrategiaLayout() {
  const toast = useToast();
  const [bajando, setBajando] = useState(false);
  const excel = async () => {
    setBajando(true);
    try { await downloadFrom('/admin/estrategia/excel', `edvanta-estrategia-${hoyBogota()}.xlsx`); toast.success('Informe descargado.'); }
    catch (err) { toast.error(err.message); } finally { setBajando(false); }
  };
  return (
    <div>
      <PageHeader
        eyebrow="Ventas" title="Estrategia comercial"
        description="Qué hacer ahora para vender más, y con qué datos se decide."
        actions={<Button variant="secondary" icon={Download} loading={bajando} onClick={excel}>Informe en Excel</Button>}
      />
      <TabNav
        label="Secciones de estrategia"
        items={[
          { to: BASE, label: 'Qué hacer', icon: ListChecks, end: true },
          { to: `${BASE}/pronostico`, label: 'Pronóstico', icon: TrendingUp },
          { to: `${BASE}/clientes`, label: 'Clientes', icon: UsersRound },
          { to: `${BASE}/campanas`, label: 'Campañas', icon: Megaphone },
          { to: `${BASE}/cursos`, label: 'Cursos', icon: BookOpen },
          { to: `${BASE}/correos`, label: 'Correos', icon: Mail },
          { to: `${BASE}/experimentos`, label: 'Pruebas A/B', icon: FlaskConical },
          { to: `${BASE}/simulador`, label: 'Simulador', icon: SlidersHorizontal },
        ]}
      />
      <div className="mt-6"><Suspense fallback={<LoadingBlock rows={5} label="Cargando" />}><Outlet /></Suspense></div>
    </div>
  );
}

const TIPO = { venta: ['Venta cerca', 'success'], alerta: ['Revisar', 'danger'], oportunidad: ['Oportunidad', 'info'], mejora: ['Mejora', 'accent'], medicion: ['Medición', 'neutral'] };
const ESTADO = { hecha: 'Hecha', pospuesta: 'Pospuesta', descartada: 'Descartada' };

export function QueHacer() {
  const toast = useToast();
  const consulta = useAsync(({ signal }) => get('/admin/estrategia/acciones', { signal }), []);
  const [ocupada, setOcupada] = useState(null);
  const d = consulta.data;
  if (consulta.error) return <ErrorState error={consulta.error} onRetry={consulta.reload} />;
  if (!d) return <LoadingBlock rows={5} label="Calculando" />;
  const marcar = async (a, estado) => {
    setOcupada(a.clave);
    try { await post('/admin/estrategia/acciones', { clave: a.clave, estado, titulo: a.titulo }); await consulta.reload(); }
    catch (err) { toast.error(err.message); } finally { setOcupada(null); }
  };
  return (
    <div className="space-y-6">
      {!d.pendientes.length
        ? <EmptyState icon={Check} title="Nada pendiente" description="Cuando los datos señalen algo por hacer, aparece aquí." />
        : (
          <ol className="divide-y divide-[var(--aula-border)] rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-[var(--aula-surface)]">
            {d.pendientes.map((a) => (
              <li key={a.clave} className="grid gap-4 p-5 lg:grid-cols-[1fr_auto] lg:gap-8">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2"><Badge tone={TIPO[a.tipo][1]}>{TIPO[a.tipo][0]}</Badge><h2 className="text-base font-bold">{a.titulo}</h2></div>
                  <p className="mt-1.5 max-w-3xl text-sm leading-relaxed">{a.detalle}</p>
                  <p className="mt-1 max-w-3xl text-sm text-[var(--aula-muted)]">{a.evidencia}</p>
                  {a.valor > 0 && (
                    <details className="mt-2 text-sm">
                      <summary className="cursor-pointer font-semibold text-[var(--aula-success)]">Puede valer cerca de {copCorto(a.valor)}</summary>
                      <p className="mt-1 max-w-3xl text-[var(--aula-muted)]">Cómo se calcula: {a.comoSeCalcula} Es una estimación, no una promesa.</p>
                    </details>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-1 lg:flex-col lg:items-end">
                  <Button size="sm" to={a.ir}>{a.boton}</Button>
                  <div className="flex">
                    <Button size="sm" variant="ghost" icon={Check} disabled={ocupada === a.clave} onClick={() => marcar(a, 'hecha')} aria-label={`Marcar como hecha: ${a.titulo}`}>Hecha</Button>
                    <Button size="sm" variant="ghost" icon={Clock3} disabled={ocupada === a.clave} onClick={() => marcar(a, 'pospuesta')} aria-label={`Posponer 7 días: ${a.titulo}`}>7 días</Button>
                    <Button size="sm" variant="ghost" icon={X} disabled={ocupada === a.clave} onClick={() => marcar(a, 'descartada')} aria-label={`Descartar: ${a.titulo}`}>No aplica</Button>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        )}
      {d.guardadas.length > 0 && (
        <Card title="Atendidas" description="Si el motivo sigue ahí, vuelven a la lista en la fecha indicada.">
          <ul className="divide-y divide-[var(--aula-border)]">
            {d.guardadas.map((a) => (
              <li key={a.clave} className="flex flex-wrap items-center justify-between gap-3 py-2 text-sm">
                <span>{a.titulo} <span className="text-[var(--aula-muted)]">· {ESTADO[a.estado]} hasta el {dia(bogotaDia(a.hasta))}</span></span>
                <Button size="sm" variant="ghost" icon={RotateCcw} onClick={() => marcar(a, 'pendiente')}>Devolver</Button>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
