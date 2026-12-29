/** Tablero editorial: qué hay, qué espera a alguien y qué hay que arreglar. Cada número abre su lista. */
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useTableState } from '../../aula/hooks';
import { fmtDate, fmtDateTime, plural } from '../../aula/labels';
import { PageHeader } from '../../aula/ui/Page';
import { Button } from '../../aula/ui/Button';
import { EmptyState, ErrorState, LoadingBlock } from '../../aula/ui/States';
import { DataTable, FilterSelect, Pagination, SearchInput } from '../../aula/ui/Table';
import { useStudioGet } from '../api';
import { useStudio } from '../contexto';
import Estado from '../componentes/Estado';

const FLUJO = ['borrador', 'en_investigacion', 'pendiente_revision', 'en_revision_cientifica', 'en_revision_regulatoria', 'aprobado', 'programado', 'publicado', 'requiere_actualizacion', 'archivado'];
const FILTRO = { vencida: 'Con la revisión vencida', sinFuentes: 'Sin fuentes verificadas' };

/** Una cifra que lleva a su lista. En cero no invita a hacer clic. */
function Cifra({ n, nombre, a, tono }) {
  const cuerpo = <><span className={`text-2xl font-extrabold tabular-nums ${n && tono ? tono : ''}`}>{n.toLocaleString('es-CO')}</span><span className="text-sm text-[var(--aula-muted)]">{nombre}</span></>;
  const clase = 'flex min-w-0 flex-col gap-0.5 rounded-xl px-3 py-2.5';
  return n && a ? <Link to={a} className={`${clase} hover:bg-[var(--studio-suave)]`}>{cuerpo}</Link> : <div className={clase}>{cuerpo}</div>;
}
const Grupo = ({ titulo, children }) => <section className="rounded-2xl border border-[var(--aula-border)] bg-white p-4"><h2 className="mb-2 px-3 text-sm font-bold">{titulo}</h2>{children}</section>;

function Lista() {
  const { estados, tipos } = useStudio();
  const t = useTableState({ orden: 'reciente' });
  const { data, error, loading, reload } = useStudioGet(`/contenidos?${t.query({ pageSize: 20 })}`);
  const ref = useRef(null);
  const aviso = Object.keys(FILTRO).find((k) => t.state[k] === '1');
  const filtrado = t.state.estado || t.state.tipo || t.state.q || aviso;
  useEffect(() => { if (window.location.hash === '#contenidos') ref.current?.scrollIntoView({ block: 'start' }); }, [t.key]);
  return (
    <section id="contenidos" ref={ref} className="mt-8 scroll-mt-20">
      <h2 className="mb-3 text-lg font-bold">Contenidos en Studio</h2>
      <div className="mb-3 flex flex-wrap items-end gap-3">
        <SearchInput value={t.state.q} onChange={(q) => t.update({ q })} placeholder="Título o dirección" className="min-w-56 flex-1" />
        <FilterSelect label="Estado" value={t.state.estado} onChange={(estado) => t.update({ estado })} options={FLUJO.map((value) => ({ value, label: estados[value] }))} />
        <FilterSelect label="Tipo" value={t.state.tipo} onChange={(tipo) => t.update({ tipo })} options={Object.entries(tipos).map(([value, x]) => ({ value, label: x.plural }))} />
        <FilterSelect label="Por arreglar" value={aviso || ''} onChange={(v) => t.update({ vencida: '', sinFuentes: '', ...(v ? { [v]: '1' } : {}) })} options={Object.entries(FILTRO).map(([value, label]) => ({ value, label }))} />
        {filtrado && <Button size="sm" variant="ghost" onClick={() => t.update({ estado: '', tipo: '', q: '', vencida: '', sinFuentes: '' })}>Quitar filtros</Button>}
      </div>
      <DataTable caption="Contenidos" rows={data?.items} loading={loading} error={error} onRetry={reload} rowHref={(r) => `/studio/contenido/${r.id}`}
        empty={<EmptyState title={filtrado ? 'Ningún contenido con estos filtros' : 'Todavía no hay contenidos en Studio'} description={filtrado ? null : 'Abre una sección del menú para crear uno o traer lo que ya está en el sitio.'} />}
        columns={[
          { key: 'titulo', header: 'Título', render: (r) => <><span className="block font-semibold">{r.titulo}</span><span className="text-xs text-[var(--aula-muted)]">{[tipos[r.tipo]?.nombre, r.cursoTitulo].filter(Boolean).join(' · ')}</span></> },
          { key: 'estado', header: 'Estado', render: (r) => <Estado estado={r.estado} /> },
          { key: 'proximaRevision', header: 'Próxima revisión', render: (r) => (r.proximaRevision ? fmtDate(r.proximaRevision) : '—') },
          { key: 'actualizadoEn', header: 'Última edición', render: (r) => <><span className="block">{fmtDateTime(r.actualizadoEn)}</span><span className="text-xs text-[var(--aula-muted)]">{r.editadoPor}</span></> }]} />
      {data && <Pagination page={data.page} pages={data.pages} total={data.total} pageSize={data.pageSize} onPage={(page) => t.update({ page }, { resetPage: false })} />}
    </section>
  );
}

export default function Tablero() {
  const { estados, tipos, puede, cursos } = useStudio();
  const { data: d, error, loading, reload } = useStudioGet('/tablero');
  if (error) return <ErrorState error={error} onRetry={reload} />;
  if (loading && !d) return <LoadingBlock rows={6} label="Cargando el tablero" />;
  const lista = (q) => `/studio?${q}#contenidos`;
  const n = (e) => d.porEstado[e] || 0;
  const porTipo = Object.entries(tipos).map(([tipo, t]) => { const f = d.porTipo.filter((x) => x.tipo === tipo); return { tipo, nombre: t.plural, n: f.reduce((s, x) => s + x.n, 0), publicados: f.reduce((s, x) => s + x.publicados, 0) }; }).filter((x) => x.n);
  const rojo = 'text-[var(--aula-danger)]'; const ambar = 'text-[var(--aula-warning)]';
  return (
    <>
      <PageHeader title="Edvanta Studio" description={cursos ? 'Ves las clases de los cursos que tienes asignados.' : 'Lo que está en producción editorial y lo que necesita atención.'} />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Grupo titulo="Esperan a alguien">
          <div className="grid grid-cols-2 gap-1 sm:grid-cols-3">
            {['pendiente_revision', 'en_revision_cientifica', 'en_revision_regulatoria', 'aprobado', 'programado', 'requiere_actualizacion'].map((e) => <Cifra key={e} n={n(e)} nombre={e === 'aprobado' ? 'Aprobados, sin publicar' : estados[e]} a={lista(`estado=${e}`)} tono={e === 'requiere_actualizacion' ? ambar : 'text-[var(--studio-morado)]'} />)}
          </div>
        </Grupo>
        <Grupo titulo="Por arreglar">
          <div className="grid grid-cols-2 gap-1 sm:grid-cols-3">
            <Cifra n={d.avisos.revisionVencida} nombre="Con la revisión vencida" a={lista('vencida=1')} tono={ambar} />
            <Cifra n={d.avisos.sinFuentes} nombre="Sin fuentes verificadas" a={lista('sinFuentes=1')} tono={ambar} />
            <Cifra n={d.avisos.erroresDePublicacion} nombre="No se publicaron a su hora" a={lista('estado=programado')} tono={rojo} />
            <Cifra n={d.enlaces.rotos} nombre={`Enlaces rotos${d.enlaces.sinRevisar ? ` (${d.enlaces.sinRevisar} sin revisar)` : ''}`} a="/studio/seo" tono={rojo} />
            <Cifra n={d.referencias.pendiente || 0} nombre="Referencias por verificar" a="/studio/referencias?estado=pendiente" tono={ambar} />
            <Cifra n={(d.referencias.retractada || 0) + (d.referencias.no_encontrada || 0)} nombre="Referencias retractadas o no encontradas" a={`/studio/referencias?estado=${d.referencias.retractada ? 'retractada' : 'no_encontrada'}`} tono={rojo} />
          </div>
        </Grupo>
        <Grupo titulo="Contenido en Studio">
          {porTipo.length ? (
            <table className="w-full text-sm">
              <thead><tr className="text-left text-xs text-[var(--aula-muted)]"><th className="px-3 py-1.5 font-semibold">Tipo</th><th className="px-3 py-1.5 text-right font-semibold">Total</th><th className="px-3 py-1.5 text-right font-semibold">Publicados</th></tr></thead>
              <tbody>{porTipo.map((x) => <tr key={x.tipo} className="border-t border-[var(--aula-border)]"><td className="px-3 py-2"><Link className="font-semibold hover:text-[var(--studio-morado)] hover:underline" to={lista(`tipo=${x.tipo}`)}>{x.nombre}</Link></td><td className="px-3 py-2 text-right tabular-nums">{x.n}</td><td className="px-3 py-2 text-right tabular-nums">{x.publicados}</td></tr>)}</tbody>
            </table>
          ) : <p className="px-3 text-sm text-[var(--aula-muted)]">Nada todavía. Lo que abras o crees aparecerá aquí.</p>}
          <div className="mt-2 grid grid-cols-3 gap-1 border-t border-[var(--aula-border)] pt-2">
            <Cifra n={n('borrador') + n('en_investigacion')} nombre="En escritura" a={lista('estado=borrador,en_investigacion')} />
            <Cifra n={d.aula.cursosPublicados} nombre={`de ${plural(d.aula.cursos, 'curso')} publicados`} a="/studio/cursos" />
            <Cifra n={d.aula.clases} nombre="clases en el aula" a="/studio/clases" />
          </div>
        </Grupo>
        <Grupo titulo="Editado hace poco">
          {d.recientes.length ? (
            <ul>{d.recientes.map((r) => <li key={r.id} className="border-t border-[var(--aula-border)] first:border-0"><Link to={`/studio/contenido/${r.id}`} className="flex items-center justify-between gap-3 rounded-lg px-3 py-2 hover:bg-[var(--studio-suave)]"><span className="min-w-0"><span className="block truncate text-sm font-semibold">{r.titulo}</span><span className="text-xs text-[var(--aula-muted)]">{[tipos[r.tipo]?.nombre, r.editadoPor, fmtDateTime(r.actualizadoEn)].filter(Boolean).join(' · ')}</span></span><Estado estado={r.estado} /></Link></li>)}</ul>
          ) : <p className="px-3 text-sm text-[var(--aula-muted)]">Sin ediciones todavía.</p>}
        </Grupo>
      </div>
      {puede('ia.usar') && (d.ia.trabajosActivos > 0 || d.ia.propuestasPorRevisar > 0) && (
        <Link to="/studio/ia" className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-[var(--aula-border)] px-5 py-3 text-sm hover:border-[var(--studio-morado)]">
          <span><strong>{plural(d.ia.propuestasPorRevisar, 'propuesta')}</strong> de IA por revisar y {plural(d.ia.trabajosActivos, 'trabajo')} en curso{d.ia.gastoDelMesUsd ? `. Gasto del mes: US$ ${Number(d.ia.gastoDelMesUsd).toFixed(2)}` : ''}</span><ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
      )}
      <Lista />
    </>
  );
}
