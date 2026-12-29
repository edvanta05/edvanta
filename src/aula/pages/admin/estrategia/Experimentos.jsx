/** Pruebas A/B entre enlaces de una campaña, y la calculadora de cuánta gente se necesita. */
import { useState } from 'react';
import { FlaskConical, Plus, Trash2 } from 'lucide-react';
import { muestraPorVersion } from '../../../../../api/lib/aula/estrategia/nucleo.js';
import { get, post } from '../../../api';
import { entero } from '../../../formato';
import { useAsync } from '../../../hooks';
import { Badge } from '../../../ui/Badge';
import { Button, IconButton } from '../../../ui/Button';
import { ConfirmDialog, Modal } from '../../../ui/Dialog';
import { Select, TextInput, errorsFrom } from '../../../ui/Form';
import { ConMargen } from '../../../ui/Graficas';
import { Card, ProgressBar } from '../../../ui/Page';
import { Alert, EmptyState, ErrorState, LoadingBlock } from '../../../ui/States';
import { useToast } from '../../../ui/Toast';
import { Lista } from '../analitica/comun';
import { BASE } from './Estrategia';

const pct = (x) => `${(x * 100).toLocaleString('es-CO', { maximumFractionDigits: 1 })} %`;
const TONO = { gana: ['Ya puedes decidir', 'success'], igual: ['Sin diferencia', 'info'], falta: ['Faltan datos', 'warning'], 'sin-visitas': ['Sin visitas', 'neutral'] };
const META = { accion: 'Una acción clave (formulario, WhatsApp, pago…)', compra: 'Una compra' };

function Nueva({ abierto, onClose, campanas, listo }) {
  const [d, setD] = useState({ meta: 'accion', mejoraMinima: 0.2, versiones: [{ clave: '', nombre: '' }, { clave: '', nombre: '' }] });
  const [error, setError] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const e = errorsFrom(error, ['nombre', 'campanaId', 'versiones', 'mejoraMinima', 'meta', 'hipotesis']);
  const elegida = campanas.find((c) => String(c.id) === String(d.campanaId));
  const conocidas = [...new Set((elegida?.enlaces || []).map((x) => x.contenido).filter(Boolean))];
  const version = (i, v) => setD((x) => ({ ...x, versiones: x.versiones.map((y, j) => (j === i ? { ...y, ...v } : y)) }));
  const guardar = async (ev) => {
    ev.preventDefault();
    if (!d.campanaId) { setError({ field: 'campanaId', message: 'Elige una campaña.' }); return; }
    setOcupado(true); setError(null);
    try { await post('/admin/estrategia/experimentos', { ...d, campanaId: d.campanaId }); listo(); onClose(); } catch (err) { setError(err); } finally { setOcupado(false); }
  };
  return (
    <Modal open={abierto} onClose={onClose} size="lg" title="Nueva prueba A/B" description="Dos o más piezas de la misma campaña, cada una con su enlace. Todo lo demás debe ser igual."
      footer={<><Button variant="ghost" onClick={onClose}>Cancelar</Button><Button type="submit" form="forma-prueba" loading={ocupado}>Empezar la prueba</Button></>}>
      <form id="forma-prueba" onSubmit={guardar} className="grid gap-4 sm:grid-cols-2" noValidate>
        {e.general && <Alert tone="danger" className="sm:col-span-2">{e.general}</Alert>}
        <TextInput label="Nombre" required value={d.nombre || ''} onChange={(x) => setD({ ...d, nombre: x.target.value })} error={e.fields.nombre} placeholder="Foto o ilustración" />
        <Select label="Campaña" value={d.campanaId || ''} placeholder="Elige una" onChange={(x) => setD({ ...d, campanaId: x.target.value })} options={campanas.map((c) => ({ value: c.id, label: c.nombre }))} error={e.fields.campanaId} />
        <TextInput className="sm:col-span-2" label="Qué crees que va a pasar, y por qué" value={d.hipotesis || ''} onChange={(x) => setD({ ...d, hipotesis: x.target.value })} error={e.fields.hipotesis} />
        <Select label="Qué cuenta como éxito" value={d.meta} onChange={(x) => setD({ ...d, meta: x.target.value })} options={Object.entries(META).map(([value, label]) => ({ value, label }))} error={e.fields.meta} />
        <Select label="Mejora que valdría la pena" value={d.mejoraMinima} onChange={(x) => setD({ ...d, mejoraMinima: Number(x.target.value) })} options={[0.1, 0.2, 0.3, 0.5, 1].map((v) => ({ value: v, label: `${v * 100} % o más` }))} hint="Mientras más pequeña, más gente se necesita." error={e.fields.mejoraMinima} />
        <fieldset className="space-y-3 sm:col-span-2">
          <legend className="text-sm font-semibold">Versiones (la primera es la que usas hoy)</legend>
          {e.fields.versiones && <p role="alert" className="text-xs font-medium text-[var(--aula-danger)]">{e.fields.versiones}</p>}
          <datalist id="versiones-conocidas">{conocidas.map((v) => <option key={v} value={v} />)}</datalist>
          {d.versiones.map((v, i) => (
            <div key={i} className="grid grid-cols-[1fr_1fr_auto] gap-3">
              <TextInput aria-label={`Versión del enlace ${i + 1}`} placeholder="Versión del enlace" list="versiones-conocidas" value={v.clave} onChange={(x) => version(i, { clave: x.target.value })} />
              <TextInput aria-label={`Cómo llamarla ${i + 1}`} placeholder="Cómo llamarla" value={v.nombre} onChange={(x) => version(i, { nombre: x.target.value })} />
              <IconButton icon={Trash2} label="Quitar versión" disabled={d.versiones.length <= 2} onClick={() => setD((x) => ({ ...x, versiones: x.versiones.filter((_, j) => j !== i) }))} />
            </div>
          ))}
          {d.versiones.length < 4 && <Button size="sm" variant="secondary" icon={Plus} onClick={() => setD((x) => ({ ...x, versiones: [...x.versiones, { clave: '', nombre: '' }] }))}>Otra versión</Button>}
        </fieldset>
      </form>
    </Modal>
  );
}

function Prueba({ e, terminar }) {
  const [texto, tono] = TONO[e.lectura.estado];
  const max = Math.max(0.05, ...e.versionesMedidas.map((v) => v.intervalo?.max || 0));
  return (
    <Card title={e.nombre} description={`${e.campana} · cuenta ${(META[e.meta] || e.meta.slice(7)).replace(/^./, (l) => l.toLowerCase())}`} actions={e.estado === 'activo' ? <Button size="sm" variant="secondary" onClick={() => terminar(e)}>Terminar</Button> : <Badge>Terminada</Badge>}>
      <div className="flex flex-wrap items-center gap-3"><Badge tone={tono}>{texto}</Badge><p className="text-sm font-semibold">{e.lectura.texto}</p></div>
      {e.hipotesis && <p className="mt-2 text-sm text-[var(--aula-muted)]">Se esperaba: {e.hipotesis}</p>}
      <div className="mt-4">
        <Lista clave={(v) => v.clave} filas={e.versionesMedidas} columnas={[
          { titulo: 'Versión', valor: (v) => <><span className="font-semibold">{v.nombre || v.clave}</span>{e.lectura.ganadora === v.clave && <Badge tone="success" className="ml-2">Mejor</Badge>}{v.nombre !== v.clave && <span className="block text-xs text-[var(--aula-muted)]">{v.clave}</span>}</> },
          { titulo: 'Personas', derecha: true, valor: (v) => entero(v.n) }, { titulo: 'Lo lograron', derecha: true, valor: (v) => entero(v.x) }, { titulo: 'Resultado', valor: (v) => <ConMargen intervalo={v.intervalo} max={max} nombre="Éxito" /> },
          { titulo: 'Frente a la actual', derecha: true, valor: (v) => (!v.contraControl ? 'La actual' : v.contraControl.mejora === null ? '—' : `${v.contraControl.mejora > 0 ? '+' : v.contraControl.mejora < 0 ? '−' : ''}${Math.round(Math.abs(v.contraControl.mejora) * 100)} %`) },
          { titulo: 'Es la mejor', derecha: true, valor: (v) => (v.probabilidad === null ? '—' : v.probabilidad > 0.99 ? 'Más de 99 %' : v.probabilidad < 0.01 ? 'Menos de 1 %' : `${Math.round(v.probabilidad * 100)} %`) },
        ]} />
      </div>
      {e.necesaria && e.estado === 'activo' && e.avance < 1 && (
        <div className="mt-4 max-w-xl"><ProgressBar value={e.avance * 100} label="Avance de la muestra" /><p className="mt-1.5 text-sm text-[var(--aula-muted)]">Se necesitan {entero(e.necesaria)} personas por versión.{e.diasRestantes ? ` A este ritmo faltan unos ${entero(e.diasRestantes)} días.` : ''}</p></div>
      )}
      {e.conclusion && <p className="mt-4 text-sm"><strong>Conclusión:</strong> {e.conclusion}</p>}
    </Card>
  );
}

function Calculadora() {
  const [base, setBase] = useState('5');
  const [mejora, setMejora] = useState('20');
  const [porDia, setPorDia] = useState('50');
  const n = muestraPorVersion({ base: Number(base) / 100, mejora: Number(mejora) / 100 });
  const dias = n && Number(porDia) > 0 ? Math.ceil((n * 2) / Number(porDia)) : null;
  return (
    <Card title="¿Cuánta gente necesito?" description="Antes de empezar, mira si la prueba es posible con las visitas que tienes.">
      <div className="grid gap-4 sm:grid-cols-3">
        <TextInput label="Hoy lo logra (%)" type="number" min="0.1" max="99" step="0.1" value={base} onChange={(e) => setBase(e.target.value)} />
        <TextInput label="Mejora que buscas (%)" type="number" min="1" value={mejora} onChange={(e) => setMejora(e.target.value)} />
        <TextInput label="Personas por día, en total" type="number" min="1" value={porDia} onChange={(e) => setPorDia(e.target.value)} />
      </div>
      <p className="mt-4 text-sm" aria-live="polite">{n ? <><strong>{entero(n)} personas por versión</strong> para notar el paso de {pct(Number(base) / 100)} a {pct((Number(base) / 100) * (1 + Number(mejora) / 100))}{dias ? `: unos ${entero(dias)} días con dos versiones.` : '.'}{dias > 60 ? ' Es demasiado tiempo: prueba un cambio más grande o en una página con más visitas.' : ''}</> : 'Revisa los valores: la meta debe quedar entre 0 % y 100 %.'}</p>
      <p className="mt-2 text-xs text-[var(--aula-muted)]">Con 95 % de confianza y 80 % de potencia.</p>
    </Card>
  );
}

export default function Experimentos() {
  const toast = useToast();
  const c = useAsync(({ signal }) => get('/admin/estrategia/experimentos', { signal }), []);
  const campanas = useAsync(({ signal }) => get('/admin/estrategia/campanas', { signal }), []);
  const [nueva, setNueva] = useState(false);
  const [fin, setFin] = useState(null);
  if (c.error) return <ErrorState error={c.error} onRetry={c.reload} />;
  if (!c.data) return <LoadingBlock rows={4} />;
  const lista = campanas.data?.items || [];
  const boton = lista.length ? <Button icon={Plus} onClick={() => setNueva(true)}>Nueva prueba</Button> : <Button icon={Plus} to={`${BASE}/campanas?nueva=1`}>Crear una campaña primero</Button>;
  return (
    <div className="space-y-6">
      {c.data.items.length ? <><div className="flex justify-end">{boton}</div>{c.data.items.map((e) => <Prueba key={e.id} e={e} terminar={setFin} />)}</>
        : <EmptyState icon={FlaskConical} title="Todavía no hay pruebas" description="Publica dos versiones con enlaces distintos y deja que las personas digan cuál funciona. El panel avisa cuándo hay suficientes datos para decidir." action={campanas.data ? boton : null} />}
      <Calculadora />
      <Nueva key={String(nueva)} abierto={nueva} onClose={() => setNueva(false)} campanas={lista} listo={() => { toast.success('La prueba empezó.'); c.reload(); }} />
      <ConfirmDialog open={Boolean(fin)} onClose={() => setFin(null)} title={`Terminar «${fin?.nombre || ''}»`} description={fin?.lectura.estado === 'falta' ? 'Aún faltan datos: si terminas ahora, el resultado puede ser azar. La prueba no se puede reabrir.' : 'Deja de contar y no se puede reabrir.'} confirmLabel="Terminar la prueba" requireReason reasonLabel="Qué aprendiste" onConfirm={async (conclusion) => { await post(`/admin/estrategia/experimentos/${fin.id}/terminar`, { conclusion }); c.reload(); }} />
    </div>
  );
}
