/** Campañas: plan, enlaces con UTM, inversión y ventas; canales y a cuál se le reconoce la venta. */
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import QRCode from 'qrcode';
import { Banknote, Copy, Link2, Megaphone, Pencil, Plus, QrCode, Trash2 } from 'lucide-react';
import { del, get, post, put } from '../../../api';
import { cop, copCorto, dia, entero, hoyBogota } from '../../../formato';
import { useAsync } from '../../../hooks';
import { Badge } from '../../../ui/Badge';
import { Button, IconButton } from '../../../ui/Button';
import { ConfirmDialog, Modal } from '../../../ui/Dialog';
import { Select, TextArea, TextInput, errorsFrom } from '../../../ui/Form';
import { BarrasHorizontales, MapaDeHoras } from '../../../ui/Graficas';
import { Card, StatCard } from '../../../ui/Page';
import { Alert, EmptyState, ErrorState, LoadingBlock } from '../../../ui/States';
import { Segmented } from '../../../ui/Tabs';
import { useToast } from '../../../ui/Toast';
import { Lista } from '../analitica/comun';

const decimal = (n) => Number(n).toLocaleString('es-CO', { maximumFractionDigits: 1 });
const pct = (a, b) => (b ? `${((a / b) * 100).toLocaleString('es-CO', { maximumFractionDigits: 1 })} %` : '—');
const ESTADO = { planeada: ['Planeada', 'neutral'], activa: ['Activa', 'success'], pausada: ['Pausada', 'warning'], terminada: ['Terminada', 'info'] };
const CUENTA = { ultimo: 'La última visita con origen conocido se lleva toda la venta.', primero: 'La primera visita se lleva toda la venta: sirve para ver qué canal trae gente nueva.', lineal: 'La venta se reparte igual entre todas las visitas.', posicion: 'La primera y la última se llevan 40 % cada una; el resto se reparte.', decaimiento: 'Pesa más lo cercano a la compra: una visita de hace 7 días vale la mitad.' };
const campo = (setD) => (k) => (e) => setD((d) => ({ ...d, [k]: e.target.value }));

function Formulario({ campana, segmentos, etiquetas, abierto, onClose, listo }) {
  const [d, setD] = useState({});
  const [error, setError] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  useEffect(() => { if (abierto) { setError(null); setD(campana ? { ...campana } : { canal: 'social', objetivo: 'ventas', estado: 'activa', inicio: hoyBogota() }); } }, [abierto, campana]);
  const c = campo(setD);
  const e = errorsFrom(error, ['nombre', 'clave', 'canal', 'objetivo', 'inicio', 'fin', 'presupuesto', 'meta', 'publico', 'oferta', 'segmentoId', 'estado', 'notas']);
  const guardar = async (ev) => {
    ev.preventDefault(); setOcupado(true); setError(null);
    const cuerpo = { ...d, presupuesto: d.presupuesto === '' ? null : d.presupuesto, meta: d.meta === '' ? null : d.meta, fin: d.fin || null, segmentoId: d.segmentoId || null };
    try { const r = campana ? await put(`/admin/estrategia/campanas/${campana.id}`, cuerpo) : await post('/admin/estrategia/campanas', cuerpo); listo(r); onClose(); }
    catch (err) { setError(err); } finally { setOcupado(false); }
  };
  const opciones = (o) => Object.entries(o).map(([value, label]) => ({ value, label }));
  return (
    <Modal open={abierto} onClose={onClose} size="lg" title={campana ? 'Editar campaña' : 'Nueva campaña'}
      footer={<><Button variant="ghost" onClick={onClose}>Cancelar</Button><Button type="submit" form="forma-campana" loading={ocupado}>Guardar campaña</Button></>}>
      <form id="forma-campana" onSubmit={guardar} className="grid gap-4 sm:grid-cols-2" noValidate>
        {e.general && <Alert tone="danger" className="sm:col-span-2">{e.general}</Alert>}
        <TextInput className="sm:col-span-2" label="Nombre" required value={d.nombre || ''} onChange={c('nombre')} error={e.fields.nombre || e.fields.clave} placeholder="Farmacovigilancia, enero 2027" hint={campana ? `Clave de los enlaces: ${campana.clave}. No cambia aunque cambies el nombre.` : 'De aquí sale la clave que llevan los enlaces.'} />
        <Select label="Canal" value={d.canal || ''} onChange={c('canal')} options={opciones(etiquetas.canalesDeCampana)} error={e.fields.canal} />
        <Select label="Qué buscas" value={d.objetivo || ''} onChange={c('objetivo')} options={opciones(etiquetas.objetivos)} error={e.fields.objetivo} />
        <TextInput label="Empieza" type="date" required value={d.inicio || ''} onChange={c('inicio')} error={e.fields.inicio} />
        <TextInput label="Termina" type="date" value={d.fin || ''} onChange={c('fin')} error={e.fields.fin} />
        <TextInput label="Presupuesto (COP)" type="number" min="0" value={d.presupuesto ?? ''} onChange={c('presupuesto')} error={e.fields.presupuesto} />
        <TextInput label={`Meta (${(etiquetas.objetivos[d.objetivo] || '').toLowerCase()})`} type="number" min="1" value={d.meta ?? ''} onChange={c('meta')} error={e.fields.meta} />
        <TextInput label="A quién va" value={d.publico || ''} onChange={c('publico')} error={e.fields.publico} placeholder="Regentes de farmacia de Bogotá" />
        <TextInput label="Qué ofreces" value={d.oferta || ''} onChange={c('oferta')} error={e.fields.oferta} placeholder="Certificado con precio de bienvenida" />
        <Select label="Segmento" value={d.segmentoId || ''} onChange={c('segmentoId')} placeholder="Sin segmento" options={(segmentos || []).map((s) => ({ value: s.id, label: s.nombre }))} error={e.fields.segmentoId} />
        <Select label="Estado" value={d.estado || 'planeada'} onChange={c('estado')} options={Object.entries(ESTADO).map(([value, [label]]) => ({ value, label }))} error={e.fields.estado} />
        <TextArea className="sm:col-span-2" rows={3} label="Notas" value={d.notas || ''} onChange={c('notas')} error={e.fields.notas} placeholder="Mensaje, piezas, qué aprendiste" />
      </form>
    </Modal>
  );
}

const FUENTES = [['instagram', 'social', 'Instagram'], ['facebook', 'social', 'Facebook'], ['linkedin', 'social', 'LinkedIn'], ['tiktok', 'social', 'TikTok'], ['youtube', 'social', 'YouTube'], ['whatsapp', 'whatsapp', 'WhatsApp'], ['meta', 'cpc', 'Anuncios de Meta'], ['google', 'cpc', 'Anuncios de Google'], ['correo', 'email', 'Correo'], ['impreso', 'qr', 'Impreso o evento (QR)']];

function Enlaces({ campana, onClose, listo }) {
  const toast = useToast();
  const [d, setD] = useState({});
  const [error, setError] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const [borrar, setBorrar] = useState(null);
  useEffect(() => { setD({ destino: '', fuente: 'instagram', medio: 'social', contenido: '' }); setError(null); }, [campana?.id]);
  const e = errorsFrom(error, ['destino', 'fuente', 'medio', 'contenido']);
  const crear = async (ev) => {
    ev.preventDefault(); setOcupado(true); setError(null);
    try { await post(`/admin/estrategia/campanas/${campana.id}/enlaces`, d); setD((x) => ({ ...x, contenido: '' })); toast.success('Enlace creado.'); listo(); }
    catch (err) { setError(err); } finally { setOcupado(false); }
  };
  const copiar = async (t) => { try { await navigator.clipboard.writeText(t); toast.success('Enlace copiado.'); } catch { toast.error('El navegador no dejó copiar. Selecciona el enlace y cópialo.'); } };
  const qr = async (x) => {
    try {
      const a = document.createElement('a');
      a.href = await QRCode.toDataURL(x.url, { width: 1024, margin: 2 });
      a.download = `qr-${campana.clave}-${x.fuente}${x.contenido ? `-${x.contenido}` : ''}.png`;
      a.click();
    } catch { toast.error('No se pudo crear el código QR.'); }
  };
  if (!campana) return null;
  return (
    <>
      <Modal open onClose={onClose} size="lg" title={`Enlaces de «${campana.nombre}»`} description="Usa un enlace distinto en cada lugar donde publiques. Así se sabe cuál trajo las visitas y las ventas.">
        <form onSubmit={crear} className="grid gap-4 sm:grid-cols-3" noValidate>
          {e.general && <Alert tone="danger" className="sm:col-span-3">{e.general}</Alert>}
          <TextInput className="sm:col-span-3" label="Página de edvanta.co" required value={d.destino || ''} onChange={campo(setD)('destino')} error={e.fields.destino} placeholder="https://edvanta.co/cursos" />
          <Select label="Dónde lo publicas" value={d.fuente} error={e.fields.fuente || e.fields.medio} onChange={(ev) => { const f = FUENTES.find((x) => x[0] === ev.target.value); setD((x) => ({ ...x, fuente: f[0], medio: f[1] })); }} options={FUENTES.map(([value, , label]) => ({ value, label }))} />
          <TextInput label="Versión (opcional)" value={d.contenido || ''} onChange={campo(setD)('contenido')} error={e.fields.contenido} placeholder="historia-a" hint="Para distinguir piezas o comparar en una prueba A/B." />
          <div className="sm:pt-[26px]"><Button type="submit" icon={Plus} loading={ocupado}>Crear enlace</Button></div>
        </form>
        <ul className="mt-6 divide-y divide-[var(--aula-border)] border-t border-[var(--aula-border)]">
          {campana.enlaces.map((x) => (
            <li key={x.id} className="flex flex-wrap items-center gap-3 py-3">
              <div className="min-w-0 flex-1"><p className="text-sm font-semibold">{FUENTES.find((f) => f[0] === x.fuente && f[1] === x.medio)?.[2] || `${x.fuente} / ${x.medio}`}{x.contenido && ` · ${x.contenido}`} <span className="font-normal text-[var(--aula-muted)]">· {entero(x.visitas)} {x.visitas === 1 ? 'visita' : 'visitas'}</span></p><p className="break-all text-xs text-[var(--aula-muted)]">{x.url}</p></div>
              <IconButton icon={Copy} label="Copiar el enlace" onClick={() => copiar(x.url)} /><IconButton icon={QrCode} label="Descargar el código QR" onClick={() => qr(x)} /><IconButton icon={Trash2} label="Quitar de la lista" onClick={() => setBorrar(x)} />
            </li>
          ))}
        </ul>
        {!campana.enlaces.length && <p className="text-sm text-[var(--aula-muted)]">Todavía no hay enlaces.</p>}
      </Modal>
      <ConfirmDialog open={Boolean(borrar)} onClose={() => setBorrar(null)} title="¿Quitar este enlace?" description="El enlace sigue funcionando y midiendo en la campaña; solo sale de esta lista." confirmLabel="Quitar" onConfirm={async () => { await del(`/admin/estrategia/enlaces/${borrar.id}`); listo(); }} />
    </>
  );
}

function Inversion({ campana, onClose, listo }) {
  const toast = useToast();
  const [d, setD] = useState({});
  const [error, setError] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  useEffect(() => { setD({ fecha: hoyBogota(), valor: '', tercero: '' }); setError(null); }, [campana?.id]);
  const e = errorsFrom(error, ['fecha', 'valor', 'tercero']);
  const guardar = async (ev) => {
    ev.preventDefault(); setOcupado(true); setError(null);
    try { await post(`/admin/estrategia/campanas/${campana.id}/inversion`, d); toast.success('Gasto registrado en Finanzas.'); listo(); onClose(); }
    catch (err) { setError(err); } finally { setOcupado(false); }
  };
  return (
    <Modal open={Boolean(campana)} onClose={onClose} title="Registrar inversión" description={`Queda en Finanzas como gasto de publicidad y se suma a «${campana?.nombre || ''}». No lo registres dos veces.`}
      footer={<><Button variant="ghost" onClick={onClose}>Cancelar</Button><Button type="submit" form="forma-inversion" loading={ocupado}>Registrar gasto</Button></>}>
      <form id="forma-inversion" onSubmit={guardar} className="grid gap-4 sm:grid-cols-2" noValidate>
        {e.general && <Alert tone="danger" className="sm:col-span-2">{e.general}</Alert>}
        <TextInput label="Fecha del gasto" type="date" value={d.fecha || ''} onChange={campo(setD)('fecha')} error={e.fields.fecha} max={hoyBogota()} />
        <TextInput label="Valor (COP)" type="number" min="1" value={d.valor || ''} onChange={campo(setD)('valor')} error={e.fields.valor} />
        <TextInput className="sm:col-span-2" label="A quién se pagó" value={d.tercero || ''} onChange={campo(setD)('tercero')} error={e.fields.tercero} placeholder="Meta, Google, imprenta" />
      </form>
    </Modal>
  );
}

/** Lo logrado frente a la meta, según el objetivo de la campaña. */
const logro = (c, v) => ({ ventas: v.ventas, visitas: c.visitas }[c.objetivo] ?? null);

function Momento() {
  const c = useAsync(({ signal }) => get('/admin/estrategia/momento', { signal }), []);
  const [ver, setVer] = useState('compras');
  const d = c.data;
  if (c.error) return <ErrorState error={c.error} onRetry={c.reload} />;
  if (!d) return <LoadingBlock rows={3} />;
  const total = ver === 'compras' ? d.totalCompras : d.totalClics;
  return (
    <Card title="Mejor momento para publicar y escribir" description="Últimos 180 días, hora de Colombia." actions={<Segmented label="Qué mirar" value={ver} onChange={setVer} options={[{ value: 'compras', label: 'Compras' }, { value: 'clics', label: 'Clics en correos' }]} />}>
      {total ? <MapaDeHoras valores={d[ver]} nombre={ver === 'compras' ? 'Compras por día y hora' : 'Clics por día y hora'} unidad={ver} /> : <p className="text-sm text-[var(--aula-muted)]">Todavía no hay {ver === 'compras' ? 'compras' : 'clics'} registrados.</p>}
      {total > 0 && total < 100 && <p className="mt-3 text-sm text-[var(--aula-muted)]">Son {entero(total)} en total: todavía es poco para mover un horario solo por esto.</p>}
    </Card>
  );
}

export default function Campanas() {
  const [params, setParams] = useSearchParams();
  const [dias, setDias] = useState(90);
  const [ventana, setVentana] = useState(30);
  const [modelo, setModelo] = useState('ultimo');
  const [forma, setForma] = useState(params.get('nueva') ? 'nueva' : null);
  const [enlaces, setEnlaces] = useState(null);
  const [inversion, setInversion] = useState(null);
  const c = useAsync(({ signal }) => get(`/admin/estrategia/campanas?dias=${dias}&ventana=${ventana}`, { signal }), [dias, ventana]);
  const segmentos = useAsync(({ signal }) => get('/admin/analitica/segmentos', { signal }), []);
  const d = c.data;
  if (c.error) return <ErrorState error={c.error} onRetry={c.reload} />;
  if (!d) return <LoadingBlock rows={5} label="Calculando" />;
  const t = d.totales;
  const cerrar = () => { setForma(null); if (params.get('nueva')) setParams({}, { replace: true }); };
  const abierta = enlaces && d.items.find((x) => x.id === enlaces);
  const deCanal = d.canales.map((x) => ({ ...x, v: x.ventas[modelo] }));
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented label="Periodo" value={dias} onChange={setDias} options={[{ value: 30, label: '30 días' }, { value: 90, label: '90 días' }, { value: 365, label: '1 año' }]} />
        <Button icon={Plus} onClick={() => setForma('nueva')}>Nueva campaña</Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Ventas del periodo" value={copCorto(t.valor)} tone="primary" hint={`${entero(t.ventas)} ventas`} />
        <StatCard label="Con origen conocido" value={pct(t.conRastro, t.ventas)} hint={`${entero(t.conRastro)} de ${entero(t.ventas)} ventas unidas a visitas`} />
        <StatCard label="Inversión en publicidad" value={copCorto(t.inversion)} hint={t.inversionSinCampana ? `${copCorto(t.inversionSinCampana)} sin campaña` : 'Toda con campaña'} />
        <StatCard label="Visitas antes de comprar" value={t.toquesPorVenta === null ? '—' : decimal(t.toquesPorVenta)} hint="En promedio, por venta con origen" />
      </div>

      <Card title="Campañas" description={`Ventas según «${d.modelos[modelo].toLowerCase()}», con visitas hasta ${ventana} días antes de la compra.`}
        actions={<div className="flex flex-wrap gap-2"><Select aria-label="Cómo se reconoce la venta" value={modelo} onChange={(e) => setModelo(e.target.value)} options={Object.entries(d.modelos).map(([value, label]) => ({ value, label }))} /><Select aria-label="Días antes de la compra" value={ventana} onChange={(e) => setVentana(Number(e.target.value))} options={[7, 14, 30, 60, 90].map((n) => ({ value: n, label: `${n} días antes` }))} /></div>}>
        {!d.items.length ? <EmptyState icon={Megaphone} title="Todavía no hay campañas" description="Crea la primera, genera sus enlaces y publícalos. Las visitas y las ventas llegan solas a esta tabla." action={<Button icon={Plus} onClick={() => setForma('nueva')}>Nueva campaña</Button>} /> : (
          <Lista clave={(x) => x.id} filas={d.items} columnas={[
            { titulo: 'Campaña', clase: 'min-w-56', valor: (x) => <><span className="font-semibold">{x.nombre}</span><span className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[var(--aula-muted)]"><Badge tone={ESTADO[x.estado][1]}>{ESTADO[x.estado][0]}</Badge>{d.canalesDeCampana[x.canal]} · {dia(x.inicio)}{x.fin && ` a ${dia(x.fin)}`}</span></> },
            { titulo: 'Visitas', derecha: true, valor: (x) => entero(x.visitas) },
            { titulo: 'Actúan', derecha: true, valor: (x) => pct(x.acciones, x.visitas) },
            { titulo: 'Ventas', derecha: true, valor: (x) => <><strong>{cop(x.ventas[modelo].valor)}</strong><span className="block text-xs text-[var(--aula-muted)]">{decimal(x.ventas[modelo].ventas)} ventas</span>{x.meta && logro(x, x.ventas[modelo]) !== null && <span className="block text-xs text-[var(--aula-muted)]">{pct(logro(x, x.ventas[modelo]), x.meta)} de la meta</span>}</> },
            { titulo: 'Inversión', derecha: true, valor: (x) => <>{cop(x.inversion)}{x.presupuesto ? <span className="block text-xs text-[var(--aula-muted)]">de {cop(x.presupuesto)}</span> : null}</> },
            { titulo: 'Por cliente nuevo', derecha: true, valor: (x) => (x.inversion && x.ventas[modelo].clientes ? cop(x.inversion / x.ventas[modelo].clientes) : '—') },
            { titulo: 'Por cada $1', derecha: true, valor: (x) => (x.inversion ? `$${(x.ventas[modelo].valor / x.inversion).toLocaleString('es-CO', { maximumFractionDigits: 2 })}` : '—') },
            { titulo: 'Acciones', valor: (x) => <span className="-mx-3 flex"><IconButton icon={Link2} label={`Enlaces de ${x.nombre}`} onClick={() => setEnlaces(x.id)} /><IconButton icon={Banknote} label={`Registrar inversión de ${x.nombre}`} onClick={() => setInversion(x)} /><IconButton icon={Pencil} label={`Editar ${x.nombre}`} onClick={() => setForma(x)} /></span> },
          ]} />
        )}
        <p className="mt-4 max-w-3xl text-sm text-[var(--aula-muted)]">{CUENTA[modelo]} «Por cliente nuevo» es la inversión entre quienes compraron por primera vez; «Por cada $1», lo que volvió en ventas. Las visitas directas solo cuentan si no hubo otra. {t.ventas > t.conRastro && `${entero(t.ventas - t.conRastro)} ventas no se pueden unir a ninguna visita (la persona no aceptó la analítica o compró desde otro equipo), así que las cifras por campaña son un mínimo.`}</p>
      </Card>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[repeat(2,minmax(0,1fr))]">
        <Card title="Qué canal vende" description="Valor de las ventas con origen conocido, con el mismo criterio de arriba.">
          <BarrasHorizontales vacio="Todavía no hay ventas unidas a visitas." filas={deCanal.filter((x) => x.v.valor > 0).sort((a, b) => b.v.valor - a.v.valor).map((x) => ({ clave: x.canal, nombre: x.nombre, valor: x.v.valor, texto: cop(x.v.valor), nota: `${decimal(x.v.ventas)} ventas` }))} />
        </Card>
        <Card title="Qué canal trae y cuál cierra" description="Un canal que abre mucho y cierra poco no sobra: es el que trae gente nueva.">
          <Lista clave={(x) => x.canal} filas={d.canales} vacio="Sin visitas en el periodo." columnas={[{ titulo: 'Canal', valor: (x) => x.nombre }, { titulo: 'Visitas', derecha: true, valor: (x) => entero(x.visitas) }, { titulo: 'Actúan', derecha: true, valor: (x) => pct(x.acciones, x.visitas) }, { titulo: 'Abre', derecha: true, valor: (x) => decimal(x.ventas.primero.ventas) }, { titulo: 'Cierra', derecha: true, valor: (x) => decimal(x.ventas.ultimo.ventas) }]} />
        </Card>
      </div>

      {d.orden.sinRegistrar.length > 0 && (
        <Card title="Enlaces que ya circulan sin campaña" description="Llegaron visitas con estos nombres. Crea la campaña con el mismo nombre para reunir sus resultados.">
          <Lista clave={(x) => x.clave} filas={d.orden.sinRegistrar} limite={6} columnas={[{ titulo: 'Nombre en el enlace', valor: (x) => <span className="break-all">{x.clave}</span> }, { titulo: 'Fuente', valor: (x) => x.fuente || '—' }, { titulo: 'Visitas', derecha: true, valor: (x) => entero(x.visitas) }]} />
        </Card>
      )}
      <Momento />

      <Formulario abierto={Boolean(forma)} campana={forma && forma !== 'nueva' ? forma : null} segmentos={segmentos.data?.segmentos} etiquetas={d} onClose={cerrar} listo={(r) => { c.reload(); if (forma === 'nueva') setEnlaces(r.id); }} />
      {abierta && <Enlaces campana={abierta} onClose={() => setEnlaces(null)} listo={c.reload} />}
      <Inversion campana={inversion} onClose={() => setInversion(null)} listo={c.reload} />
    </div>
  );
}
