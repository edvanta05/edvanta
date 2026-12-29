/**
 * Personas (/aula/admin/analitica/personas): arma un segmento con reglas
 * de quién es, cómo llegó, qué hizo y qué tan activo está; míralo,
 * descárgalo, etiquétalo en el CRM o guárdalo. Y los segmentos guardados
 * (/aula/admin/analitica/segmentos).
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Download, Layers, RefreshCw, RotateCcw, Save, Tag, Trash2, UserSearch } from 'lucide-react';
import { apiUrl } from '../../../../config/api';
import { del, get, post, put } from '../../../api';
import { entero } from '../../../formato';
import { useAsync, useDebounced } from '../../../hooks';
import { Link } from '../../../navegacion';
import { Badge } from '../../../ui/Badge';
import { Button } from '../../../ui/Button';
import { ConfirmDialog, Modal } from '../../../ui/Dialog';
import { Checkbox, TextArea, TextInput, errorsFrom } from '../../../ui/Form';
import { Card } from '../../../ui/Page';
import { Alert, EmptyState, ErrorState, LoadingBlock } from '../../../ui/States';
import { DataTable, FilterSelect, Pagination, SearchInput } from '../../../ui/Table';
import { Segmented } from '../../../ui/Tabs';
import { useToast } from '../../../ui/Toast';
import { fichaDe } from './Comportamiento';
import { AREA, CANAL, DISPOSITIVO, ETAPA, TEMPERATURA, fechaHora, haceCuanto, nombreArea, nombreCanal, nombreEvento } from './comun';

const BASE = '/aula/admin/analitica';

// Puntos de partida: se pueden ajustar después de elegirlos.
const SUGERIDOS = [
  { nombre: 'Contactos calientes que aún no se inscriben', reglas: { etapa: 'lead', temperatura: 'caliente' } },
  { nombre: 'Vieron cursos y no tienen cuenta', reglas: { etapa: 'lead', areas: ['cursos'] } },
  { nombre: 'Estudiantes que vuelven al sitio', reglas: { etapa: 'estudiante', activoDias: 14 } },
  { nombre: 'Miraron la tienda en 30 días', reglas: { areas: ['tienda'], dias: 30 } },
  { nombre: 'Hicieron clic a WhatsApp', reglas: { evento: 'whatsapp_click' } },
  { nombre: 'Empresas e instituciones', reglas: { areas: ['instituciones'] } },
  { nombre: 'Volvían y dejaron de venir', reglas: { minSesiones: 3, inactivoDias: 30 } },
  { nombre: 'Navegadores frecuentes sin correo', reglas: { tipo: 'visitantes', minSesiones: 3 } },
];

/** Quita lo vacío: lo que no viene, no filtra. */
export function reglasLimpias(r = {}) {
  const fuera = {};
  for (const [k, v] of Object.entries(r)) {
    if (v === '' || v === null || v === undefined || v === false) continue;
    if (Array.isArray(v) && !v.length) continue;
    if (k === 'tipo' && v === 'contactos') continue;
    if (k === 'orden' && v === 'puntaje') continue;
    if (k === 'dias' && Number(v) === 90) continue;
    fuera[k] = v;
  }
  return fuera;
}

/** Las reglas en frases cortas, para la lista de segmentos y el encabezado. */
export function reglasEnTexto(r = {}) {
  const t = [];
  const ventana = `${r.dias || 90} días`;
  if (r.tipo === 'visitantes') t.push('Navegadores sin ficha en la base');
  if (r.q) t.push(`Busca «${r.q}»`);
  if (r.etapa) t.push(`Etapa: ${ETAPA[r.etapa] || r.etapa}`);
  if (r.publico) t.push(`Público: ${String(r.publico).replaceAll('_', ' ')}`);
  if (r.profesion) t.push(`Profesión: ${String(r.profesion).replaceAll('_', ' ')}`);
  if (r.permiso) t.push(`Permiso de novedades: ${r.permiso}`);
  if (r.soloAptos) t.push('Solo aptos para correo comercial');
  if (r.etiqueta) t.push(`Etiqueta: ${r.etiqueta}`);
  if (r.cursoId) t.push(`Inscritos al curso ${r.cursoId}`);
  if (r.canal) t.push(`Llegó por: ${nombreCanal(r.canal)}`);
  if (r.fuente) t.push(`Fuente: ${r.fuente}`);
  if (r.campana) t.push(`Campaña: ${r.campana}`);
  if (r.pais) t.push(`País: ${r.pais}`);
  if (r.dispositivo) t.push(`Dispositivo: ${DISPOSITIVO[r.dispositivo] || r.dispositivo}`);
  if (r.areas?.length) t.push(`Visitó ${r.areas.map(nombreArea).join(' o ')} (${ventana})`);
  if (r.sinArea) t.push(`No visitó ${nombreArea(r.sinArea)} (${ventana})`);
  if (r.ruta) t.push(`Vio ${r.ruta} (${ventana})`);
  if (r.evento) t.push(`${nombreEvento(r.evento)}${r.eventoMin > 1 ? ` (${r.eventoMin}+ veces)` : ''} (${ventana})`);
  if (r.conNavegacion === 'si') t.push('Con navegación registrada');
  if (r.conNavegacion === 'no') t.push('Sin navegación registrada');
  if (r.minSesiones) t.push(`${r.minSesiones}+ visitas`);
  if (r.minPaginas) t.push(`${r.minPaginas}+ páginas`);
  if (r.minAcciones) t.push(`${r.minAcciones}+ acciones clave`);
  if (r.temperatura) t.push(`Temperatura: ${TEMPERATURA[r.temperatura]?.label || r.temperatura}`);
  if (r.puntajeMin) t.push(`Puntaje ${r.puntajeMin}+`);
  if (r.activoDias) t.push(`Activo en los últimos ${r.activoDias} días`);
  if (r.inactivoDias) t.push(`Sin volver hace ${r.inactivoDias}+ días`);
  return t;
}

function leerReglas(params) {
  try {
    const r = JSON.parse(params.get('r') || '{}');
    return r && typeof r === 'object' && !Array.isArray(r) ? r : {};
  } catch {
    return {};
  }
}

async function descargarCsv(reglas, nombre) {
  const q = new URLSearchParams({ reglas: JSON.stringify(reglas) });
  if (nombre) q.set('nombre', nombre);
  const res = await fetch(apiUrl(`/api/aula/admin/analitica/personas.csv?${q}`), {
    credentials: 'include', headers: { 'X-Aula-Request': '1' },
  });
  if (!res.ok) {
    const data = await res.json().catch(() => null);
    throw new Error(data?.error?.message || 'No se pudo descargar el archivo.');
  }
  const blob = await res.blob();
  const enlace = document.createElement('a');
  enlace.href = URL.createObjectURL(blob);
  const base = (nombre || 'segmento').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  enlace.download = `${base || 'segmento'}-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();
  setTimeout(() => URL.revokeObjectURL(enlace.href), 2000);
}

const numero = (v) => (v === '' || v === null || v === undefined ? '' : String(v));
const aNumero = (v) => (v === '' ? '' : Math.max(0, Number.parseInt(v, 10) || 0));

function Campo({ titulo, children }) {
  return (
    <fieldset className="min-w-0 space-y-3">
      <legend className="mb-1 text-xs font-bold uppercase tracking-[0.1em] text-[var(--aula-secondary)]">{titulo}</legend>
      {children}
    </fieldset>
  );
}

function Numero({ label, value, onChange, min = 0, max, placeholder }) {
  return (
    <label className="flex flex-col gap-1 text-xs font-semibold text-[var(--aula-muted)]">
      {label}
      <input
        type="number" inputMode="numeric" min={min} max={max} value={numero(value)} placeholder={placeholder}
        onChange={(e) => onChange(aNumero(e.target.value))}
        className="h-11 w-full rounded-[var(--aula-radius)] border border-[var(--aula-border-strong)] bg-white px-3 text-sm font-normal text-[var(--aula-text)] focus:border-[var(--aula-primary)] focus:outline-none focus:ring-[3px] focus:ring-[var(--aula-primary-soft)]"
      />
    </label>
  );
}

function Texto({ label, value, onChange, placeholder }) {
  const [texto, setTexto] = useState(value || '');
  const quieto = useDebounced(texto, 400);
  useEffect(() => { setTexto(value || ''); }, [value]);
  useEffect(() => {
    if (quieto !== (value || '')) onChange(quieto);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quieto]);
  return (
    <label className="flex flex-col gap-1 text-xs font-semibold text-[var(--aula-muted)]">
      {label}
      <input
        type="text" value={texto} placeholder={placeholder} onChange={(e) => setTexto(e.target.value)}
        className="h-11 w-full rounded-[var(--aula-radius)] border border-[var(--aula-border-strong)] bg-white px-3 text-sm font-normal text-[var(--aula-text)] focus:border-[var(--aula-primary)] focus:outline-none focus:ring-[3px] focus:ring-[var(--aula-primary-soft)]"
      />
    </label>
  );
}

const opcionesDe = (obj) => Object.entries(obj || {}).map(([value, label]) => ({ value, label: typeof label === 'string' ? label : label.nombre }));

function Reglas({ reglas, cambiar, op }) {
  const r = reglas;
  const set = (k) => (v) => cambiar({ ...r, [k]: v });
  const esContactos = r.tipo !== 'visitantes';
  const areas = r.areas || [];
  const alternarArea = (a) => cambiar({ ...r, areas: areas.includes(a) ? areas.filter((x) => x !== a) : [...areas, a] });
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end gap-4">
        <Segmented
          label="A quiénes buscar"
          value={esContactos ? 'contactos' : 'visitantes'}
          onChange={(v) => cambiar({ ...r, tipo: v })}
          options={[{ value: 'contactos', label: 'Personas en la base' }, { value: 'visitantes', label: 'Navegadores sin ficha' }]}
        />
        <SearchInput className="min-w-[240px] flex-1" value={r.q || ''} onChange={set('q')} label="Buscar por correo, nombre o código" placeholder="Correo, nombre o código…" />
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <Campo titulo="Quién es">
          {esContactos ? (
            <>
              <FilterSelect label="Etapa" value={r.etapa || ''} onChange={set('etapa')} allLabel="Todas"
                options={['lead', 'cuenta', 'estudiante', 'cliente'].map((value) => ({ value, label: op?.etapas?.[value] || ETAPA[value] }))} />
              <FilterSelect label="Público" value={r.publico || ''} onChange={set('publico')} options={opcionesDe(op?.publicos)} />
              <FilterSelect label="Profesión" value={r.profesion || ''} onChange={set('profesion')} allLabel="Todas" options={opcionesDe(op?.profesiones)} />
              <FilterSelect label="Inscritos al curso" value={r.cursoId ? String(r.cursoId) : ''} onChange={(v) => cambiar({ ...r, cursoId: v ? Number(v) : '' })}
                allLabel="Cualquiera" options={(op?.cursos || []).map((c) => ({ value: String(c.id), label: c.title }))} />
              <FilterSelect label="Etiqueta del CRM" value={r.etiqueta || ''} onChange={set('etiqueta')} allLabel="Cualquiera"
                options={(op?.etiquetas || []).map((e) => ({ value: e.etiqueta, label: `${e.etiqueta} (${entero(e.n)})` }))} />
              <FilterSelect label="Aceptó novedades de" value={r.permiso || ''} onChange={set('permiso')} allLabel="Sin filtrar" options={opcionesDe(op?.marcas)} />
              <Checkbox label="Solo aptos para correo comercial" description="Aceptaron novedades y no se dieron de baja." checked={Boolean(r.soloAptos)} onChange={(e) => cambiar({ ...r, soloAptos: e.target.checked })} />
            </>
          ) : (
            <p className="text-sm text-[var(--aula-muted)]">Navegadores que aceptaron la analítica pero no están en la base (algunos dejaron su correo en un formulario que aún no se sincroniza).</p>
          )}
        </Campo>
        <Campo titulo="Cómo llegó">
          <FilterSelect label="Canal de la primera visita" value={r.canal || ''} onChange={set('canal')} options={opcionesDe(op?.canales || CANAL)} />
          <Texto label="Fuente (contiene)" value={r.fuente || ''} onChange={set('fuente')} placeholder="google, instagram, brevo…" />
          <FilterSelect label="Campaña" value={r.campana || ''} onChange={set('campana')} allLabel="Cualquiera" options={(op?.campanas || []).map((c) => ({ value: c.campana, label: `${c.campana} (${entero(c.n)})` }))} />
          <FilterSelect label="País" value={r.pais || ''} onChange={set('pais')} options={(op?.paises || []).map((p) => ({ value: p.pais, label: `${p.pais} (${entero(p.n)})` }))} />
          <FilterSelect label="Dispositivo" value={r.dispositivo || ''} onChange={set('dispositivo')} options={opcionesDe(op?.dispositivos || DISPOSITIVO)} />
        </Campo>
        <Campo titulo="Qué hizo">
          <FilterSelect label="En los últimos" value={String(r.dias || 90)} onChange={(v) => cambiar({ ...r, dias: Number(v) || 90 })} allLabel="90 días"
            options={[7, 14, 30, 60, 180, 365].map((d) => ({ value: String(d), label: d === 365 ? '365 días (1 año)' : `${d} días` }))} />
          <div>
            <p className="mb-1 text-xs font-semibold text-[var(--aula-muted)]">Visitó alguna de estas áreas</p>
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(op?.areas || {}).filter(([k]) => k !== 'otras').map(([k, a]) => (
                <button key={k} type="button" aria-pressed={areas.includes(k)} onClick={() => alternarArea(k)}
                  className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors ${areas.includes(k)
                    ? 'border-[var(--aula-primary)] bg-[var(--aula-primary-soft)] text-[var(--aula-primary)]'
                    : 'border-[var(--aula-border-strong)] text-[var(--aula-muted)] hover:text-[var(--aula-text)]'}`}>
                  {a.nombre}{a.sensible ? ' *' : ''}
                </button>
              ))}
            </div>
            <p className="mt-1.5 text-xs text-[var(--aula-muted)]">* Salud: de una persona identificada solo se guarda el área, nunca la página.</p>
          </div>
          <FilterSelect label="Y no visitó" value={r.sinArea || ''} onChange={set('sinArea')} allLabel="Sin filtrar"
            options={Object.entries(op?.areas || AREA).map(([value, a]) => ({ value, label: typeof a === 'string' ? a : a.nombre }))} />
          <Texto label="Vio la página (o las de debajo)" value={r.ruta || ''} onChange={set('ruta')} placeholder="/cursos/farmacologia" />
          <FilterSelect label="Hizo este evento" value={r.evento || ''} onChange={set('evento')} allLabel="Cualquiera"
            options={(op?.eventos || []).map((e) => ({ value: e.tipo, label: `${nombreEvento(e.tipo)} (${entero(e.n)})` }))} />
          {r.evento && <Numero label="Al menos estas veces" value={r.eventoMin || ''} min={1} max={1000} onChange={set('eventoMin')} placeholder="1" />}
        </Campo>
        <Campo titulo="Qué tan activo">
          <FilterSelect label="Temperatura" value={r.temperatura || ''} onChange={set('temperatura')} allLabel="Todas"
            options={Object.entries(TEMPERATURA).map(([value, t]) => ({ value, label: t.label }))} />
          <div className="grid grid-cols-2 gap-3">
            <Numero label="Visitas mínimas" value={r.minSesiones} onChange={set('minSesiones')} />
            <Numero label="Acciones clave mín." value={r.minAcciones} onChange={set('minAcciones')} />
            <Numero label="Activo en los últimos (días)" value={r.activoDias} min={1} max={730} onChange={set('activoDias')} />
            <Numero label="Sin volver hace (días)" value={r.inactivoDias} min={1} max={730} onChange={set('inactivoDias')} />
          </div>
          <FilterSelect label="Navegación" value={r.conNavegacion || ''} onChange={set('conNavegacion')} allLabel="Con o sin navegación"
            options={[{ value: 'si', label: 'Con navegación registrada' }, { value: 'no', label: 'Sin navegación registrada' }]} />
          <FilterSelect label="Ordenar por" value={r.orden || 'puntaje'} onChange={(v) => cambiar({ ...r, orden: v || 'puntaje' })} allLabel="Puntaje"
            options={[{ value: 'reciente', label: 'Visita más reciente' }, { value: 'visitas', label: 'Más visitas' }]} />
        </Campo>
      </div>
    </div>
  );
}

function ResumenSegmento({ s }) {
  const items = [
    ['Personas', s.total], ['Aptas para correo comercial', s.aptos], ['Calientes', s.calientes], ['Tibias', s.tibios], ['Con navegación', s.con_navegacion],
  ];
  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-5">
      {items.map(([k, v]) => (
        <div key={k} className="rounded-[var(--aula-radius)] bg-[var(--aula-surface-muted)] px-3 py-2">
          <dt className="text-xs text-[var(--aula-muted)]">{k}</dt>
          <dd className="font-[family-name:var(--aula-font-display)] text-xl font-extrabold tabular-nums">{entero(v)}</dd>
        </div>
      ))}
    </dl>
  );
}

const fichaPersona = (p) => (p.correo ? fichaDe(p.correo) : `${BASE}/persona?visitante=${encodeURIComponent(p.clave.replace(/^v:/, ''))}`);

export default function Personas() {
  const toast = useToast();
  const [params, setParams] = useSearchParams();
  const segmentoId = params.get('segmento');
  const [reglas, setReglasEstado] = useState(() => leerReglas(params));
  const [pagina, setPagina] = useState(1);
  const [guardar, setGuardar] = useState(false);
  const [etiquetar, setEtiquetar] = useState(false);
  const [bajando, setBajando] = useState(false);
  const op = useAsync(({ signal }) => get('/admin/analitica/opciones', { signal }), []).data;

  // Un segmento guardado llega por ?segmento=: sus reglas son el punto de partida.
  const segmento = useAsync(
    ({ signal }) => (segmentoId ? get('/admin/analitica/segmentos', { signal }).then((x) => x.segmentos.find((s) => String(s.id) === segmentoId) || null) : null),
    [segmentoId],
  );
  const cargado = useRef(null);
  useEffect(() => {
    const s = segmento.data;
    if (!s || cargado.current === s.id) return;
    cargado.current = s.id;
    // Si la dirección ya trae reglas (cambios sin guardar), se respetan.
    if (!params.get('r')) { setReglasEstado(s.reglas || {}); setPagina(1); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [segmento.data]);

  const limpias = useMemo(() => reglasLimpias(reglas), [reglas]);
  const clave = JSON.stringify(limpias);
  const quieta = useDebounced(clave, 350);

  const setReglas = (r) => {
    setReglasEstado(r);
    setPagina(1);
    const s = new URLSearchParams(params);
    const json = JSON.stringify(reglasLimpias(r));
    if (json === '{}') s.delete('r'); else s.set('r', json);
    setParams(s, { replace: true });
  };

  const consulta = useAsync(
    ({ signal }) => get(`/admin/analitica/personas?reglas=${encodeURIComponent(quieta)}&pagina=${pagina}`, { signal }),
    [quieta, pagina],
  );
  const d = consulta.data;
  const seg = segmento.data;

  const bajar = async () => {
    setBajando(true);
    try {
      await descargarCsv(limpias, seg?.nombre);
      toast.success('Descarga lista. La exportación quedó en la bitácora.');
    } catch (e) {
      toast.error(e.message);
    } finally {
      setBajando(false);
    }
  };

  const textos = reglasEnTexto(limpias);
  return (
    <div className="space-y-6">
      {seg && (
        <Alert tone="info" title={`Segmento «${seg.nombre}»`} action={<Button variant="ghost" size="sm" icon={RotateCcw} onClick={() => { cargado.current = null; setParams(new URLSearchParams(), { replace: true }); setReglasEstado({}); }}>Empezar de cero</Button>}>
          {seg.descripcion || 'Cambia las reglas y guarda para actualizarlo.'}
        </Alert>
      )}

      <Card title="Puntos de partida" description="Elige uno y ajústalo con las reglas de abajo.">
        <div className="flex flex-wrap gap-2">
          {SUGERIDOS.map((s) => (
            <button key={s.nombre} type="button" onClick={() => setReglas(s.reglas)}
              className="rounded-full border border-[var(--aula-border-strong)] px-3 py-1.5 text-sm font-semibold text-[var(--aula-primary)] hover:border-[var(--aula-primary)] hover:bg-[var(--aula-primary-soft)]">
              {s.nombre}
            </button>
          ))}
        </div>
      </Card>

      <Card
        title="Reglas del segmento"
        description="Todas se cumplen a la vez. Lo que dejas vacío no filtra. Las reglas de «Qué hizo» miran solo la navegación de quienes aceptaron la analítica."
        actions={textos.length ? <Button variant="ghost" size="sm" icon={RotateCcw} onClick={() => setReglas({})}>Quitar reglas</Button> : null}
      >
        <Reglas reglas={reglas} cambiar={setReglas} op={op} />
      </Card>

      <Card
        title={d ? `${entero(d.total)} ${d.total === 1 ? 'persona' : 'personas'}` : 'Personas'}
        description={textos.length ? textos.join(' · ') : 'Sin reglas: toda la base, de la más interesada a la menos.'}
        actions={(
          <>
            <Button variant="secondary" size="sm" icon={Save} onClick={() => setGuardar(true)}>{seg ? 'Guardar cambios' : 'Guardar segmento'}</Button>
            <Button variant="secondary" size="sm" icon={Tag} onClick={() => setEtiquetar(true)} disabled={!d?.total || limpias.tipo === 'visitantes'}>Poner etiqueta</Button>
            <Button variant="secondary" size="sm" icon={Download} onClick={bajar} loading={bajando} disabled={!d?.total}>Descargar CSV</Button>
          </>
        )}
      >
        {d && <div className="mb-4"><ResumenSegmento s={d.resumen} /></div>}
        {d && d.total > 0 && d.resumen.aptos < d.total && limpias.tipo !== 'visitantes' && (
          <p className="mb-4 text-sm text-[var(--aula-muted)]">
            Para una campaña comercial escribe solo a las {entero(d.resumen.aptos)} aptas (activa «Solo aptos para correo comercial»): las demás no dieron permiso o se dieron de baja.
          </p>
        )}
        <DataTable
          rows={d?.personas}
          rowKey="clave"
          loading={consulta.loading}
          error={consulta.error}
          onRetry={consulta.reload}
          caption="Personas del segmento"
          rowHref={fichaPersona}
          empty={<EmptyState icon={UserSearch} title="Nadie cumple estas reglas" description="Quita alguna regla o amplía la ventana de días." />}
          columns={[
            {
              key: 'correo', header: 'Persona',
              render: (p) => (
                <span className="block min-w-[190px] max-w-[280px]">
                  <span className="block font-medium [overflow-wrap:anywhere]">{p.correo || 'Navegador anónimo'}</span>
                  {p.nombre && <span className="block text-xs text-[var(--aula-muted)]">{p.nombre}</span>}
                </span>
              ),
            },
            { key: 'etapa', header: 'Etapa', render: (p) => <Badge tone={p.etapa === 'cliente' ? 'success' : p.etapa === 'estudiante' ? 'accent' : 'neutral'}>{ETAPA[p.etapa] || p.etapa}</Badge> },
            {
              key: 'puntaje', header: 'Interés',
              render: (p) => <span className="inline-flex items-center gap-2 whitespace-nowrap"><Badge tone={TEMPERATURA[p.temperatura]?.tone}>{TEMPERATURA[p.temperatura]?.label}</Badge><span className="tabular-nums text-[var(--aula-muted)]">{p.puntaje}</span></span>,
            },
            { key: 'sesiones', header: 'Visitas', align: 'right', render: (p) => entero(p.sesiones) },
            { key: 'acciones', header: 'Acciones', align: 'right', render: (p) => entero(p.acciones) },
            { key: 'ultimaVisita', header: 'Última visita', render: (p) => <span className="whitespace-nowrap text-[var(--aula-muted)]" title={fechaHora(p.ultimaVisita)}>{p.ultimaVisita ? haceCuanto(p.ultimaVisita) : 'Sin navegación'}</span> },
            { key: 'canal', header: 'Llegó por', render: (p) => <span className="whitespace-nowrap text-[var(--aula-muted)]">{p.canal ? nombreCanal(p.canal) : '—'}</span> },
            {
              key: 'apto', header: 'Correo comercial',
              render: (p) => (p.tipo === 'visitante' ? '—' : p.apto ? <Badge tone="success">Apto</Badge> : <Badge>No</Badge>),
            },
            {
              key: 'etiquetas', header: 'Etiquetas',
              render: (p) => (p.etiquetas.length
                ? <span className="flex max-w-[200px] flex-wrap gap-1">{p.etiquetas.slice(0, 3).map((e) => <Badge key={e} tone="info">{e}</Badge>)}{p.etiquetas.length > 3 && <span className="text-xs text-[var(--aula-muted)]">+{p.etiquetas.length - 3}</span>}</span>
                : <span className="text-[var(--aula-muted)]">—</span>),
            },
          ]}
        />
        {d && <Pagination page={d.pagina} pages={Math.max(1, Math.ceil(d.total / d.porPagina))} total={d.total} pageSize={d.porPagina} onPage={setPagina} />}
      </Card>

      <GuardarSegmento
        abierto={guardar}
        cerrar={() => setGuardar(false)}
        reglas={limpias}
        segmento={seg}
        alGuardar={(s) => {
          setGuardar(false);
          toast.success(`Segmento «${s.nombre}» guardado: ${entero(s.ultimoConteo)} ${s.ultimoConteo === 1 ? 'persona' : 'personas'}.`);
          cargado.current = s.id;
          const n = new URLSearchParams(params);
          n.set('segmento', String(s.id));
          setParams(n, { replace: true });
          segmento.reload();
        }}
      />
      <EtiquetarSegmento
        abierto={etiquetar}
        cerrar={() => setEtiquetar(false)}
        reglas={limpias}
        total={d?.total || 0}
        alEtiquetar={(r, etiqueta) => {
          setEtiquetar(false);
          toast.success(`Etiqueta «${etiqueta}» puesta a ${entero(r.etiquetados)}. ${r.yaTenian ? `${entero(r.yaTenian)} ya la tenían. ` : ''}${r.sinCupo ? `${entero(r.sinCupo)} sin cupo (20 etiquetas).` : ''}`);
          consulta.reload();
        }}
      />
    </div>
  );
}

function GuardarSegmento({ abierto, cerrar, reglas, segmento, alGuardar }) {
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [comoNuevo, setComoNuevo] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(null);
  useEffect(() => {
    if (abierto) { setNombre(segmento?.nombre || ''); setDescripcion(segmento?.descripcion || ''); setComoNuevo(false); setError(null); setEnviando(false); }
  }, [abierto, segmento]);
  const editar = segmento && !comoNuevo;
  const enviar = async (e) => {
    e.preventDefault();
    setEnviando(true);
    setError(null);
    try {
      const cuerpo = { nombre, descripcion, reglas };
      alGuardar(editar ? await put(`/admin/analitica/segmentos/${segmento.id}`, cuerpo) : await post('/admin/analitica/segmentos', cuerpo));
    } catch (err) {
      setError(err);
      setEnviando(false);
    }
  };
  const { fields: errores, general } = errorsFrom(error, ['nombre']);
  return (
    <Modal
      open={abierto}
      onClose={cerrar}
      title={editar ? 'Guardar cambios del segmento' : 'Guardar segmento'}
      description="Queda en «Segmentos» para abrirlo, contarlo o descargarlo cuando quieras. Las personas se recalculan cada vez."
      footer={(
        <>
          <Button variant="ghost" onClick={cerrar}>Cancelar</Button>
          <Button type="submit" form="guardar-segmento" loading={enviando}>{editar ? 'Guardar cambios' : 'Guardar'}</Button>
        </>
      )}
    >
      <form id="guardar-segmento" onSubmit={enviar} className="space-y-4">
        {general && <Alert tone="danger">{general}</Alert>}
        <TextInput label="Nombre" required maxLength={80} value={nombre} onChange={(e) => setNombre(e.target.value)} error={errores.nombre} data-autofocus />
        <TextArea label="Para qué es (opcional)" rows={3} maxLength={300} value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />
        {segmento && <Checkbox label="Guardarlo como un segmento nuevo" checked={comoNuevo} onChange={(e) => setComoNuevo(e.target.checked)} />}
      </form>
    </Modal>
  );
}

function EtiquetarSegmento({ abierto, cerrar, reglas, total, alEtiquetar }) {
  const [etiqueta, setEtiqueta] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(null);
  useEffect(() => { if (abierto) { setEtiqueta(''); setError(null); setEnviando(false); } }, [abierto]);
  const enviar = async (e) => {
    e.preventDefault();
    setEnviando(true);
    setError(null);
    try {
      const limpia = etiqueta.trim().toLowerCase();
      alEtiquetar(await post('/admin/analitica/personas/etiquetar', { reglas, etiqueta: limpia }), limpia);
    } catch (err) {
      setError(err);
      setEnviando(false);
    }
  };
  return (
    <Modal
      open={abierto}
      onClose={cerrar}
      title="Poner una etiqueta a este segmento"
      description={`Se pone en la ficha del CRM de las ${entero(total)} personas del segmento (hasta 5.000). Luego las filtras por esa etiqueta en «Contactos y correos» para escribirles. Queda en la bitácora.`}
      footer={(
        <>
          <Button variant="ghost" onClick={cerrar}>Cancelar</Button>
          <Button type="submit" form="etiquetar-segmento" icon={Tag} loading={enviando} disabled={!etiqueta.trim()}>Poner etiqueta</Button>
        </>
      )}
    >
      <form id="etiquetar-segmento" onSubmit={enviar} className="space-y-4">
        <TextInput label="Etiqueta" hint="Letras, números, espacios y guiones. Por ejemplo: interes farmacologia" required maxLength={40}
          value={etiqueta} onChange={(e) => setEtiqueta(e.target.value)} error={error?.message} data-autofocus />
      </form>
    </Modal>
  );
}

/* ── Segmentos guardados ─────────────────────────────────────── */

export function Segmentos() {
  const toast = useToast();
  const consulta = useAsync(({ signal }) => get('/admin/analitica/segmentos', { signal }), []);
  const [contando, setContando] = useState(null);
  const [borrar, setBorrar] = useState(null);
  const lista = consulta.data?.segmentos;

  const recontar = async (s) => {
    setContando(s.id);
    try {
      const n = await post(`/admin/analitica/segmentos/${s.id}/contar`);
      consulta.setData((d) => ({ segmentos: d.segmentos.map((x) => (x.id === s.id ? { ...x, ultimoConteo: n.ultimoConteo, contadoEl: n.contadoEl } : x)) }));
    } catch (e) {
      toast.error(e.message);
    } finally {
      setContando(null);
    }
  };

  if (consulta.error) return <ErrorState error={consulta.error} onRetry={consulta.reload} />;
  if (!lista) return <LoadingBlock rows={4} />;
  if (!lista.length) {
    return (
      <EmptyState
        icon={Layers}
        title="Aún no hay segmentos guardados"
        description="Arma uno en «Personas» con las reglas que quieras y guárdalo para volver a él."
        action={<Button to={`${BASE}/personas`} icon={UserSearch}>Armar un segmento</Button>}
      />
    );
  }
  return (
    <div className="space-y-4">
      <ul className="grid gap-4 lg:grid-cols-2">
        {lista.map((s) => (
          <li key={s.id} className="flex flex-col gap-3 rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-[var(--aula-surface)] p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <Link to={`${BASE}/personas?segmento=${s.id}`} className="text-base font-bold hover:text-[var(--aula-primary)]">{s.nombre}</Link>
                {s.descripcion && <p className="mt-0.5 text-sm text-[var(--aula-muted)]">{s.descripcion}</p>}
              </div>
              <p className="shrink-0 text-right">
                <span className="block font-[family-name:var(--aula-font-display)] text-2xl font-extrabold tabular-nums">{s.ultimoConteo === null ? '—' : entero(s.ultimoConteo)}</span>
                <span className="block text-xs text-[var(--aula-muted)]">{s.contadoEl ? `personas · ${haceCuanto(s.contadoEl)}` : 'sin contar'}</span>
              </p>
            </div>
            <ul className="flex flex-wrap gap-1.5">
              {(reglasEnTexto(s.reglas).length ? reglasEnTexto(s.reglas) : ['Toda la base']).map((t) => <li key={t}><Badge>{t}</Badge></li>)}
            </ul>
            <div className="mt-auto flex flex-wrap gap-2 pt-1">
              <Button size="sm" variant="soft" icon={UserSearch} to={`${BASE}/personas?segmento=${s.id}`}>Abrir</Button>
              <Button size="sm" variant="ghost" icon={RefreshCw} loading={contando === s.id} onClick={() => recontar(s)}>Contar ahora</Button>
              <Button size="sm" variant="ghost" icon={Trash2} onClick={() => setBorrar(s)}>Borrar</Button>
            </div>
          </li>
        ))}
      </ul>
      <ConfirmDialog
        open={Boolean(borrar)}
        onClose={() => setBorrar(null)}
        title={`¿Borrar el segmento «${borrar?.nombre}»?`}
        description="Se borran solo las reglas guardadas. Las personas, sus fichas y las etiquetas que ya pusiste no cambian."
        confirmLabel="Borrar segmento"
        tone="danger"
        onConfirm={async () => {
          await del(`/admin/analitica/segmentos/${borrar.id}`);
          consulta.setData((d) => ({ segmentos: d.segmentos.filter((x) => x.id !== borrar.id) }));
          toast.success('Segmento borrado.');
        }}
      />
    </div>
  );
}
