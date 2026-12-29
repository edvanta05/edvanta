/** Un trabajo de IA: progreso en vivo, costo real y la revisión de cada propuesta. */
import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { fmtDateTime } from '../../aula/labels';
import { useTableState } from '../../aula/hooks';
import { Button } from '../../aula/ui/Button';
import { ConfirmDialog, Modal } from '../../aula/ui/Dialog';
import { Checkbox, TextInput } from '../../aula/ui/Form';
import { PageHeader, ProgressBar } from '../../aula/ui/Page';
import { Alert, EmptyState, ErrorState, LoadingBlock } from '../../aula/ui/States';
import { FilterSelect, Pagination } from '../../aula/ui/Table';
import { useToast } from '../../aula/ui/Toast';
import { post, useStudioGet } from '../api';
import { useStudio } from '../contexto';
import { CitasProvider } from '../editor/citas';
import { enMarcha, ESTADO_ITEM, ESTADO_TRABAJO, miles, usd } from '../ia/comun';
import Propuesta from '../ia/Propuesta';

const CON_DETALLE = ['propuesto', 'sin_cambios', 'aplicado', 'rechazado'];

function Item({ i, abierto, onAbrir, onResuelto }) {
  const caja = useRef(null);
  useEffect(() => { if (abierto) caja.current?.scrollIntoView({ block: 'nearest' }); }, [abierto]);
  const detalle = CON_DETALLE.includes(i.estado);
  const resumen = [i.curso, i.cambios > 0 && `${i.cambios} ${i.cambios === 1 ? 'cambio' : 'cambios'}`, i.senalados > 0 && `${i.senalados} por mirar con cuidado`, i.advertencias > 0 && `${i.advertencias} ${i.advertencias === 1 ? 'advertencia' : 'advertencias'}`].filter(Boolean).join(' · ');
  return (
    <li ref={caja} className="border-b border-[var(--aula-border)] last:border-0">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3">
        <div className="min-w-0 flex-1 basis-60">
          {detalle ? <button type="button" aria-expanded={abierto} onClick={onAbrir} className="block max-w-full break-words text-left text-sm font-bold hover:text-[var(--studio-morado)]">{i.titulo}</button> : <p className="break-words text-sm font-bold">{i.titulo}</p>}
          <p className="break-words text-xs text-[var(--aula-muted)]">{resumen}</p>
          {i.error && <p className="mt-0.5 text-xs font-semibold text-[var(--aula-danger)]">{i.error}{i.estado === 'pendiente' && i.noAntes ? ` Se reintenta después de ${fmtDateTime(i.noAntes)}.` : ''}</p>}
        </div>
        <span className={`whitespace-nowrap text-xs font-bold ${i.estado === 'propuesto' ? 'text-[var(--studio-morado)]' : i.estado === 'error' ? 'text-[var(--aula-danger)]' : i.estado === 'aplicado' ? 'text-[var(--studio-verde)]' : 'text-[var(--aula-muted)]'}`}>{ESTADO_ITEM[i.estado]}</span>
        {detalle && <Button size="sm" variant={i.estado === 'propuesto' && !abierto ? 'secondary' : 'ghost'} onClick={onAbrir} aria-label={`${abierto ? 'Cerrar' : i.estado === 'propuesto' ? 'Revisar' : 'Ver'}: ${i.titulo}`}>{abierto ? 'Cerrar' : i.estado === 'propuesto' ? 'Revisar' : 'Ver'}</Button>}
      </div>
      {abierto && detalle && (
        <div className="pb-6">
          <Propuesta id={i.id} onResuelto={onResuelto} envolver={(item, vista) => (
            <CitasProvider ids={item.citas}>
              <p className="mb-4"><Link to={`/studio/contenido/${item.contenido.id}`} className="inline-flex items-center gap-1 text-sm font-bold text-[var(--studio-morado)] hover:underline">Abrir en el editor<ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /></Link></p>
              {vista}
            </CitasProvider>
          )} />
        </div>
      )}
    </li>
  );
}

function Lote({ trabajo, accion, onCerrar, onListo }) {
  const [senalados, setSenalados] = useState(false);
  const [estado, setEstado] = useState(null); // cuentas acumuladas
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState(null);
  const vivo = useRef(true);
  useEffect(() => { vivo.current = true; return () => { vivo.current = false; }; }, []);
  const correr = async () => {
    setOcupado(true); setError(null);
    const total = { aplicados: 0, rechazados: 0, senalados: 0, cambiados: 0, fallidos: 0 }; let despuesDe = 0;
    try {
      for (;;) {
        const r = await post(`/ia/trabajos/${trabajo.id}/resolver`, { accion, incluirSenalados: senalados, despuesDe });
        Object.keys(total).forEach((k) => { total[k] += r[k]; }); despuesDe = r.despuesDe;
        if (!vivo.current) return;
        setEstado({ ...total });
        if (!r.hayMas) break;
      }
    } catch (e) { setError(e.message); } finally { if (vivo.current) setOcupado(false); onListo(); }
  };
  const aprobar = accion === 'aprobar';
  return (
    <Modal open size="md" dismissable={!ocupado} onClose={onCerrar} title={aprobar ? 'Aprobar las propuestas del trabajo' : 'Rechazar las propuestas del trabajo'} description={aprobar ? 'Todos sus cambios pasan a los borradores, con una versión en cada uno. Nada se publica.' : 'Los borradores quedan como están.'}
      footer={estado && !ocupado ? <Button onClick={onCerrar}>Listo</Button> : <><Button variant="ghost" disabled={ocupado} onClick={onCerrar}>Cancelar</Button><Button variant={aprobar ? 'primary' : 'danger'} loading={ocupado} onClick={correr}>{aprobar ? 'Aprobar' : 'Rechazar'} {trabajo.propuesto}</Button></>}>
      {aprobar && !estado && <Checkbox checked={senalados} onChange={(e) => setSenalados(e.target.checked)} label="Incluir también los que cambian cifras, normas o advertencias" description="Si no la marcas, quedan por revisar uno a uno." />}
      <div aria-live="polite" className="text-sm leading-relaxed">
        {estado && <ul className="flex flex-col gap-1">
          {estado.aplicados > 0 && <li>{estado.aplicados} aplicadas a su borrador.</li>}{estado.rechazados > 0 && <li>{estado.rechazados} rechazadas.</li>}
          {estado.senalados > 0 && <li>{estado.senalados} quedan por revisar: cambian cifras, normas o advertencias.</li>}
          {estado.cambiados > 0 && <li>{estado.cambiados} no se aplicaron porque su borrador cambió. Ábrelas para confirmar.</li>}
          {estado.fallidos > 0 && <li>{estado.fallidos} no se pudieron aplicar. Ábrelas para ver el motivo.</li>}
        </ul>}
      </div>
      {error && <Alert tone="danger" className="mt-3">{error}</Alert>}
    </Modal>
  );
}

export default function Trabajo() {
  const { id } = useParams();
  const { puede } = useStudio();
  const toast = useToast();
  const { state, update } = useTableState({});
  const { data: t, error, reload } = useStudioGet(`/ia/trabajos/${id}`);
  const { data: items, error: errorItems, reload: releer } = useStudioGet(`/ia/trabajos/${id}/items?estado=${state.estado}&page=${state.page || 1}`);
  const [abierto, setAbierto] = useState(null);
  const [cancelar, setCancelar] = useState(false);
  const [lote, setLote] = useState(null);
  const [reanudar, setReanudar] = useState(false);
  const [tope, setTope] = useState('');
  const vivo = enMarcha(t);
  const refrescar = () => { reload(); releer(); };
  useEffect(() => { if (!vivo) return undefined; const x = setInterval(() => { if (!document.hidden) { reload(); releer(); } }, 3000); return () => clearInterval(x); }, [vivo, reload, releer]);
  // Con un solo contenido, la propuesta se abre sola.
  useEffect(() => { if (t?.total === 1 && items?.items[0] && CON_DETALLE.includes(items.items[0].estado)) setAbierto((a) => a ?? items.items[0].id); }, [t?.total, items]);
  if (error && !t) return <ErrorState error={error} onRetry={reload} />;
  if (!t) return <LoadingBlock rows={6} />;
  const hechos = t.total - t.pendiente - t.en_proceso;
  const reintentable = t.estado === 'detenido_presupuesto' || (t.estado === 'completado' && t.error > 0);
  const cuentas = Object.entries(ESTADO_ITEM).filter(([k]) => t[k] > 0);
  return (
    <>
      <PageHeader back={{ to: '/studio/ia', label: 'Superagentes IA' }} title={t.agenteNombre} description={`${t.total === 1 ? t.primero : `${t.alcanceNombre}: ${miles(t.total)} contenidos`} · ${t.creadoPor ? `${t.creadoPor}, ` : ''}${fmtDateTime(t.creadoEn)}`}
        actions={(
          <>
            {(vivo || t.estado === 'detenido_presupuesto') && <Button variant="secondary" size="sm" onClick={() => setCancelar(true)}>Cancelar</Button>}
            {reintentable && <Button size="sm" variant={t.propuesto ? 'secondary' : 'primary'} onClick={() => { setTope(String(t.topeUsd)); setReanudar(true); }}>{t.estado === 'detenido_presupuesto' ? 'Continuar' : `Reintentar ${t.error}`}</Button>}
            {t.propuesto > 1 && puede('contenido.editar') && <><Button size="sm" variant="secondary" onClick={() => setLote('rechazar')}>Rechazar todas</Button><Button size="sm" onClick={() => setLote('aprobar')}>Aprobar todas</Button></>}
          </>
        )} />
      {t.aviso && <Alert tone="warning" className="mb-5">{t.aviso}</Alert>}
      {t.instruccion && <p className="mb-5 whitespace-pre-line border-l-2 border-[var(--aula-border-strong)] pl-3 text-sm"><span className="font-bold">Instrucción:</span> {t.instruccion}</p>}
      <section className="mb-7" aria-label="Progreso">
        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2 text-sm"><p role="status" className="font-bold">{ESTADO_TRABAJO[t.estado]}: {miles(hechos)} de {miles(t.total)}</p><p className="tabular-nums text-[var(--aula-muted)]">{t.sinModelo ? 'Sin costo' : `${usd(t.costoUsd)} de un tope de ${usd(t.topeUsd)} · ${miles(t.tokensEntrada)} tokens de entrada, ${miles(t.tokensSalida)} de salida`}</p></div>
        <ProgressBar value={(hechos / t.total) * 100} label="Contenidos procesados" />
        {t.total > 1 && <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--aula-muted)]">{cuentas.map(([k, n]) => <span key={k}>{n}: <strong className="tabular-nums text-[var(--aula-text)]">{t[k]}</strong></span>)}</p>}
      </section>
      <section>
        {t.total > 1 && <div className="mb-2 flex flex-wrap items-end justify-between gap-3"><h2 className="text-lg font-bold">Contenidos</h2><FilterSelect label="Estado" value={state.estado} onChange={(v) => { setAbierto(null); update({ estado: v }); }} options={cuentas.map(([k, n]) => ({ value: k, label: `${n} (${t[k]})` }))} /></div>}
        {errorItems ? <ErrorState error={errorItems} onRetry={releer} /> : !items ? <LoadingBlock rows={4} /> : items.items.length ? <ul>{items.items.map((i) => <Item key={i.id} i={i} abierto={abierto === i.id} onAbrir={() => setAbierto((a) => (a === i.id ? 0 : i.id))} onResuelto={refrescar} />)}</ul> : <EmptyState title="Ningún contenido en ese estado" />}
        {items && items.pages > 1 && <Pagination page={items.page} pages={items.pages} total={items.total} pageSize={items.pageSize} onPage={(p) => update({ page: p }, { resetPage: false })} />}
      </section>
      <ConfirmDialog open={cancelar} onClose={() => setCancelar(false)} title="¿Cancelar el trabajo?" description="Lo que está en cola no se procesa. Las propuestas que ya llegaron se conservan y se pueden revisar." confirmLabel="Cancelar el trabajo" tone="danger" onConfirm={async () => { await post(`/ia/trabajos/${id}/cancelar`); toast.success('Trabajo cancelado.'); refrescar(); }} />
      <ConfirmDialog open={reanudar} onClose={() => setReanudar(false)} title={t.estado === 'detenido_presupuesto' ? 'Continuar el trabajo' : 'Reintentar lo que falló'} description={`Quedan ${t.pendiente + t.error} contenidos.`} confirmLabel="Continuar" onConfirm={async () => { await post(`/ia/trabajos/${id}/reanudar`, t.sinModelo ? {} : { topeUsd: Number(String(tope).replace(',', '.')) }); refrescar(); }}>
        {!t.sinModelo && <TextInput label="Tope de gasto (USD)" inputMode="decimal" value={tope} onChange={(e) => setTope(e.target.value)} hint={`Lleva gastados ${usd(t.costoUsd)}.`} />}
      </ConfirmDialog>
      {lote && <Lote trabajo={t} accion={lote} onCerrar={() => setLote(null)} onListo={refrescar} />}
    </>
  );
}
