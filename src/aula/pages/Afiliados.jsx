/**
 * Panel del programa de afiliados (/aula/afiliados):
 *   ·            resultados del periodo, saldo y gráfica por día
 *   /crear       campañas: todo lo que se puede promocionar, por escuela
 *   /enlaces     cada enlace con sus clics, ventas y comisión
 *   /enlaces/:id las métricas de un enlace
 *   /referidos   inscripciones a cursos, sin decir de quién
 *   /material    recursos: texto para cada red e imagen con código QR
 *                (no puede ser /recursos: esa ruta es la de los recursos de un curso)
 *   /ganancias   comisiones, pagos recibidos y cuenta para el pago
 * Quien no está inscrito ve las condiciones y se inscribe aquí mismo.
 */
import { lazy, Suspense, useMemo, useState } from 'react';
import { Link, Navigate } from '../navegacion';
import { Route, Routes, useParams } from 'react-router-dom';
import {
  Archive, ArchiveRestore, BadgePercent, ChartColumn, Copy, Download, FolderOpen, Link2, MousePointerClick, Pencil, Plus, QrCode, Rocket, Share2, ShoppingBag, UserPlus, Users, Wallet,
} from 'lucide-react';
import { DIAS_VALIDACION, PORCENTAJE, PROGRAMA_AFILIADOS, RUTA_PROGRAMA } from '../../data/edvanta/programaAfiliados';
import { ganado } from '../afiliados/comunes';
import { CANALES, llano, nombreCanal, textoPara } from '../afiliados/datos';
import { ApiError, downloadFrom, get, post, put } from '../api';
import { bogotaDia, cop, dia, dinero, entero } from '../formato';
import { useAsync } from '../hooks';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Dialog';
import { Checkbox, Select, TextInput, errorsFrom } from '../ui/Form';
import { BarrasApiladas, BarrasHorizontales, ComoTabla } from '../ui/Graficas';
import { Card, PageHeader, StatCard } from '../ui/Page';
import { Alert, EmptyState, ErrorState, LoadingBlock } from '../ui/States';
import { DataTable, SearchInput } from '../ui/Table';
import { Segmented, TabNav } from '../ui/Tabs';
import { useToast } from '../ui/Toast';

const Campanas = lazy(() => import('../afiliados/Campanas').then((m) => ({ default: m.Campanas })));
const Recursos = lazy(() => import('../afiliados/Recursos').then((m) => ({ default: m.Recursos })));

export default function Afiliados() {
  const inicio = useAsync(({ signal }) => get('/afiliados', { signal }), []);
  const d = inicio.data;
  return (
    <main className="bd">
      {inicio.error && <ErrorState error={inicio.error} onRetry={inicio.reload} />}
      {!d && inicio.loading && <LoadingBlock rows={5} label="Cargando el programa de afiliados" />}
      {d && !d.afiliado && <Inscripcion onListo={inicio.setData} />}
      {d?.afiliado && (
        <>
          <PageHeader title="Afiliados" description={`Ganas el ${d.condiciones.porcentaje} % de cada compra que llega por tus enlaces.`}
            actions={<Button to="/aula/afiliados/crear" icon={Plus}>Crear enlace</Button>} />
          {d.afiliado.estado === 'suspendido' && (
            <Alert tone="warning" title="Tu inscripción está suspendida" className="mb-6">
              Tus enlaces ya no cuentan clics ni ventas nuevas.{d.afiliado.motivoEstado ? ` Motivo: ${d.afiliado.motivoEstado}.` : ''} Escríbenos si crees que es un error.
            </Alert>
          )}
          <TabNav className="mb-6" label="Programa de afiliados" items={[
            { to: '/aula/afiliados', label: 'Resumen', icon: ChartColumn, end: true },
            { to: '/aula/afiliados/crear', label: 'Campañas', icon: Rocket },
            { to: '/aula/afiliados/enlaces', label: 'Mis enlaces', icon: MousePointerClick },
            { to: '/aula/afiliados/referidos', label: 'Referidos', icon: Users },
            { to: '/aula/afiliados/material', label: 'Recursos', icon: FolderOpen },
            { to: '/aula/afiliados/ganancias', label: 'Ganancias y pagos', icon: Wallet },
          ]} />
          <Suspense fallback={<LoadingBlock rows={5} />}><Routes>
            <Route index element={<Resumen />} />
            <Route path="crear" element={<Crear />} />
            <Route path="enlaces" element={<Enlaces />} />
            <Route path="enlaces/:id" element={<MetricasDeEnlace />} />
            <Route path="referidos" element={<Referidos />} />
            <Route path="material" element={<Recursos />} />
            <Route path="ganancias" element={<Ganancias afiliado={d.afiliado} onCambio={inicio.setData} />} />
            <Route path="*" element={<Navigate to="/aula/afiliados" replace />} />
          </Routes></Suspense>
        </>
      )}
    </main>
  );
}

/* ── Inscripción ─────────────────────────────────────────────── */

function Inscripcion({ onListo }) {
  const [acepta, setAcepta] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(null);
  const inscribir = async (e) => {
    e.preventDefault();
    setEnviando(true); setError(null);
    try { onListo(await post('/afiliados', { acepta })); } catch (err) { setError(err); setEnviando(false); }
  };
  return (
    <>
      <PageHeader title={`Gana el ${PORCENTAJE} % recomendando Edvanta`} description={PROGRAMA_AFILIADOS.lead} />
      <Card title="Condiciones del programa">
        <dl className="grid gap-x-10 gap-y-5 md:grid-cols-2">
          {PROGRAMA_AFILIADOS.condiciones.map((c) => (
            <div key={c.t}><dt className="font-semibold">{c.t}</dt><dd className="mt-1 text-sm leading-relaxed text-[var(--aula-muted)]">{c.d}</dd></div>
          ))}
        </dl>
        <p className="mt-5 text-sm leading-relaxed text-[var(--aula-muted)]">{PROGRAMA_AFILIADOS.datos}</p>
        <form onSubmit={inscribir} className="mt-6 flex flex-col items-start gap-4 border-t border-[var(--aula-border)] pt-5">
          <Checkbox checked={acepta} onChange={(e) => setAcepta(e.target.checked)}
            label={<>Leí y acepto las condiciones del programa y el <Link className="underline" to="/tratamiento-de-datos" target="_blank">tratamiento de mis datos</Link>.</>} />
          {error && <Alert tone="danger">{error.message}</Alert>}
          <Button type="submit" size="lg" disabled={!acepta} loading={enviando}>Inscribirme como afiliado</Button>
        </form>
      </Card>
    </>
  );
}

/* ── Resumen ─────────────────────────────────────────────────── */

const MEDIDAS = { clics: ['Clics', '#2A5BC4'], inscripciones: ['Inscripciones', '#0F9AA0'], ventas: ['Ventas', '#C77700'] };

function comparar(actual, anterior) {
  if (!anterior) return 'Sin datos en el periodo anterior';
  const p = Math.round(((actual - anterior) / anterior) * 100);
  return p === 0 ? 'Igual que el periodo anterior' : `${p > 0 ? '+' : '−'}${Math.abs(p)} % frente al periodo anterior`;
}

function Resumen({ enlace = null }) {
  const [dias, setDias] = useState(30);
  const [medida, setMedida] = useState('clics');
  const panel = useAsync(({ signal }) => get(`/afiliados/panel?dias=${dias}${enlace ? `&enlace=${enlace}` : ''}`, { signal }), [dias, enlace]);
  const r = panel.data;
  if (panel.error) return <ErrorState error={panel.error} onRetry={panel.reload} />;
  if (!r) return <LoadingBlock rows={5} label="Sumando tus resultados" />;
  const { actual: a, anterior: b } = r;
  const conversion = a.visitantes ? (a.ventas / a.visitantes) * 100 : null;
  const [nombre, color] = MEDIDAS[medida];
  return (
    <div className="space-y-6">
      {!enlace && <section aria-label="Saldo" className="grid gap-4 sm:grid-cols-3">
        {r.saldos.flatMap((s) => [
          <StatCard key={`${s.moneda}-d`} label="Disponible para pago" value={dinero(s.disponible, s.moneda)} tone={s.disponible < 0 ? 'danger' : 'success'} icon={Wallet} hint={s.disponible < 0 ? 'Se descuenta de tus próximas comisiones' : 'Comisiones que ya cumplieron el plazo'} />,
          <StatCard key={`${s.moneda}-v`} label="En validación" value={dinero(s.enValidacion, s.moneda)} hint={`Disponible ${DIAS_VALIDACION} días después de cada venta`} />,
          <StatCard key={`${s.moneda}-p`} label="Ya pagado" value={dinero(s.pagado, s.moneda)} hint="Desde que te inscribiste" />,
        ])}
      </section>}

      <Segmented label="Periodo" value={dias} onChange={setDias} options={[7, 30, 90].map((n) => ({ value: n, label: `${n} días` }))} />
      <section aria-label="Resultados del periodo" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Clics" value={entero(a.clics)} icon={MousePointerClick} tone="primary" hint={`${entero(a.visitantes)} visitantes. ${comparar(a.clics, b.clics)}`} />
        <StatCard label="Inscripciones a cursos" value={entero(a.inscripciones)} icon={UserPlus} hint={comparar(a.inscripciones, b.inscripciones)} />
        <StatCard label="Ventas" value={entero(a.ventas)} icon={ShoppingBag} hint={conversion === null ? 'Aún no hay visitas' : `Compró el ${conversion.toLocaleString('es-CO', { maximumFractionDigits: 1 })} % de los visitantes`} />
        <StatCard label="Comisiones" value={ganado(a.ganado)} icon={BadgePercent} hint={comparar(a.ganado.COP, b.ganado.COP)} />
      </section>

      {a.clics === 0 && a.ventas === 0 ? (
        <EmptyState icon={Link2} title="Todavía no hay clics en este periodo" description={enlace ? 'Compártelo de nuevo o prueba otro texto. Aquí verás cuántas personas lo abren cada día.' : 'Crea un enlace, compártelo y aquí verás cuántas personas lo abren cada día.'}
          action={enlace ? <Button to={`/aula/afiliados/material?enlace=${enlace}`} icon={FolderOpen}>Ver textos e imagen</Button> : <Button to="/aula/afiliados/crear" icon={Plus}>Crear enlace</Button>} />
      ) : (
        <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
          <Card title={`${nombre} por día`} actions={<Segmented label="Medida" value={medida} onChange={setMedida} options={Object.entries(MEDIDAS).map(([value, [label]]) => ({ value, label }))} />}>
            <BarrasApiladas datos={r.serie.map((x) => ({ ...x, corto: dia(x.dia).replace(/ \d{4}$/, '') }))} series={[{ clave: medida, nombre, color }]} etiqueta="corto"
              formato={entero} formatoEje={(v) => (Number.isInteger(v) ? entero(v) : '')} titulo={(x) => dia(x.dia)} descripcion={`${nombre} por día en los últimos ${dias} días`} />
            <ComoTabla columnas={['Día', 'Clics', 'Inscripciones', 'Ventas']} filas={[...r.serie].reverse().map((x) => [dia(x.dia), entero(x.clics), entero(x.inscripciones), entero(x.ventas)])} />
          </Card>
          <Card title="De dónde vienen" description="Sitio donde abrieron tu enlace.">
            <BarrasHorizontales filas={r.origenes.map((o) => ({ clave: o.origen || 'directo', nombre: o.origen || 'Directo o app de mensajería', valor: o.clics, texto: entero(o.clics) }))} />
          </Card>
        </div>
      )}
    </div>
  );
}

/* ── Crear enlace ────────────────────────────────────────────── */

function Crear() {
  const [elegido, setElegido] = useState(null);
  const [creado, setCreado] = useState(null);
  return (
    <div className="space-y-8">
      <Campanas onPromocionar={setElegido} />
      <Card title="O pega una dirección" description="Sirve cualquier página pública de edvanta.co: un artículo, un caso clínico, un examen de práctica.">
        <FormularioEnlace onCreado={setCreado} />
      </Card>
      <Modal open={Boolean(elegido)} onClose={() => setElegido(null)} title="Crear enlace" description={elegido?.nombre} size="sm">
        {elegido && <FormularioEnlace fijo={elegido} onCreado={(e) => { setElegido(null); setCreado({ ...e, producto: elegido.nombre, tipo: elegido.tipo }); }} />}
      </Modal>
      <Compartir enlace={creado} onClose={() => setCreado(null)} nuevo />
    </div>
  );
}

function FormularioEnlace({ fijo = null, onCreado }) {
  const vacio = { destino: '', nombre: '', canal: '' };
  const [v, setV] = useState(vacio);
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const { fields, general } = errorsFrom(error, ['destino', 'nombre', 'canal']);
  const poner = (k) => (e) => setV({ ...v, [k]: e.target.value });
  const crear = async (e) => {
    e.preventDefault();
    setEnviando(true); setError(null);
    try {
      const enlace = await post('/afiliados/enlaces', { destino: fijo?.destino || v.destino, nombre: v.nombre || fijo?.nombre.slice(0, 160), canal: v.canal });
      setV(vacio); onCreado(enlace);
    } catch (err) { setError(err); } finally { setEnviando(false); }
  };
  return (
    <form onSubmit={crear} className="flex flex-col gap-4">
      {!fijo && <TextInput label="Dirección de la página" placeholder="https://edvanta.co/…" inputMode="url" autoComplete="off" value={v.destino} onChange={poner('destino')} error={fields.destino} required />}
      <div className={fijo ? 'flex flex-col gap-4' : 'grid gap-4 sm:grid-cols-2'}>
        <Select label="¿Dónde lo vas a compartir?" placeholder="Sin especificar" options={CANALES} value={v.canal} onChange={poner('canal')} hint="Un enlace por red te muestra cuál funciona mejor." />
        <TextInput label="Nombre para reconocerlo (opcional)" maxLength={160} value={v.nombre} onChange={poner('nombre')} error={fields.nombre} hint="Solo lo ves tú." />
      </div>
      {(general || fields.canal || (fijo && fields.destino)) && <Alert tone="danger">{general || fields.canal || fields.destino}</Alert>}
      <div><Button type="submit" loading={enviando} icon={Link2}>Crear enlace</Button></div>
    </form>
  );
}

/* ── Compartir ───────────────────────────────────────────────── */

function Compartir({ enlace, onClose, nuevo = false }) {
  const [qr, setQr] = useState(null);
  const [texto, setTexto] = useState(null);
  const toast = useToast();
  if (!enlace) return null;
  const mensaje = texto?.id === enlace.id ? texto.v : textoPara(enlace, ['whatsapp', 'facebook', 'linkedin'].includes(enlace.canal) ? enlace.canal : 'whatsapp');
  const copiar = async (que, aviso) => {
    try { await navigator.clipboard.writeText(que); toast.success(aviso); } catch { toast.error('El navegador no dejó copiar. Selecciona el texto y cópialo.'); }
  };
  const verQr = async () => {
    try {
      const { default: QRCode } = await import('qrcode');
      setQr({ id: enlace.id, src: await QRCode.toDataURL(enlace.url, { width: 640, margin: 2, color: { dark: '#152D60', light: '#FFFFFF' } }) });
    } catch { toast.error('No pudimos crear el código QR. Intenta de nuevo.'); }
  };
  const u = encodeURIComponent(enlace.url);
  const t = encodeURIComponent(mensaje);
  const redes = [
    ['WhatsApp', `https://wa.me/?text=${t}`], ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${u}`],
    ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${u}`], ['X', `https://twitter.com/intent/tweet?text=${t}`],
  ];
  return (
    <Modal open onClose={onClose} title={nuevo ? 'Tu enlace está listo' : 'Compartir enlace'} description={enlace.nombre}>
      <div className="flex flex-col gap-5">
        <div>
          <TextInput label="Tu enlace" readOnly value={enlace.url} onFocus={(e) => e.target.select()} />
          <Button className="mt-3" icon={Copy} data-autofocus onClick={() => copiar(enlace.url, 'Enlace copiado.')}>Copiar enlace</Button>
        </div>
        <div>
          <label htmlFor="texto-afiliado" className="text-sm font-semibold">Mensaje para compartir</label>
          <textarea id="texto-afiliado" rows={5} value={mensaje} onChange={(e) => setTexto({ id: enlace.id, v: e.target.value })}
            className="mt-1.5 w-full rounded-[var(--aula-radius)] border border-[var(--aula-border-strong)] bg-white px-3.5 py-2.5 text-[15px] leading-relaxed focus:border-[var(--aula-primary)] focus:outline-none focus:ring-[3px] focus:ring-[var(--aula-primary-soft)]" />
          <p className="mt-1 text-xs text-[var(--aula-muted)]">Escríbelo con tus palabras. Conserva el aviso de afiliado: es parte de las condiciones.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button size="sm" variant="secondary" icon={Copy} onClick={() => copiar(mensaje, 'Mensaje copiado.')}>Copiar mensaje</Button>
            {redes.map(([n, href]) => <Button key={n} size="sm" variant="soft" href={href} target="_blank" rel="noopener noreferrer">{n}</Button>)}
          </div>
        </div>
        {qr?.id === enlace.id ? (
          <div className="flex flex-wrap items-center gap-4">
            <img src={qr.src} alt="Código QR de tu enlace" width="160" height="160" className="rounded-[var(--aula-radius)] border border-[var(--aula-border)]" />
            <Button size="sm" variant="secondary" icon={Download} href={qr.src} download={`edvanta-${enlace.codigo}.png`}>Descargar QR</Button>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="ghost" icon={QrCode} onClick={verQr}>Ver código QR</Button>
            <Button size="sm" variant="ghost" icon={FolderOpen} to={`/aula/afiliados/material?enlace=${enlace.id}`}>Textos para otras redes e imagen</Button>
          </div>
        )}
      </div>
    </Modal>
  );
}

/* ── Mis enlaces ─────────────────────────────────────────────── */

function Enlaces() {
  const consulta = useAsync(({ signal }) => get('/afiliados/enlaces', { signal }), []);
  const [buscar, setBuscar] = useState('');
  const [orden, setOrden] = useState({ sort: 'creadoEl', dir: 'desc' });
  const [compartir, setCompartir] = useState(null);
  const [editar, setEditar] = useState(null);
  const [archivados, setArchivados] = useState(false);
  const toast = useToast();
  const filas = useMemo(() => {
    const q = llano(buscar);
    const valor = (e) => (orden.sort === 'ganado' ? e.ganado.COP + e.ganado.USD : orden.sort === 'creadoEl' ? new Date(e.creadoEl).getTime() : e[orden.sort]);
    return (consulta.data?.enlaces || []).filter((e) => e.archivado === archivados && llano(`${e.nombre} ${e.destino} ${nombreCanal(e.canal) || ''}`).includes(q))
      .sort((x, y) => (valor(x) - valor(y)) * (orden.dir === 'asc' ? 1 : -1));
  }, [consulta.data, buscar, orden, archivados]);
  const copiar = async (e) => {
    try { await navigator.clipboard.writeText(e.url); toast.success('Enlace copiado.'); } catch { setCompartir(e); }
  };
  const total = consulta.data?.enlaces.length;
  const hayArchivados = archivados || consulta.data?.enlaces.some((e) => e.archivado);
  return (
    <>
      {total > 0 && (
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <SearchInput className="w-full sm:w-80" label="Buscar en mis enlaces" placeholder="Buscar en mis enlaces" value={buscar} onChange={setBuscar} />
          {hayArchivados && <Segmented label="Mostrar" value={archivados} onChange={setArchivados} options={[{ value: false, label: 'Activos' }, { value: true, label: 'Archivados' }]} />}
        </div>
      )}
      <DataTable
        caption="Mis enlaces de afiliado" rows={filas} loading={consulta.loading} error={consulta.error} onRetry={consulta.reload}
        sort={orden.sort} dir={orden.dir} onSort={(sort, dir) => setOrden({ sort, dir: orden.sort === sort ? dir : 'desc' })}
        empty={total ? <EmptyState title="Sin enlaces para mostrar" description={buscar ? 'Prueba con otra palabra.' : 'Aquí no hay enlaces.'} /> : <EmptyState icon={Link2} title="Aún no tienes enlaces" description="Crea el primero: elige un curso o un ebook y compártelo." action={<Button to="/aula/afiliados/crear" icon={Plus}>Crear enlace</Button>} />}
        columns={[
          { key: 'creadoEl', header: 'Enlace', sortable: true, className: 'min-w-[230px]', render: (e) => (
            <>
              <Link to={`/aula/afiliados/enlaces/${e.id}`} className="font-semibold text-[var(--aula-primary)] underline-offset-2 hover:underline">{e.nombre}</Link>
              <p className="break-all text-xs text-[var(--aula-muted)]">{e.url}</p>
              <p className="mt-0.5 text-xs text-[var(--aula-muted)]">{nombreCanal(e.canal) ? `${nombreCanal(e.canal)} · ` : ''}{e.ultimoClic ? `Último clic: ${dia(bogotaDia(e.ultimoClic))}` : 'Sin clics todavía'}</p>
              <span className="mt-2 inline-flex gap-2">
                <Button size="sm" variant="secondary" icon={Copy} onClick={() => copiar(e)} aria-label={`Copiar enlace: ${e.nombre}`}>Copiar</Button>
                <Button size="sm" variant="ghost" icon={Share2} onClick={() => setCompartir(e)} aria-label={`Compartir: ${e.nombre}`}>Compartir</Button>
                <Button size="sm" variant="ghost" icon={Pencil} onClick={() => setEditar(e)} aria-label={`Editar: ${e.nombre}`}>Editar</Button>
              </span>
            </>
          ) },
          { key: 'clics', header: 'Clics', sortable: true, align: 'right', className: 'tabular-nums', render: (e) => entero(e.clics) },
          { key: 'visitantes', header: 'Visitantes', sortable: true, align: 'right', className: 'tabular-nums', render: (e) => entero(e.visitantes) },
          { key: 'inscripciones', header: 'Inscripciones', sortable: true, align: 'right', className: 'tabular-nums', render: (e) => entero(e.inscripciones) },
          { key: 'ventas', header: 'Ventas', sortable: true, align: 'right', className: 'tabular-nums', render: (e) => entero(e.ventas) },
          { key: 'ganado', header: 'Comisión', sortable: true, align: 'right', className: 'whitespace-nowrap font-semibold tabular-nums', render: (e) => ganado(e.ganado) },
        ]}
      />
      <Compartir enlace={compartir} onClose={() => setCompartir(null)} />
      {editar && <EditarEnlace enlace={editar} onClose={() => setEditar(null)} onListo={(m) => { toast.success(m); setEditar(null); consulta.reload(); }} />}
    </>
  );
}

function EditarEnlace({ enlace, onClose, onListo }) {
  const [v, setV] = useState({ nombre: enlace.nombre, canal: enlace.canal || '' });
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const { fields, general } = errorsFrom(error, ['nombre']);
  const guardar = async (archivado, mensaje) => {
    setEnviando(true); setError(null);
    try { await put(`/afiliados/enlaces/${enlace.id}`, { ...v, archivado }); onListo(mensaje); } catch (e) { setError(e); setEnviando(false); }
  };
  return (
    <Modal open onClose={onClose} title="Editar enlace" description="La dirección no cambia: lo que ya compartiste sigue funcionando." size="sm">
      <form onSubmit={(e) => { e.preventDefault(); guardar(enlace.archivado, 'Enlace actualizado.'); }} className="flex flex-col gap-4">
        <TextInput label="Nombre" required maxLength={160} value={v.nombre} onChange={(e) => setV({ ...v, nombre: e.target.value })} error={fields.nombre} data-autofocus />
        <Select label="Dónde lo compartes" placeholder="Sin especificar" options={CANALES} value={v.canal} onChange={(e) => setV({ ...v, canal: e.target.value })} />
        {general && <Alert tone="danger">{general}</Alert>}
        <div className="flex flex-wrap gap-2">
          <Button type="submit" loading={enviando}>Guardar</Button>
          <Button variant="ghost" disabled={enviando} icon={enlace.archivado ? ArchiveRestore : Archive} onClick={() => guardar(!enlace.archivado, enlace.archivado ? 'El enlace volvió a tus activos.' : 'Enlace archivado. Sigue contando clics y ventas.')}>{enlace.archivado ? 'Volver a activos' : 'Archivar'}</Button>
        </div>
      </form>
    </Modal>
  );
}

function MetricasDeEnlace() {
  const { id } = useParams();
  const consulta = useAsync(({ signal }) => get('/afiliados/enlaces', { signal }), []);
  const [compartir, setCompartir] = useState(null);
  if (consulta.error) return <ErrorState error={consulta.error} onRetry={consulta.reload} />;
  if (!consulta.data) return <LoadingBlock rows={5} />;
  const e = consulta.data.enlaces.find((x) => String(x.id) === id);
  if (!e) return <EmptyState title="Ese enlace no existe" action={<Button to="/aula/afiliados/enlaces">Ver mis enlaces</Button>} />;
  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <Link to="/aula/afiliados/enlaces" className="text-sm font-semibold text-[var(--aula-primary)] hover:underline">Mis enlaces</Link>
          <h2 className="mt-1 text-xl font-bold text-[var(--aula-primary)]">{e.nombre}</h2>
          <p className="break-all text-sm text-[var(--aula-muted)]">{nombreCanal(e.canal) ? `${nombreCanal(e.canal)} · ` : ''}{e.url}</p>
        </div>
        <Button variant="secondary" icon={Share2} onClick={() => setCompartir(e)}>Compartir</Button>
      </div>
      <Resumen enlace={e.id} />
      <Compartir enlace={compartir} onClose={() => setCompartir(null)} />
    </>
  );
}

/* ── Referidos ───────────────────────────────────────────────── */

function Referidos() {
  const consulta = useAsync(({ signal }) => get('/afiliados/referidos', { signal }), []);
  const r = consulta.data;
  if (consulta.error) return <ErrorState error={consulta.error} onRetry={consulta.reload} />;
  if (!r) return <LoadingBlock rows={5} label="Cargando tus referidos" />;
  if (!r.referidos.length) return <EmptyState icon={Users} title="Aún no hay inscripciones" description="Cuando alguien se inscriba en un curso después de abrir tu enlace, verás aquí la fecha, el curso y el enlace." action={<Button to="/aula/afiliados/crear" icon={Rocket}>Ver campañas</Button>} />;
  return (
    <div className="space-y-6">
      <Card title="Cursos con más inscripciones"><BarrasHorizontales filas={r.cursos.map((c, i) => ({ clave: i, nombre: c.nombre, valor: c.total, texto: entero(c.total) }))} /></Card>
      <Card title="Inscripciones" description="Inscribirse es gratis: la comisión llega cuando la persona compra. Por privacidad no mostramos quién se inscribió.">
        <DataTable caption="Inscripciones" rows={r.referidos} columns={[
          { key: 'dia', header: 'Fecha', className: 'whitespace-nowrap', render: (x) => dia(x.dia) },
          { key: 'curso', header: 'Curso', className: 'font-semibold' },
          { key: 'enlace', header: 'Enlace', render: (x) => `${x.enlace}${nombreCanal(x.canal) ? ` · ${nombreCanal(x.canal)}` : ''}` },
        ]} />
      </Card>
    </div>
  );
}

/* ── Ganancias y pagos ───────────────────────────────────────── */

export const ESTADO_COMISION = {
  validacion: ['En validación', 'warning'], disponible: ['Disponible', 'success'], pagada: ['Pagada', 'info'], anulada: ['Anulada', 'danger'],
};
export const MEDIOS = [['nequi', 'Nequi'], ['daviplata', 'Daviplata'], ['cuenta', 'Cuenta bancaria'], ['paypal', 'PayPal']].map(([value, label]) => ({ value, label }));
export const nombreMedio = (m) => MEDIOS.find((x) => x.value === m)?.label || m;

export function TablaComisiones({ filas, accion = null, vacio }) {
  return (
    <DataTable caption="Comisiones" rows={filas} empty={vacio} columns={[
      { key: 'fecha', header: 'Fecha', className: 'whitespace-nowrap', render: (c) => dia(bogotaDia(c.fecha)) },
      { key: 'productos', header: 'Compra', className: 'min-w-[220px]', render: (c) => (
        <><p>{c.tipo === 'ajuste' ? c.motivo : c.productos.join(' + ')}</p><p className="text-xs text-[var(--aula-muted)]">Enlace: {c.enlace}</p></>
      ) },
      { key: 'estado', header: 'Estado', render: (c) => (
        <>
          <Badge tone={ESTADO_COMISION[c.estado][1]}>{ESTADO_COMISION[c.estado][0]}</Badge>
          {c.estado === 'validacion' && <p className="mt-1 whitespace-nowrap text-xs text-[var(--aula-muted)]">Disponible el {dia(bogotaDia(c.disponibleEl))}</p>}
          {c.tipo === 'venta' && c.motivo && <p className="mt-1 text-xs text-[var(--aula-muted)]">{c.motivo}</p>}
        </>
      ) },
      { key: 'base', header: 'Venta', align: 'right', className: 'whitespace-nowrap tabular-nums', render: (c) => (c.tipo === 'ajuste' ? '—' : dinero(c.base, c.moneda)) },
      { key: 'comision', header: 'Comisión', align: 'right', className: 'whitespace-nowrap font-semibold tabular-nums', render: (c) => (c.estado === 'anulada' ? <s>{dinero(c.comision, c.moneda)}</s> : dinero(c.comision, c.moneda)) },
      ...(accion ? [{ key: 'accion', header: 'Acción', align: 'right', render: accion }] : []),
    ]} />
  );
}

export function TablaPagos({ filas }) {
  return (
    <DataTable caption="Pagos" rows={filas} empty={<p className="text-sm text-[var(--aula-muted)]">Todavía no hay pagos.</p>} columns={[
      { key: 'pagadoEl', header: 'Fecha', render: (p) => dia(bogotaDia(p.pagadoEl)) },
      { key: 'medio', header: 'Medio', render: (p) => nombreMedio(p.medio) },
      { key: 'comprobante', header: 'Comprobante' },
      { key: 'valor', header: 'Valor', align: 'right', className: 'font-semibold tabular-nums', render: (p) => dinero(p.valor, p.moneda) },
    ]} />
  );
}

function Ganancias({ afiliado, onCambio }) {
  const consulta = useAsync(({ signal }) => get('/afiliados/ganancias', { signal }), []);
  const [bajando, setBajando] = useState(false);
  const toast = useToast();
  const r = consulta.data;
  const bajar = async () => {
    setBajando(true);
    try { await downloadFrom('/afiliados/ganancias.csv', 'edvanta-comisiones.csv'); } catch (e) { toast.error(e instanceof ApiError ? e.message : 'No pudimos descargar el archivo.'); } finally { setBajando(false); }
  };
  return (
    <div className="space-y-6">
      <DatosDePago datos={afiliado.datosDePago} onCambio={onCambio} />
      {consulta.error && <ErrorState error={consulta.error} onRetry={consulta.reload} />}
      {!r && consulta.loading && <LoadingBlock rows={4} label="Cargando tus comisiones" />}
      {r && (
        <>
          <Card title="Comisiones" description="Una por cada compra confirmada que llegó por tus enlaces." actions={r.comisiones.length > 0 && <Button size="sm" variant="secondary" icon={Download} loading={bajando} onClick={bajar}>Descargar CSV</Button>}>
            <TablaComisiones filas={r.comisiones} vacio={<EmptyState icon={BadgePercent} title="Aún no hay comisiones" description="Aparecen aquí apenas se confirma el pago de una compra que llegó por tu enlace." />} />
          </Card>
          <Card title="Pagos recibidos"><TablaPagos filas={r.pagos} /></Card>
        </>
      )}
      <p className="text-sm text-[var(--aula-muted)]">Consulta las <Link className="font-semibold text-[var(--aula-primary)] underline" to={`${RUTA_PROGRAMA}#condiciones`}>condiciones del programa</Link>.</p>
    </div>
  );
}

function DatosDePago({ datos, onCambio }) {
  const [editar, setEditar] = useState(!datos);
  const [v, setV] = useState({ medio: '', titular: '', documento: '', banco: '', cuenta: '', ...datos });
  const [error, setError] = useState(null);
  const [guardando, setGuardando] = useState(false);
  const toast = useToast();
  const { fields, general } = errorsFrom(error, ['medio', 'titular', 'documento', 'banco', 'cuenta']);
  const poner = (k) => (e) => setV({ ...v, [k]: e.target.value });
  const guardar = async (e) => {
    e.preventDefault();
    setGuardando(true); setError(null);
    try { onCambio(await put('/afiliados/datos-de-pago', v)); toast.success('Datos de pago guardados.'); setEditar(false); } catch (err) { setError(err); } finally { setGuardando(false); }
  };
  if (!editar) {
    return (
      <Card title="Dónde te pagamos" actions={<Button size="sm" variant="ghost" onClick={() => setEditar(true)}>Cambiar</Button>}>
        <p className="text-sm"><strong>{nombreMedio(datos.medio)}</strong>{datos.banco ? ` · ${datos.banco}` : ''} · {datos.medio === 'paypal' ? datos.cuenta : `termina en ${datos.cuenta.slice(-4)}`} · a nombre de {datos.titular}</p>
      </Card>
    );
  }
  return (
    <Card title="Dónde te pagamos" description="Sin estos datos no podemos pagarte. Solo los ven tú y la administración de Edvanta.">
      <form onSubmit={guardar} className="grid gap-4 sm:grid-cols-2">
        <Select label="Medio de pago" placeholder="Elige uno" options={MEDIOS} value={v.medio} onChange={poner('medio')} error={fields.medio} required />
        <TextInput label={v.medio === 'paypal' ? 'Correo de PayPal' : v.medio === 'cuenta' ? 'Número de cuenta' : 'Número'} value={v.cuenta || ''} onChange={poner('cuenta')} error={fields.cuenta} autoComplete="off" required />
        {v.medio === 'cuenta' && <TextInput label="Banco y tipo de cuenta" placeholder="Bancolombia, ahorros" value={v.banco || ''} onChange={poner('banco')} error={fields.banco} required />}
        <TextInput label="Titular" value={v.titular || ''} onChange={poner('titular')} error={fields.titular} autoComplete="name" required />
        <TextInput label="Documento del titular" value={v.documento || ''} onChange={poner('documento')} error={fields.documento} autoComplete="off" required />
        <div className="flex flex-col gap-3 sm:col-span-2">
          {general && <Alert tone="danger">{general}</Alert>}
          <div className="flex gap-2"><Button type="submit" loading={guardando}>Guardar</Button>{datos && <Button variant="ghost" onClick={() => setEditar(false)}>Cancelar</Button>}</div>
        </div>
      </form>
    </Card>
  );
}
