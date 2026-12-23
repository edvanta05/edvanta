/**
 * Embudo de ventas (/aula/admin/embudo): cada venta en conversación, en su
 * etapa, con lo que sigue. Al ganarla, el ingreso pasa solo a Finanzas.
 */
import { useState } from 'react';
import { AlarmClock, Handshake, Mail, MessageCircle, Plus, Trophy, Wallet } from 'lucide-react';
import { get, patch, post } from '../../api';
import { cop, dia, pct } from '../../formato';
import { useAsync } from '../../hooks';
import { Badge } from '../../ui/Badge';
import { Button } from '../../ui/Button';
import { Modal } from '../../ui/Dialog';
import { Select, TextArea, TextInput, errorsFrom } from '../../ui/Form';
import { PageHeader, StatCard } from '../../ui/Page';
import { EmptyState, ErrorState, LoadingBlock } from '../../ui/States';
import { Segmented } from '../../ui/Tabs';
import { useToast } from '../../ui/Toast';

const ABIERTAS = ['nueva', 'contactada', 'propuesta', 'negociacion'];
const SIGUIENTE = { nueva: ['contactada', 'Ya la contacté'], contactada: ['propuesta', 'Envié propuesta'], propuesta: ['negociacion', 'En negociación'] };
const whatsapp = (t) => { const d = String(t || '').replace(/\D/g, ''); return d ? `https://wa.me/${d.length === 10 ? `57${d}` : d}` : null; };

export default function Embudo() {
  const tablero = useAsync(({ signal }) => get('/admin/oportunidades', { signal }), []);
  const [vista, setVista] = useState('abiertas');
  const [abierta, setAbierta] = useState(null); // {} = nueva
  const t = tablero.data;
  const lista = (etapa) => t.items.filter((o) => o.etapa === etapa);
  return (
    <div>
      <PageHeader title="Embudo de ventas" description="Cada venta en conversación, con su próximo paso. Cuando la ganas, el ingreso aparece solo en Finanzas."
        actions={<Button icon={Plus} onClick={() => setAbierta({})}>Nueva oportunidad</Button>} />
      {tablero.error && <ErrorState error={tablero.error} onRetry={tablero.reload} />}
      {!t && tablero.loading && <LoadingBlock rows={5} />}
      {t && (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="En conversación" value={cop(t.cifras.valorAbierto)} icon={Wallet} tone="primary" hint={`${t.cifras.abiertas} ${t.cifras.abiertas === 1 ? 'oportunidad abierta' : 'oportunidades abiertas'}`} />
            <StatCard label="Por atender hoy" value={t.cifras.vencidas + t.cifras.paraHoy} icon={AlarmClock} tone={t.cifras.vencidas ? 'danger' : 'neutral'} hint={`Atrasadas: ${t.cifras.vencidas} · Sin próximo paso: ${t.cifras.sinAccion}`} />
            <StatCard label="Ganado en 90 días" value={cop(t.cifras.valorGanado)} icon={Trophy} tone="success" hint={`${t.cifras.ganadas} ${t.cifras.ganadas === 1 ? 'venta' : 'ventas'}`} />
            <StatCard label="Tasa de cierre" value={pct(t.cifras.cierre)} icon={Handshake} hint={`En 90 días: ganadas ${t.cifras.ganadas}, perdidas ${t.cifras.perdidas}`} />
          </div>
          <div className="mb-4"><Segmented label="Ver" value={vista} onChange={setVista} options={[{ value: 'abiertas', label: 'Abiertas' }, { value: 'cerradas', label: 'Cerradas' }]} /></div>
          {!t.items.length ? (
            <EmptyState icon={Handshake} title="Aún no hay oportunidades" description="Crea la primera, o entra a Solicitudes y usa «Pasar al embudo» en un pedido de la web." action={<Button icon={Plus} onClick={() => setAbierta({})}>Nueva oportunidad</Button>} />
          ) : (
            <div className={`grid items-start gap-4 md:grid-cols-2 ${vista === 'abiertas' ? 'xl:grid-cols-4' : ''}`}>
              {(vista === 'abiertas' ? ABIERTAS : ['ganada', 'perdida']).map((etapa) => (
                <section key={etapa} aria-label={t.etapas[etapa]} className="rounded-[var(--aula-radius-lg)] bg-[var(--aula-neutral-soft)] p-3">
                  <h2 className="flex items-baseline justify-between gap-2 px-1 pb-3 text-sm font-bold"><span>{t.etapas[etapa]} <span className="font-semibold text-[var(--aula-muted)]">{lista(etapa).length}</span></span><span className="font-semibold tabular-nums text-[var(--aula-muted)]">{cop(t.porEtapa.find((x) => x.etapa === etapa).valor)}</span></h2>
                  <ul className="space-y-3">
                    {lista(etapa).map((o) => <Tarjeta key={o.id} o={o} hoy={t.hoy} onAbrir={setAbierta} onCambio={tablero.reload} />)}
                    {!lista(etapa).length && <li className="rounded-[var(--aula-radius)] border border-dashed border-[var(--aula-border-strong)] px-3 py-5 text-center text-sm text-[var(--aula-muted)]">Nada aquí</li>}
                  </ul>
                </section>
              ))}
            </div>
          )}
          {abierta && <Ficha o={abierta} etapas={t.etapas} onClose={() => setAbierta(null)} onListo={tablero.reload} />}
        </>
      )}
    </div>
  );
}

function Tarjeta({ o, hoy, onAbrir, onCambio }) {
  const [ocupado, setOcupado] = useState(false);
  const toast = useToast();
  const cerrada = !ABIERTAS.includes(o.etapa);
  const vencida = o.siguienteFecha && o.siguienteFecha < hoy;
  const wa = whatsapp(o.telefono);
  const avanzar = async () => {
    setOcupado(true);
    try { await patch(`/admin/oportunidades/${o.id}`, { etapa: SIGUIENTE[o.etapa][0] }); onCambio(); }
    catch (err) { toast.error(err.message); } finally { setOcupado(false); }
  };
  return (
    <li className="rounded-[var(--aula-radius)] border border-[var(--aula-border)] bg-white p-4">
      <p className="text-xs font-semibold text-[var(--aula-secondary)]">{o.servicio}</p>
      <p className="mt-1 break-words font-bold">{o.institucion || o.nombre}</p>
      {o.institucion && <p className="text-sm text-[var(--aula-muted)]">{o.nombre}</p>}
      <p className="mt-2 font-semibold tabular-nums">{o.valor === null ? <span className="font-normal text-[var(--aula-muted)]">Sin valor todavía</span> : cop(o.valor)}</p>
      {!cerrada && (
        <p className={`mt-2 text-sm ${vencida ? 'text-[var(--aula-danger)]' : 'text-[var(--aula-muted)]'}`}>
          {o.siguienteFecha || o.siguienteAccion ? <>{o.siguienteAccion || 'Próximo paso'}{o.siguienteFecha && ` · ${o.siguienteFecha === hoy ? 'hoy' : dia(o.siguienteFecha)}`}{vencida && ' (atrasado)'}</> : 'Falta el próximo paso'}
        </p>
      )}
      {o.motivoPerdida && <p className="mt-2 text-sm text-[var(--aula-muted)]">{o.motivoPerdida}</p>}
      {o.etapa === 'ganada' && <div className="mt-2"><Badge tone="success">Ya está en Finanzas</Badge></div>}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {wa && <a href={wa} target="_blank" rel="noopener noreferrer" aria-label={`Escribir a ${o.nombre} por WhatsApp`} className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--aula-secondary-soft)] text-[var(--aula-secondary)]"><MessageCircle className="h-4 w-4" aria-hidden="true" /></a>}
        <a href={`mailto:${o.correo}`} aria-label={`Escribir a ${o.correo}`} className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--aula-primary-soft)] text-[var(--aula-primary)]"><Mail className="h-4 w-4" aria-hidden="true" /></a>
        {o.etapa !== 'ganada' && <Button size="sm" variant="ghost" onClick={() => onAbrir(o)}>Abrir</Button>}
        {SIGUIENTE[o.etapa] && <Button size="sm" variant="secondary" loading={ocupado} onClick={avanzar}>{SIGUIENTE[o.etapa][1]}</Button>}
      </div>
    </li>
  );
}

function Ficha({ o, etapas, onClose, onListo }) {
  const nueva = !o.id;
  const [v, setV] = useState({ nombre: '', correo: '', telefono: '', institucion: '', servicio: '', valor: '', siguienteAccion: '', siguienteFecha: '', nota: '', motivoPerdida: '', etapa: 'nueva', ...Object.fromEntries(Object.entries(o).map(([k, x]) => [k, x ?? ''])) });
  const [error, setError] = useState(null);
  const [guardando, setGuardando] = useState(false);
  const toast = useToast();
  const e = errorsFrom(error).fields;
  const campo = (k) => ({ value: v[k], error: e[k], onChange: (ev) => setV({ ...v, [k]: ev.target.value }) });
  const guardar = async (ev) => {
    ev.preventDefault();
    setGuardando(true); setError(null);
    const datos = Object.fromEntries(['nombre', 'correo', 'telefono', 'institucion', 'servicio', 'siguienteAccion', 'siguienteFecha', 'nota'].map((k) => [k, v[k] === '' ? null : v[k]]));
    datos.valor = v.valor === '' ? null : Number(v.valor);
    try {
      if (nueva) await post('/admin/oportunidades', datos);
      else await patch(`/admin/oportunidades/${o.id}`, { ...datos, etapa: v.etapa, motivoPerdida: v.motivoPerdida || null });
      toast.success(v.etapa === 'ganada' ? 'Venta ganada: ya suma en Finanzas.' : 'Guardado.');
      onListo(); onClose();
    } catch (err) { setError(err); setGuardando(false); }
  };
  return (
    <Modal open onClose={onClose} title={nueva ? 'Nueva oportunidad' : v.institucion || v.nombre} dismissable={!guardando} size="lg"
      footer={<><Button variant="ghost" onClick={onClose}>Cancelar</Button><Button type="submit" form="oportunidad" loading={guardando}>{v.etapa === 'ganada' ? 'Cerrar la venta' : 'Guardar'}</Button></>}>
      <form id="oportunidad" onSubmit={guardar} className="grid gap-4 sm:grid-cols-2">
        {!nueva && <Select label="Etapa" className="sm:col-span-2" options={Object.entries(etapas).map(([value, label]) => ({ value, label }))} {...campo('etapa')} hint={v.etapa === 'ganada' ? 'Se registra la venta por el valor de abajo. Después no se puede mover.' : undefined} />}
        {v.etapa === 'perdida' && <TextInput label="¿Por qué se perdió?" required maxLength={300} className="sm:col-span-2" {...campo('motivoPerdida')} />}
        <TextInput label="Qué se vende" required maxLength={160} placeholder="Capacitación en farmacovigilancia" {...campo('servicio')} />
        <TextInput label="Valor (COP)" type="number" min={v.etapa === 'ganada' ? 1 : 0} required={v.etapa === 'ganada'} {...campo('valor')} />
        <TextInput label="Nombre de la persona" required maxLength={160} {...campo('nombre')} />
        <TextInput label="Institución" maxLength={200} {...campo('institucion')} />
        <TextInput label="Correo" type="email" required {...campo('correo')} />
        <TextInput label="WhatsApp o teléfono" type="tel" maxLength={40} {...campo('telefono')} />
        {ABIERTAS.includes(v.etapa) && <TextInput label="Próximo paso" maxLength={200} placeholder="Llamar para confirmar la propuesta" {...campo('siguienteAccion')} />}
        {ABIERTAS.includes(v.etapa) && <TextInput label="Para cuándo" type="date" {...campo('siguienteFecha')} />}
        <TextArea label="Notas" rows={3} maxLength={2000} className="sm:col-span-2" {...campo('nota')} />
        {error && !error.field && <p role="alert" className="text-sm text-[var(--aula-danger)] sm:col-span-2">{error.message}</p>}
      </form>
    </Modal>
  );
}
