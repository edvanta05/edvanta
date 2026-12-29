/** Configuración de la IA de Studio: modelo, precios, presupuesto y consumo real. */
import { useEffect, useState } from 'react';
import { Button } from '../../aula/ui/Button';
import { errorsFrom, Select, TextInput } from '../../aula/ui/Form';
import { Card, PageHeader, ProgressBar } from '../../aula/ui/Page';
import { Alert, ErrorState, LoadingBlock } from '../../aula/ui/States';
import { DataTable } from '../../aula/ui/Table';
import { useToast } from '../../aula/ui/Toast';
import { put, useStudioGet } from '../api';
import { miles, usd } from '../ia/comun';

const mesDe = (m) => { const [a, n] = m.split('-').map(Number); return new Date(a, n - 1, 15).toLocaleDateString('es-CO', { month: 'long', year: 'numeric' }); };
const numero = (v) => Number(String(v).replace(',', '.'));
const formulario = (d) => ({ modelo: d.modelo, presupuestoMensualUsd: String(d.presupuestoMensualUsd), topeTrabajoUsd: String(d.topeTrabajoUsd), concurrencia: String(d.concurrencia), precios: Object.fromEntries(d.modelos.map((m) => [m.id, { entrada: String(d.precios[m.id].entrada), salida: String(d.precios[m.id].salida) }])) });

export default function Configuracion() {
  const toast = useToast();
  const { data, error, reload, setData } = useStudioGet('/ia/ajustes');
  const [v, setV] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const [fallo, setFallo] = useState(null);
  useEffect(() => { if (data) setV((a) => a || formulario(data)); }, [data]);
  if (error) return <ErrorState error={error} onRetry={reload} />;
  if (!data || !v) return <LoadingBlock rows={6} />;
  const poner = (k) => (e) => { const x = e.target.value; setV((a) => ({ ...a, [k]: x })); };
  const precio = (id, k) => (e) => { const x = e.target.value; setV((a) => ({ ...a, precios: { ...a.precios, [id]: { ...a.precios[id], [k]: x } } })); };
  const { fields, general } = errorsFrom(fallo, ['modelo', 'presupuestoMensualUsd', 'topeTrabajoUsd', 'concurrencia', ...data.modelos.flatMap((m) => [`precios.${m.id}.entrada`, `precios.${m.id}.salida`])]);
  const guardar = async (e) => {
    e.preventDefault(); setOcupado(true); setFallo(null);
    try {
      const r = await put('/ia/ajustes', { modelo: v.modelo, presupuestoMensualUsd: numero(v.presupuestoMensualUsd), topeTrabajoUsd: numero(v.topeTrabajoUsd), concurrencia: numero(v.concurrencia), precios: Object.fromEntries(Object.entries(v.precios).map(([id, p]) => [id, { entrada: numero(p.entrada), salida: numero(p.salida) }])) });
      setData(r); setV(formulario(r)); toast.success('Configuración guardada.');
    } catch (err) { setFallo(err); } finally { setOcupado(false); }
  };
  const elegido = data.modelos.find((m) => m.id === v.modelo);
  return (
    <>
      <PageHeader title="Configuración" description="Inteligencia artificial de Edvanta Studio: qué modelo usa, cuánto puede gastar y cuánto ha gastado." />
      {data.simulado ? <Alert tone="info" className="mb-6">Entorno de prueba: hay un proveedor simulado. Las respuestas no vienen de un modelo real y el costo es ficticio.</Alert>
        : data.configurada ? <Alert tone="success" className="mb-6">La clave de Anthropic está configurada en el servidor. Por seguridad no se muestra aquí.</Alert>
          : <Alert tone="warning" className="mb-6" title="Falta la clave de Anthropic">Se agrega como ANTHROPIC_API_KEY en las variables del servidor, nunca desde esta pantalla. Sin ella solo funciona «Citas Vancouver».</Alert>}
      {!data.encendida && <Alert tone="warning" className="mb-6">Los agentes están apagados (STUDIO_IA=apagado): los trabajos quedan en cola.</Alert>}
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <form onSubmit={guardar} noValidate className="min-w-0">
          <Card title="Modelo y presupuesto">
            <div className="flex flex-col gap-5">
              {general && <Alert tone="danger">{general}</Alert>}
              <Select label="Modelo" value={v.modelo} error={fields.modelo} options={data.modelos.map((m) => ({ value: m.id, label: m.nombre }))} onChange={poner('modelo')} hint={elegido?.nota} />
              <div className="grid gap-4 sm:grid-cols-3">
                <TextInput label="Presupuesto mensual" inputMode="decimal" value={v.presupuestoMensualUsd} error={fields.presupuestoMensualUsd} onChange={poner('presupuestoMensualUsd')} hint="En dólares." />
                <TextInput label="Tope por trabajo" inputMode="decimal" value={v.topeTrabajoUsd} error={fields.topeTrabajoUsd} onChange={poner('topeTrabajoUsd')} hint="En dólares." />
                <TextInput label="Contenidos a la vez" inputMode="numeric" value={v.concurrencia} error={fields.concurrencia} onChange={poner('concurrencia')} hint="De 1 a 6." />
              </div>
              <fieldset>
                <legend className="text-sm font-semibold">Precio por millón de tokens (USD)</legend>
                <p className="mb-3 mt-1 text-xs leading-relaxed text-[var(--aula-muted)]">Con esto se calcula el gasto. Actualízalo si Anthropic cambia sus tarifas; la factura real está en su consola.</p>
                <div className="flex flex-col gap-3">
                  {data.modelos.map((m) => (
                    <div key={m.id} className="grid grid-cols-2 items-end gap-3 sm:grid-cols-[minmax(0,1fr)_8rem_8rem]">
                      <p className="col-span-2 text-sm font-medium sm:col-span-1 sm:pb-3">{m.nombre}</p>
                      <TextInput label="Entrada" aria-label={`Entrada, ${m.nombre}`} inputMode="decimal" value={v.precios[m.id].entrada} error={fields[`precios.${m.id}.entrada`]} onChange={precio(m.id, 'entrada')} />
                      <TextInput label="Salida" aria-label={`Salida, ${m.nombre}`} inputMode="decimal" value={v.precios[m.id].salida} error={fields[`precios.${m.id}.salida`]} onChange={precio(m.id, 'salida')} />
                    </div>
                  ))}
                </div>
              </fieldset>
              <div><Button type="submit" loading={ocupado}>Guardar</Button></div>
            </div>
          </Card>
        </form>
          <Card title="Este mes">
            <p className="mb-2 text-sm"><strong className="text-lg tabular-nums">{usd(data.gastoDelMesUsd)}</strong> de {usd(data.presupuestoMensualUsd)}</p>
            <ProgressBar value={data.presupuestoMensualUsd ? (data.gastoDelMesUsd / data.presupuestoMensualUsd) * 100 : 100} label="Presupuesto usado" />
            <p className="mt-2 text-xs text-[var(--aula-muted)]">Al llegar al presupuesto, los trabajos se detienen. Se reinicia el primer día del mes.</p>
          </Card>
      </div>
          <section className="mt-8">
            <h2 className="mb-3 text-base font-bold">Consumo de los últimos seis meses</h2>
            <DataTable caption="Consumo por mes, agente y modelo" rows={data.consumo.map((c, i) => ({ ...c, id: i }))} empty={<p className="text-sm text-[var(--aula-muted)]">Todavía no hay consumo.</p>}
              columns={[
                { key: 'mes', header: 'Mes', render: (c) => <span className="whitespace-nowrap">{mesDe(c.mes)}</span> },
                { key: 'agente', header: 'Agente', render: (c) => <><span className="block">{c.agente}</span><span className="block text-xs text-[var(--aula-muted)]">{c.modelo}</span></> },
                { key: 'llamadas', header: 'Peticiones', align: 'right', render: (c) => <span className="tabular-nums">{miles(c.llamadas)}</span> },
                { key: 'tokens', header: 'Tokens', align: 'right', render: (c) => <span className="whitespace-nowrap text-xs tabular-nums">{miles(c.entrada)} / {miles(c.salida)}</span> },
                { key: 'usd', header: 'Costo', align: 'right', render: (c) => <span className="whitespace-nowrap font-semibold tabular-nums">{usd(c.usd)}</span> },
              ]} />
          </section>
    </>
  );
}
