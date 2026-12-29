/** Superagentes de IA: qué hace cada uno, lanzarlos y seguir los trabajos con su consumo real. */
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Settings } from 'lucide-react';
import { fmtDateTime } from '../../aula/labels';
import { useTableState } from '../../aula/hooks';
import { Button } from '../../aula/ui/Button';
import { PageHeader } from '../../aula/ui/Page';
import { Alert, EmptyState, ErrorState, LoadingBlock } from '../../aula/ui/States';
import { DataTable, FilterSelect, Pagination } from '../../aula/ui/Table';
import { useStudioGet } from '../api';
import { useStudio } from '../contexto';
import { enMarcha, ESTADO_TRABAJO, FORMATO, usd } from '../ia/comun';
import Lanzar from '../ia/Lanzar';
import '../ia/ia.css';

const lista = (l) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} y ${l[l.length - 1]}`);

function Trabajos({ agentes }) {
  const { state, update } = useTableState({});
  const { data, error, loading, reload } = useStudioGet(`/ia/trabajos?page=${state.page || 1}&agente=${state.agente}`);
  const viva = data?.items.some(enMarcha);
  useEffect(() => { if (!viva) return undefined; const t = setInterval(() => { if (!document.hidden) reload(); }, 5000); return () => clearInterval(t); }, [viva, reload]);
  return (
    <section>
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3"><h2 className="text-lg font-bold">Trabajos</h2><FilterSelect label="Agente" value={state.agente} onChange={(v) => update({ agente: v })} options={agentes.filter((a) => !a.soloDeApoyo).map((a) => ({ value: a.id, label: a.nombre }))} /></div>
      <DataTable caption="Trabajos de los agentes" rows={data?.items} loading={loading && !data} error={error} onRetry={reload} rowHref={(t) => `/studio/ia/${t.id}`}
        empty={<EmptyState title="Todavía no hay trabajos" description="Elige un agente y su alcance. Verás el costo antes de lanzarlo." />}
        columns={[
          { key: 'agente', header: 'Trabajo', render: (t) => <><span className="block font-semibold">{t.agenteNombre}</span><span className="block max-w-md truncate text-xs text-[var(--aula-muted)]">{t.total === 1 ? t.primero : `${t.alcanceNombre}: ${t.total} contenidos`}</span></> },
          { key: 'estado', header: 'Estado', render: (t) => <span className="whitespace-nowrap">{ESTADO_TRABAJO[t.estado]}{enMarcha(t) && t.total > 1 ? ` ${t.total - t.pendiente - t.en_proceso} de ${t.total}` : ''}</span> },
          { key: 'propuesto', header: 'Por revisar', align: 'right', render: (t) => <span className={`tabular-nums ${t.propuesto ? 'font-bold text-[var(--studio-morado)]' : ''}`}>{t.propuesto}</span> },
          { key: 'costo', header: 'Costo real', align: 'right', render: (t) => <span className="whitespace-nowrap tabular-nums">{t.sinModelo ? 'Sin costo' : usd(t.costoUsd)}</span> },
          { key: 'creado', header: 'Lanzado', render: (t) => <span className="text-xs text-[var(--aula-muted)]">{fmtDateTime(t.creadoEn)}<br />{t.creadoPor}</span> },
        ]} />
      {data && <Pagination page={data.page} pages={data.pages} total={data.total} pageSize={data.pageSize} onPage={(p) => update({ page: p }, { resetPage: false })} />}
    </section>
  );
}

export default function Agentes() {
  const { puede } = useStudio();
  const { data: cat, error, reload } = useStudioGet('/ia/agentes');
  const [elegido, setElegido] = useState(null);
  if (error) return <ErrorState error={error} onRetry={reload} />;
  if (!cat) return <LoadingBlock rows={6} />;
  return (
    <>
      <PageHeader title="Superagentes IA" description="Cada agente entrega una propuesta. Nada entra a un borrador ni se publica sin que una persona lo apruebe." actions={puede('ia.ajustes') ? <Button variant="secondary" size="sm" icon={Settings} to="/studio/configuracion">Configuración</Button> : null} />
      {cat.simulado && <Alert tone="info" className="mb-5">Entorno de prueba: las respuestas no vienen de un modelo real.</Alert>}
      {!cat.configurada && <Alert tone="warning" className="mb-5" title="La inteligencia artificial no está configurada">Falta la clave de Anthropic en el servidor. Mientras tanto solo funciona «Citas Vancouver», que no la necesita.</Alert>}
      {!cat.encendida && <Alert tone="warning" className="mb-5">Los agentes están apagados en el servidor (STUDIO_IA=apagado). Los trabajos quedan en cola.</Alert>}
      <ul className="mb-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {cat.agentes.map((a) => (
          <li key={a.id} className="ia-agente">
            <h2 className="text-base font-bold">{a.nombre}</h2>
            <p className="flex-1 text-sm leading-relaxed text-[var(--aula-muted)]">{a.que}</p>
            <p className="text-xs text-[var(--aula-muted)]">Trabaja con {lista(a.formatos.map((f) => FORMATO[f]))}.</p>
            {!a.soloDeApoyo && <div><Button size="sm" variant="secondary" aria-label={`Usar el agente ${a.nombre}`} onClick={() => setElegido(a)}>Usar</Button></div>}
          </li>
        ))}
      </ul>
      <Trabajos agentes={cat.agentes} />
      <p className="mt-4 text-xs text-[var(--aula-muted)]">También puedes pedirlos dentro de cada contenido, en el panel «IA». <Link className="font-bold underline" to="/studio/clases">Ir a las clases</Link></p>
      {elegido && <Lanzar agente={elegido} catalogo={cat} onCerrar={() => setElegido(null)} />}
    </>
  );
}
