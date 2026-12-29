/** Grupos de clientes, probabilidad de compra, cohortes, tiempo hasta comprar y qué se compra junto. */
import { useState } from 'react';
import { Repeat, Tag, Timer, UserRound, Wallet } from 'lucide-react';
import { get, post } from '../../../api';
import { cop, copCorto, dia, entero, mesCorto } from '../../../formato';
import { useAsync } from '../../../hooks';
import { Badge } from '../../../ui/Badge';
import { Button } from '../../../ui/Button';
import { Modal } from '../../../ui/Dialog';
import { TextInput } from '../../../ui/Form';
import { Card, StatCard } from '../../../ui/Page';
import { Alert, ErrorState, LoadingBlock } from '../../../ui/States';
import { useToast } from '../../../ui/Toast';
import { Link } from '../../../navegacion';
import { Lista } from '../analitica/comun';

const pct = (x, d = 0) => (x === null || x === undefined ? '—' : `${(x * 100).toLocaleString('es-CO', { maximumFractionDigits: d })} %`);
const ficha = (correo) => `/aula/admin/analitica/persona?correo=${encodeURIComponent(correo)}`;

/** Pone una etiqueta del CRM. No envía nada. */
function Etiquetar({ sugerida, enviar, alTerminar }) {
  const toast = useToast();
  const [etiqueta, setEtiqueta] = useState(sugerida);
  const [error, setError] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const [hecho, setHecho] = useState(null);
  const guardar = async (e) => {
    e.preventDefault(); setOcupado(true); setError(null);
    try { const r = await enviar(etiqueta); setHecho(r); toast.success(`Etiqueta puesta a ${r.etiquetados} ${r.etiquetados === 1 ? 'persona' : 'personas'}.`); alTerminar?.(); }
    catch (err) { setError(err.message); } finally { setOcupado(false); }
  };
  return (
    <form onSubmit={guardar} className="flex flex-wrap items-end gap-3">
      <TextInput className="min-w-56 flex-1" label="Etiqueta" value={etiqueta} onChange={(e) => setEtiqueta(e.target.value)} error={error} hint="Se pone en Contactos para filtrar a estas personas. No envía ningún correo." maxLength={40} />
      <Button type="submit" icon={Tag} loading={ocupado} className="mb-6">Etiquetar</Button>
      {hecho && <Link className="mb-9 text-sm font-semibold text-[var(--aula-primary)] hover:underline" to="/aula/admin/contactos">Ir a Contactos</Link>}
    </form>
  );
}

function Personas({ grupo, onClose }) {
  const c = useAsync(({ signal }) => (grupo ? get(`/admin/estrategia/clientes/${grupo.clave}`, { signal }) : Promise.resolve(null)), [grupo?.clave]);
  const d = grupo && c.data?.grupo === grupo.clave ? c.data : null;
  return (
    <Modal open={Boolean(grupo)} onClose={onClose} size="lg" title={grupo ? `${grupo.nombre}: ${entero(grupo.personas)} personas` : ''} description={grupo?.que}>
      {c.error ? <ErrorState error={c.error} onRetry={c.reload} /> : !d ? <LoadingBlock rows={4} /> : (
        <div className="space-y-5">
          <p className="text-sm text-[var(--aula-muted)]">{entero(d.aptas)} de {entero(d.total)} dieron permiso para recibir correos comerciales. A las demás no les escribas para vender.</p>
          <Etiquetar sugerida={`grupo ${d.nombre.toLowerCase()}`} enviar={(etiqueta) => post(`/admin/estrategia/clientes/${grupo.clave}/etiquetar`, { etiqueta })} />
          <Lista limite={30} clave={(x) => x.correo} filas={d.personas} columnas={[
            { titulo: 'Persona', valor: (x) => <Link to={ficha(x.correo)} className="font-semibold hover:text-[var(--aula-primary)]">{x.nombre || x.correo}<span className="block text-xs font-normal text-[var(--aula-muted)]">{x.correo}</span></Link> },
            { titulo: 'Compras', derecha: true, valor: (x) => entero(x.compras) }, { titulo: 'Valor', derecha: true, valor: (x) => cop(x.valor) },
            { titulo: 'Última', derecha: true, valor: (x) => dia(x.ultima) }, { titulo: 'Correo comercial', valor: (x) => (x.apto ? <Badge tone="success">Sí</Badge> : <Badge>Sin permiso</Badge>) },
          ]} />
        </div>
      )}
    </Modal>
  );
}

function Propension() {
  const c = useAsync(({ signal }) => get('/admin/estrategia/propension', { signal }), []);
  const p = c.data;
  return (
    <Card title="Quiénes están más cerca de comprar" description="Probabilidad de que cada cuenta compre en los próximos 30 días, aprendida de lo que ya pasó en Edvanta.">
      {c.error ? <ErrorState error={c.error} onRetry={c.reload} /> : !p ? <LoadingBlock rows={4} label="Entrenando el modelo" /> : !p.listo ? (
        <Alert tone="info" title={p.motivo === 'pocos-datos' ? 'Faltan compras para aprender' : 'Hoy no hay una lista confiable'}>
          {p.motivo === 'pocos-datos'
            ? `Se necesitan ${p.necesita} compras en los últimos 6 meses y hay ${p.compras}. La lista aparece sola cuando las haya.`
            : 'Al ponerlo a prueba, el modelo no distinguió bien a quienes compraron. Mostrar una lista así llevaría a escribirle a la gente equivocada.'}
        </Alert>
      ) : (
        <div className="space-y-5">
          <p className="max-w-3xl text-sm">
            En la prueba con el último mes, del 10 % con mayor puntaje compró <strong>{pct(p.top.tasa.tasa)}</strong> ({entero(p.top.compraron)} de {entero(p.top.personas)}), contra {pct(p.tasaBase, 1)} de todas las cuentas:
            {' '}<strong>{p.top.veces.toLocaleString('es-CO', { maximumFractionDigits: 1 })} veces más</strong>.
          </p>
          <Lista limite={15} clave={(x) => x.id} filas={p.personas} columnas={[
            { titulo: 'Persona', valor: (x) => <Link to={ficha(x.correo)} className="font-semibold hover:text-[var(--aula-primary)]">{x.nombre || x.correo}<span className="block text-xs font-normal text-[var(--aula-muted)]">{x.correo}</span></Link> },
            { titulo: 'Probabilidad', derecha: true, valor: (x) => pct(x.probabilidad, 1) }, { titulo: 'Qué la sube', valor: (x) => x.porque.join('. ') || '—' },
            { titulo: 'Correo comercial', valor: (x) => (x.apto ? <Badge tone="success">Sí</Badge> : <Badge>Sin permiso</Badge>) },
          ]} />
          <Etiquetar sugerida="cerca de comprar" enviar={(etiqueta) => post('/admin/estrategia/propension/etiquetar', { etiqueta, cuantas: 50 })} />
          <p className="text-xs text-[var(--aula-muted)]">Etiqueta a las 50 primeras. El modelo solo mira cursos, pagos y fechas; nunca datos de salud, edad, género ni empleador.</p>
        </div>
      )}
    </Card>
  );
}

const PLAZO = { 1: 'El primer día', 7: 'En 7 días', 30: 'En 30 días', 90: 'En 90 días', 180: 'En 180 días' };

export default function Clientes() {
  const c = useAsync(({ signal }) => get('/admin/estrategia/clientes', { signal }), []);
  const [grupo, setGrupo] = useState(null);
  const d = c.data;
  if (c.error) return <ErrorState error={c.error} onRetry={c.reload} />;
  if (!d) return <LoadingBlock rows={5} label="Calculando" />;
  const t = d.totales;
  const reglas = [...d.juntas.compras.map((r) => ({ ...r, de: 'compra' })), ...d.juntas.inscripciones.map((r) => ({ ...r, de: 'inscripcion' }))];
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Clientes" value={entero(t.clientes)} icon={UserRound} tone="primary" hint={`${entero(t.compras)} compras en total`} />
        <StatCard label="Valor por cliente" value={t.valorPorCliente === null ? '—' : copCorto(t.valorPorCliente)} icon={Wallet} hint="Todo lo que ha pagado cada persona, en promedio" />
        <StatCard label="Vuelven a comprar" value={pct(t.vuelven)} icon={Repeat} hint={t.diasASegunda === null ? 'Aún sin segundas compras' : `La mitad lo hace antes de ${entero(t.diasASegunda)} días`} />
        <StatCard label="El 20 % que más compra" value={pct(t.top20)} icon={Timer} hint="Parte de los ingresos que aporta" />
      </div>

      <Card title="Grupos de clientes" description="Según cuándo compró por última vez cada persona y cuántas veces. Abre un grupo para ver quiénes son.">
        <Lista clave={(g) => g.clave} filas={d.grupos} columnas={[
          { titulo: 'Grupo', valor: (g) => <><span className="font-semibold">{g.nombre}</span><span className="block text-xs text-[var(--aula-muted)]">{g.regla}</span></> },
          { titulo: 'Personas', derecha: true, valor: (g) => entero(g.personas) }, { titulo: 'Han pagado', derecha: true, valor: (g) => cop(g.valor) }, { titulo: 'Del total', derecha: true, valor: (g) => pct(g.parte) },
          { titulo: 'Qué hacer', clase: 'min-w-64', valor: (g) => g.que }, { titulo: 'Lista', valor: (g) => <Button size="sm" variant="secondary" disabled={!g.personas} onClick={() => setGrupo(g)} aria-label={`Ver personas de ${g.nombre}`}>Ver</Button> },
        ]} />
        {t.sinCorreo > 0 && <p className="mt-3 text-sm text-[var(--aula-muted)]">{entero(t.sinCorreo)} ventas no tienen correo y no se pueden unir a una persona.</p>}
      </Card>

      <Propension />

      <div className="space-y-6">
        <Card title="Cuánto tardan en comprar" description="De las cuentas nuevas, qué parte ha hecho su primera compra a cada plazo.">
          <Lista clave={(x) => x.plazo} filas={d.conversion.todas.plazos.map((x, i) => ({ ...x, recientes: d.conversion.recientes.plazos[i], anteriores: d.conversion.anteriores.plazos[i] }))} columnas={[
            { titulo: 'Desde el registro', valor: (x) => PLAZO[x.plazo] },
            { titulo: 'Todas', derecha: true, valor: (x) => <span title={x.fraccion === null ? '' : `Entre ${pct(x.min, 1)} y ${pct(x.max, 1)}`}>{pct(x.fraccion, 1)}</span> },
            { titulo: 'Últimos 90 días', derecha: true, valor: (x) => pct(x.recientes.fraccion, 1) }, { titulo: 'Las de antes', derecha: true, valor: (x) => pct(x.anteriores.fraccion, 1) },
          ]} />
          <p className="mt-3 text-sm text-[var(--aula-muted)]">Quien acaba de registrarse cuenta solo por el tiempo que ha tenido. Con un guion, todavía nadie ha cumplido ese plazo. Sin cuentas de empresas: a ellas les asignan el curso.</p>
        </Card>
      <Card title="Qué se compra junto" description="Para decidir qué recomendar después de cada curso y qué ofrecer en paquete.">
        <Lista limite={10} clave={(r) => `${r.de}${r.a}${r.b}`} filas={reglas} vacio="Todavía no hay combinaciones que se repitan lo suficiente (3 compras o 5 inscripciones)." columnas={[
          { titulo: 'Quien lleva', valor: (r) => r.a }, { titulo: 'También lleva', valor: (r) => <strong>{r.b}</strong> },
          { titulo: 'Frecuencia', derecha: true, valor: (r) => <>{pct(r.confianza)}<span className="block text-xs text-[var(--aula-muted)]">{entero(r.juntos)} de {entero(r.compraronA)}</span></> },
          { titulo: 'Sobre lo normal', derecha: true, valor: (r) => `${r.elevacion.toLocaleString('es-CO', { maximumFractionDigits: 1 })} veces` }, { titulo: 'Dato', valor: (r) => (r.de === 'compra' ? 'Compras' : 'Inscripciones') },
        ]} />
      </Card>
      </div>

        <Card title="Clientes por mes de primera compra" description="Cuánto ha pagado en promedio cada cliente, y qué parte volvió.">
          <Lista clave={(x) => x.mes} vacio="Aún no hay ventas." filas={d.cohortes} columnas={[
            { titulo: 'Mes', clase: 'whitespace-nowrap', valor: (x) => `${mesCorto(x.mes)} ${x.mes.slice(0, 4)}` }, { titulo: 'Clientes', derecha: true, valor: (x) => entero(x.personas) },
            ...[['0', 'Al empezar'], ['90', 'A 90 días'], ['180', 'A 180 días'], ['365', 'A 1 año']].map(([k, titulo]) => ({ titulo, derecha: true, valor: (x) => (x.plazos[k] ? <>{copCorto(x.plazos[k].valor)}{k !== '0' && <span className="block text-xs text-[var(--aula-muted)]">{pct(x.plazos[k].vuelven)} volvió</span>}</> : <span className="text-[var(--aula-muted)]">—</span>) })),
          ]} />
        </Card>
      <Personas grupo={grupo} onClose={() => setGrupo(null)} />
    </div>
  );
}
