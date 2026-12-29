/** Lanzar un agente: alcance, instrucción, vista previa con costo y confirmación. */
import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../aula/ui/Button';
import { Modal } from '../../aula/ui/Dialog';
import { Checkbox, TextArea, TextInput } from '../../aula/ui/Form';
import { Alert } from '../../aula/ui/States';
import { post } from '../api';
import { miles, usd } from './comun';
import ElegirAlcance from './ElegirAlcance';

const Dato = ({ t, children }) => <div className="flex flex-wrap justify-between gap-x-4 border-b border-[var(--aula-border)] py-2 text-sm last:border-0"><dt className="text-[var(--aula-muted)]">{t}</dt><dd className="font-semibold tabular-nums">{children}</dd></div>;

export default function Lanzar({ agente, catalogo, onCerrar }) {
  const ir = useNavigate();
  const [alcance, setAlcance] = useState(null);
  const [instruccion, setInstruccion] = useState('');
  const [supervisar, setSupervisar] = useState(false);
  const [previa, setPrevia] = useState(null);
  const [tope, setTope] = useState('');
  const [ocupado, setOcupado] = useState(null);
  const [error, setError] = useState(null);
  const resumen = useRef(null);
  useEffect(() => { if (previa) resumen.current?.scrollIntoView({ block: 'nearest' }); }, [previa]);
  const elegir = useCallback((a) => setAlcance(a), []);
  // Cualquier cambio invalida la vista previa: lo confirmado es lo que se vio.
  useEffect(() => { setPrevia(null); setError(null); }, [alcance, supervisar]);
  const ver = async () => {
    setOcupado('ver'); setError(null);
    try { const r = await post('/ia/vista-previa', { agente: agente.id, alcance, supervisar }); setPrevia(r); setTope(String(r.topeSugeridoUsd)); } catch (e) { setError(e.message); } finally { setOcupado(null); }
  };
  const lanzar = async () => {
    setOcupado('lanzar'); setError(null);
    try {
      const r = await post('/ia/trabajos', { agente: agente.id, alcance, supervisar, instruccion, confirmado: previa.total, ...(previa.sinModelo ? {} : { topeUsd: Number(String(tope).replace(',', '.')) }) });
      ir(`/studio/ia/${r.id}`);
    } catch (e) { setError(e.message); setOcupado(null); if (e.code === 'alcance_cambio') setPrevia(null); }
  };
  const sinClave = !agente.sinModelo && !catalogo.configurada;
  return (
    <Modal open size="lg" onClose={onCerrar} title={agente.nombre} description={agente.que}
      footer={(
        <>
          <Button variant="ghost" onClick={onCerrar}>Cancelar</Button>
          {previa?.total ? <Button loading={ocupado === 'lanzar'} disabled={sinClave || Boolean(ocupado)} onClick={lanzar}>{`Lanzar sobre ${miles(previa.total)} ${previa.total === 1 ? 'contenido' : 'contenidos'}`}</Button>
            : <Button loading={ocupado === 'ver'} disabled={!alcance || Boolean(ocupado)} onClick={ver}>Ver alcance y costo</Button>}
        </>
      )}>
      <div className="flex flex-col gap-5">
        {sinClave && <Alert tone="warning">La inteligencia artificial no está configurada en este servidor. Puedes ver el alcance y el costo, pero no lanzarla.</Alert>}
        <ElegirAlcance agente={agente} categorias={catalogo.categorias} onAlcance={elegir} />
        {!agente.sinModelo && <TextArea label="Instrucción (opcional)" rows={3} maxLength={2000} value={instruccion} onChange={(e) => setInstruccion(e.target.value)} hint="No escribas nombres, correos ni datos de pacientes o estudiantes." />}
        {!agente.sinModelo && agente.produce !== 'bloques' && <Checkbox label="Revisar con el Supervisor" description="Un segundo agente lee cada propuesta y advierte lo que cambia de sentido. Cuesta un poco más." checked={supervisar} onChange={(e) => setSupervisar(e.target.checked)} />}
        {previa && (
          <section ref={resumen} aria-live="polite" className="rounded-[var(--aula-radius)] border border-[var(--aula-border)] px-4 py-3">
            <h3 className="mb-1 text-sm font-bold">Antes de lanzar</h3>
            <dl>
              <Dato t="Contenidos">{miles(previa.total)}</Dato>
              {previa.sinAbrir > 0 && <Dato t="Clases que se abrirán en Studio">{miles(previa.sinAbrir)}</Dato>}
              {previa.sinModelo ? <Dato t="Costo">Sin costo</Dato> : <><Dato t="Costo aproximado">{usd(previa.estimadoUsd)}</Dato><Dato t="Tokens aproximados">{miles(previa.tokensEntrada)} de entrada, {miles(previa.tokensSalida)} de salida</Dato><Dato t="Gastado este mes">{usd(previa.gastoDelMesUsd)} de {usd(previa.presupuestoMensualUsd)}</Dato></>}
            </dl>
            {previa.omitidos.map((o) => <p key={o.motivo} className="mt-1 text-xs text-[var(--aula-muted)]">Se omiten {miles(o.n)}: {o.motivo.replace(/^./, (c) => c.toLowerCase())}.</p>)}
            {previa.total === 0 && <p className="mt-1 text-sm font-semibold">No hay nada para procesar con ese alcance.</p>}
            {previa.muestra.length > 0 && <details className="mt-2 text-sm"><summary className="cursor-pointer text-xs font-bold text-[var(--aula-muted)]">Ver {previa.muestra.length === previa.total ? 'los contenidos' : 'los primeros'}</summary><ul className="mt-1 list-disc pl-5">{previa.muestra.map((m, i) => <li key={i} className="break-words">{m.titulo}{m.curso ? <span className="text-[var(--aula-muted)]"> · {m.curso}</span> : null}</li>)}</ul></details>}
            {!previa.sinModelo && previa.total > 0 && <TextInput className="mt-3 max-w-xs" label="Tope de gasto (USD)" inputMode="decimal" value={tope} onChange={(e) => setTope(e.target.value)} hint={`Al llegar ahí se detiene. Máximo ${usd(previa.topeTrabajoUsd)}.`} />}
          </section>
        )}
        {error && <Alert tone="danger">{error}</Alert>}
      </div>
    </Modal>
  );
}
