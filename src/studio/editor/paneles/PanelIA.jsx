/** Pedir algo a un agente sobre el contenido abierto, ver lo que propone y decidir. */
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { fmtDateTime } from '../../../aula/labels';
import { Button } from '../../../aula/ui/Button';
import { Checkbox, Select, TextArea } from '../../../aula/ui/Form';
import { Alert, ErrorState, LoadingBlock } from '../../../aula/ui/States';
import { post, useStudioGet } from '../../api';
import { useStudio } from '../../contexto';
import { ESTADO_ITEM, usd } from '../../ia/comun';
import Propuesta from '../../ia/Propuesta';

export default function PanelIA({ contenido, guardarYa, recargar, soloLectura: quieto }) {
  const { puede } = useStudio();
  // Quien solo maneja SEO no edita el texto, pero sí puede pedir y aplicar propuestas de SEO.
  const soloSeo = !puede('contenido.editar') && puede('seo.editar');
  const soloLectura = soloSeo ? contenido.estado === 'archivado' : quieto;
  const { data: cat, error, reload } = useStudioGet('/ia/agentes');
  const { data: lista, reload: releer } = useStudioGet(`/ia/contenidos/${contenido.id}`);
  const [agente, setAgente] = useState('');
  const [instruccion, setInstruccion] = useState('');
  const [supervisar, setSupervisar] = useState(false);
  const [previa, setPrevia] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const [fallo, setFallo] = useState(null);
  const [abierto, setAbierto] = useState(null);
  const esperado = useRef(null);
  const items = lista?.items || [];
  const viva = items.some((i) => ['pendiente', 'en_proceso'].includes(i.estado));

  // Sondeo moderado, y solo mientras hay algo en marcha y la pestaña se ve.
  useEffect(() => {
    if (!viva) return undefined;
    const t = setInterval(() => { if (!document.hidden) releer(); }, 3000);
    return () => clearInterval(t);
  }, [viva, releer]);
  useEffect(() => { const i = items.find((x) => x.trabajoId === esperado.current); if (i && ['propuesto', 'sin_cambios'].includes(i.estado)) { esperado.current = null; setAbierto(i.id); } }, [items]);
  const alcance = { clase: 'contenido', contenidoId: contenido.id };
  useEffect(() => {
    setPrevia(null); setFallo(null);
    if (!agente) return undefined;
    let vivo = true;
    post('/ia/vista-previa', { agente, alcance, supervisar }).then((r) => vivo && setPrevia(r)).catch((e) => vivo && setFallo(e.message));
    return () => { vivo = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [agente, supervisar, contenido.id, contenido.revision, viva]);

  if (error) return <ErrorState error={error} onRetry={reload} />;
  if (!cat) return <LoadingBlock rows={4} />;
  if (abierto) {
    return (
      <div>
        <button type="button" onClick={() => { setAbierto(null); releer(); }} className="mb-3 inline-flex items-center gap-1.5 text-sm font-bold text-[var(--aula-muted)] hover:text-[var(--studio-morado)]"><ArrowLeft className="h-4 w-4" aria-hidden="true" />Agentes</button>
        <Propuesta key={abierto} id={abierto} compacto soloLectura={soloLectura} antes={guardarYa} onResuelto={recargar} />
      </div>
    );
  }
  const utiles = cat.agentes.filter((a) => !a.soloDeApoyo && (!soloSeo || a.produce === 'seo') && a.formatos.includes(contenido.formato) && (!a.audiencias || a.audiencias.includes(contenido.audiencia)));
  const a = utiles.find((x) => x.id === agente);
  const sinClave = a && !a.sinModelo && !cat.configurada;
  const pedir = async () => {
    setOcupado(true); setFallo(null);
    try { await guardarYa(); const r = await post('/ia/trabajos', { agente, instruccion, supervisar, alcance }); esperado.current = r.id; setInstruccion(''); releer(); } catch (e) { setFallo(e.message); } finally { setOcupado(false); }
  };
  return (
    <div className="flex flex-col gap-4">
      {cat.simulado && <Alert tone="info">Entorno de prueba: las respuestas no vienen de un modelo real.</Alert>}
      {!soloLectura && (
        <>
          <Select label="Agente" value={agente} placeholder="Elige qué necesitas" options={utiles.map((x) => ({ value: x.id, label: x.nombre }))} onChange={(e) => setAgente(e.target.value)} hint={a?.que} />
          {a && !a.sinModelo && <TextArea label="Instrucción (opcional)" rows={3} maxLength={2000} value={instruccion} onChange={(e) => setInstruccion(e.target.value)} hint="No escribas nombres, correos ni datos de pacientes o estudiantes." />}
          {a && !a.sinModelo && a.produce !== 'bloques' && <Checkbox label="Revisar con el Supervisor" description="Un segundo agente advierte lo que cambia de sentido. Cuesta un poco más." checked={supervisar} onChange={(e) => setSupervisar(e.target.checked)} />}
          {sinClave && <Alert tone="warning">La inteligencia artificial no está configurada en este servidor. Falta la clave de Anthropic.</Alert>}
          {!cat.encendida && <Alert tone="warning">Los agentes están apagados en el servidor: lo que pidas quedará en cola.</Alert>}
          {a && <div className="flex flex-wrap items-center gap-3"><Button size="sm" loading={ocupado} disabled={sinClave || !previa?.total} onClick={pedir}>Pedir propuesta</Button>{previa && <span className="text-xs text-[var(--aula-muted)]">{previa.total ? (previa.sinModelo ? 'Sin costo' : `Costo aproximado: ${usd(previa.estimadoUsd)}`) : previa.omitidos[0]?.motivo}</span>}</div>}
          {fallo && <Alert tone="danger">{fallo}</Alert>}
        </>
      )}
      <section aria-live="polite">
        <h3 className="mb-1 text-sm font-bold">Propuestas</h3>
        {!items.length && <p className="text-sm text-[var(--aula-muted)]">Ningún agente ha trabajado en este contenido.</p>}
        <ul>
          {items.map((i) => (
            <li key={i.id} className="border-b border-[var(--aula-border)] py-2.5 last:border-0">
              <p className="flex flex-wrap items-baseline justify-between gap-2 text-sm"><span className="font-bold">{i.agenteNombre}</span><span className={`text-xs font-semibold ${i.estado === 'propuesto' ? 'text-[var(--studio-morado)]' : 'text-[var(--aula-muted)]'}`}>{ESTADO_ITEM[i.estado]}</span></p>
              <p className="text-xs text-[var(--aula-muted)]">{fmtDateTime(i.creadaEn)}{i.cambios ? ` · ${i.cambios} ${i.cambios === 1 ? 'cambio' : 'cambios'}` : ''}</p>
              {i.error && <p className="mt-0.5 text-xs font-semibold text-[var(--aula-danger)]">{i.error}</p>}
              {['propuesto', 'sin_cambios', 'aplicado', 'rechazado'].includes(i.estado) && <button type="button" className="mt-1 text-xs font-bold text-[var(--studio-morado)] hover:underline" onClick={() => setAbierto(i.id)}>{i.estado === 'propuesto' ? 'Revisar' : 'Ver'}</button>}
            </li>
          ))}
        </ul>
      </section>
      <Link to="/studio/ia" className="text-sm font-bold text-[var(--studio-morado)] hover:underline">Ver todos los agentes y trabajos</Link>
    </div>
  );
}
