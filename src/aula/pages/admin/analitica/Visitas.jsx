/**
 * Visitas (/aula/admin/analitica/visitas): quién está ahora y las visitas
 * una por una. Y el recorrido de una visita (/aula/admin/analitica/visita/:id).
 */
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Radio, RefreshCw } from 'lucide-react';
import { get } from '../../../api';
import { entero } from '../../../formato';
import { useAsync } from '../../../hooks';
import { Link } from '../../../navegacion';
import { Badge } from '../../../ui/Badge';
import { Button } from '../../../ui/Button';
import { BarrasHorizontales, COLOR } from '../../../ui/Graficas';
import { Card, StatCard } from '../../../ui/Page';
import { DataTable, FilterSelect } from '../../../ui/Table';
import { EmptyState, ErrorState, LoadingBlock } from '../../../ui/States';
import { Recientes, fichaDe } from './Comportamiento';
import {
  CANAL, DISPOSITIVO, Lista, SubEncabezado, datosEnLinea, duracion, fechaHora, hora, haceCuanto, nombreArea, nombreCanal, nombreEvento, nombreRuta,
  usePeriodo,
} from './comun';

const BASE = '/aula/admin/analitica';

function EnVivo() {
  const consulta = useAsync(({ signal }) => get('/admin/analitica/en-vivo', { signal }), []);
  const { reload } = consulta;
  // Se actualiza solo cada 30 segundos mientras la pestaña está a la vista.
  useEffect(() => {
    const t = setInterval(() => { if (document.visibilityState === 'visible') reload(); }, 30_000);
    return () => clearInterval(t);
  }, [reload]);
  const v = consulta.data;
  return (
    <Card
      title="Ahora en el sitio"
      description="Visitas con actividad en los últimos 5 minutos. Se actualiza sola cada 30 segundos."
      actions={<Button variant="ghost" size="sm" icon={RefreshCw} onClick={reload} loading={consulta.loading && Boolean(v)}>Actualizar</Button>}
    >
      {consulta.error && <ErrorState error={consulta.error} onRetry={reload} />}
      {!v && !consulta.error && <LoadingBlock rows={3} />}
      {v && (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="flex items-center gap-3">
              <span className="relative flex h-3 w-3" aria-hidden="true">
                {v.total > 0 && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--aula-success)] opacity-60" />}
                <span className="relative inline-flex h-3 w-3 rounded-full bg-[var(--aula-success)]" />
              </span>
              <p><span className="font-[family-name:var(--aula-font-display)] text-4xl font-extrabold tabular-nums">{entero(v.total)}</span>
                <span className="ml-2 text-sm text-[var(--aula-muted)]">{v.total === 1 ? 'visita activa' : 'visitas activas'}</span></p>
            </div>
            <div>
              <h3 className="mb-3 text-sm font-bold">En qué página están</h3>
              <BarrasHorizontales filas={v.paginas.map((p) => ({ clave: p.ruta, nombre: nombreRuta(p.ruta), valor: p.n, texto: entero(p.n) }))} vacio="Nadie en este momento." />
            </div>
            <div>
              <h3 className="mb-3 text-sm font-bold">Por dónde llegaron</h3>
              <BarrasHorizontales color={COLOR.guias} filas={v.canales.map((c) => ({ clave: c.canal, nombre: nombreCanal(c.canal), valor: c.n, texto: entero(c.n) }))} vacio="Nadie en este momento." />
            </div>
          </div>
          <div>
            <h3 className="mb-2 text-sm font-bold">Últimos 30 minutos</h3>
            <Recientes filas={v.recientes} />
          </div>
        </div>
      )}
    </Card>
  );
}

export default function Visitas() {
  const [dias] = usePeriodo();
  const [canal, setCanal] = useState('');
  const [identificadas, setIdentificadas] = useState('');
  const consulta = useAsync(
    ({ signal }) => get(`/admin/analitica/sesiones?dias=${dias}${canal ? `&canal=${canal}` : ''}${identificadas ? '&identificadas=1' : ''}`, { signal }),
    [dias, canal, identificadas],
  );
  const sesiones = consulta.data?.sesiones;
  return (
    <div className="space-y-6">
      <EnVivo />
      <Card title="Visitas una por una" description="Las 150 más recientes del periodo. Abre una para ver su recorrido página por página.">
        <div className="mb-4 flex flex-wrap gap-3">
          <FilterSelect label="Canal" value={canal} onChange={setCanal} options={Object.entries(CANAL).map(([value, label]) => ({ value, label }))} />
          <FilterSelect label="Quién" value={identificadas} onChange={setIdentificadas} allLabel="Todas las visitas" options={[{ value: '1', label: 'Solo con correo' }]} />
        </div>
        <DataTable
          rows={sesiones}
          loading={consulta.loading}
          error={consulta.error}
          onRetry={consulta.reload}
          caption="Visitas del periodo"
          rowHref={(s) => `${BASE}/visita/${s.id}`}
          empty={<EmptyState icon={Radio} title="Sin visitas" description="No hay visitas con estos filtros en el periodo." />}
          columns={[
            { key: 'inicio_el', header: 'Inicio', render: (s) => <span className="whitespace-nowrap">{fechaHora(s.inicio_el)}</span> },
            {
              key: 'entrada', header: 'Entró por',
              render: (s) => (
                <span className="block max-w-[280px]">
                  <span className="block break-all">{nombreRuta(s.entrada) === '—' ? nombreArea(s.area_entrada) : nombreRuta(s.entrada)}</span>
                  {s.salida && s.salida !== s.entrada && <span className="block break-all text-xs text-[var(--aula-muted)]">Salió por {nombreRuta(s.salida)}</span>}
                </span>
              ),
            },
            { key: 'paginas', header: 'Páginas', align: 'right', render: (s) => entero(s.paginas) },
            { key: 'segundos', header: 'Duración', align: 'right', render: (s) => <span className="whitespace-nowrap">{duracion(s.segundos)}</span> },
            {
              key: 'canal', header: 'Canal',
              render: (s) => (
                <span className="block">
                  <span className="block whitespace-nowrap">{nombreCanal(s.canal)}</span>
                  {(s.fuente || s.campana) && <span className="block break-all text-xs text-[var(--aula-muted)]">{[s.fuente, s.campana].filter(Boolean).join(' · ')}</span>}
                </span>
              ),
            },
            { key: 'pais', header: 'Desde', render: (s) => <span className="whitespace-nowrap text-[var(--aula-muted)]">{[s.pais, DISPOSITIVO[s.dispositivo] || s.dispositivo].filter(Boolean).join(' · ')}</span> },
            {
              key: 'correo', header: 'Quién',
              render: (s) => (s.correo
                ? <Link to={fichaDe(s.correo)} className="font-medium text-[var(--aula-primary)] [overflow-wrap:anywhere] hover:underline">{s.correo}</Link>
                : <span className="text-[var(--aula-muted)]">{s.con_permiso ? 'Sin correo' : 'Anónimo'}</span>),
            },
          ]}
        />
      </Card>
    </div>
  );
}

/* ── Una visita ──────────────────────────────────────────────── */

export function Visita() {
  const { id } = useParams();
  const consulta = useAsync(({ signal }) => get(`/admin/analitica/sesiones/${encodeURIComponent(id)}`, { signal }), [id]);
  if (consulta.error) return <ErrorState error={consulta.error} onRetry={consulta.reload} />;
  if (!consulta.data) return <LoadingBlock rows={5} />;
  const { sesion: s, eventos } = consulta.data;
  const visibles = eventos.filter((e) => e.tipo !== 'lectura');
  return (
    <div className="space-y-6">
      <SubEncabezado
        volver={{ to: `${BASE}/visitas`, label: 'Visitas' }}
        titulo={`Visita del ${fechaHora(s.inicio_el)}`}
        descripcion={`${nombreCanal(s.canal)}${s.fuente ? ` · ${s.fuente}` : ''}${s.campana ? ` · campaña ${s.campana}` : ''} · última actividad ${haceCuanto(s.fin_el)}`}
        acciones={s.correo ? <Button variant="secondary" size="sm" to={fichaDe(s.correo)}>Ver a esta persona</Button> : null}
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Páginas" value={entero(s.paginas)} />
        <StatCard label="Acciones" value={entero(s.eventos)} hint="Clics, formularios, descargas…" />
        <StatCard label="Duración" value={duracion(s.segundos)} hint={`De ${hora(s.inicio_el)} a ${hora(s.fin_el)}`} />
        <StatCard label="Desde" value={s.pais || '—'} hint={[DISPOSITIVO[s.dispositivo] || s.dispositivo, s.sistema, s.navegador, s.idioma].filter(Boolean).join(' · ')} />
      </div>
      {s.referente && <p className="text-sm text-[var(--aula-muted)]">Venía de <strong className="text-[var(--aula-text)]">{s.referente}</strong>.</p>}
      <Card title="Recorrido" description="En orden. El tiempo de cada página se cuenta mientras la pestaña está a la vista.">
        <Lista
          columnas={[
            { titulo: 'Hora', valor: (e) => hora(e.creado_el), clase: 'whitespace-nowrap text-[var(--aula-muted)]' },
            {
              titulo: 'Qué hizo',
              valor: (e) => (
                <span className="flex flex-wrap items-center gap-2">
                  <span className="font-medium">{nombreEvento(e.tipo)}</span>
                  {e.tipo === 'pagina' && e.datos?.scroll ? <Badge>Bajó {e.datos.scroll} %</Badge> : null}
                </span>
              ),
            },
            {
              titulo: 'Dónde',
              valor: (e) => (
                <span className="block">
                  <span className="block break-all">{e.ruta || `${nombreArea(e.area)} (sin detalle)`}</span>
                  {e.titulo && <span className="block text-xs text-[var(--aula-muted)]">{e.titulo}</span>}
                  {e.tipo !== 'pagina' && datosEnLinea(e.datos) && <span className="block text-xs text-[var(--aula-muted)]">{datosEnLinea(e.datos)}</span>}
                </span>
              ),
            },
            { titulo: 'Tiempo', valor: (e) => (e.tipo === 'pagina' && e.segundos ? duracion(e.segundos) : ''), derecha: true },
          ]}
          filas={visibles}
          clave={(e) => e.id}
          vacio="Esta visita no tiene eventos guardados (pueden haberse depurado)."
        />
      </Card>
    </div>
  );
}
