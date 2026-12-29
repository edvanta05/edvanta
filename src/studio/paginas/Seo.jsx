/** Salud del sitio en buscadores: títulos y descripciones, enlaces, redirecciones y enlaces internos por agregar. */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Plus, RefreshCw, Trash2 } from 'lucide-react';
import { analizarMetadatos } from '../../../api/lib/aula/studio/seo/metadatos.js';
import { sugerirEnlaces } from '../../../api/lib/aula/studio/seo/sugerencias.js';
import { useAsync, useTableState } from '../../aula/hooks';
import { fmtDate, plural } from '../../aula/labels';
import { Button, IconButton } from '../../aula/ui/Button';
import { ConfirmDialog, Modal } from '../../aula/ui/Dialog';
import { errorsFrom, TextInput } from '../../aula/ui/Form';
import { PageHeader } from '../../aula/ui/Page';
import { Alert, EmptyState, ErrorState, LoadingBlock } from '../../aula/ui/States';
import { DataTable, FilterSelect, Pagination, SearchInput } from '../../aula/ui/Table';
import { useToast } from '../../aula/ui/Toast';
import { del, get, post, useStudioGet } from '../api';
import { useStudio } from '../contexto';
import { textoYEnlaces, usePaginas } from '../seo/paginas';
import { SinAlcance } from './Seccion';

const VISTAS = [['metadatos', 'Títulos y descripciones'], ['enlaces', 'Enlaces'], ['redirecciones', 'Redirecciones'], ['internos', 'Enlaces internos']];
const SECCION = { articulo: 'articulos', monografia: 'vademecum', caso_clinico: 'casos', guia: 'guias', recurso: 'recursos', herramienta: 'herramientas', comunidad: 'comunidades', contigo: 'contigo', institucion: 'instituciones', landing: 'landings', marketing: 'marketing', ruta: 'rutas' };
/** Se abre en Studio si ya está; si no, en su sección, donde se trae al editarla. */
const abrirEn = (p) => (p.id ? `/studio/contenido/${p.id}` : SECCION[p.tipo] ? `/studio/${SECCION[p.tipo]}?q=${encodeURIComponent(p.ruta)}` : null);
const Pagina = ({ p }) => {
  const a = abrirEn(p);
  return <li className="flex items-center justify-between gap-3 py-1.5 text-sm"><span className="min-w-0"><span className="block truncate font-medium">{p.nombre || p.titulo || p.ruta}</span><span className="block break-all text-xs text-[var(--aula-muted)]">{p.ruta}</span></span><span className="flex shrink-0 items-center gap-1">{a && <Button size="sm" variant="ghost" to={a}>Editar</Button>}<a href={p.ruta} target="_blank" rel="noopener" aria-label={`Ver ${p.ruta} en el sitio`} className="studio-icono"><ExternalLink className="h-4 w-4" aria-hidden="true" /></a></span></li>;
};

const DE = [['titulosRepetidos', 'Títulos repetidos'], ['descripcionesRepetidas', 'Descripciones repetidas'], ['sinTitulo', 'Sin título'], ['sinDescripcion', 'Sin descripción']];
const POR_PAGINA = 20;
function Metadatos() {
  const t = useTableState({ que: 'titulosRepetidos' });
  const { data, error, reload } = usePaginas();
  const a = useMemo(() => (data ? analizarMetadatos(data) : null), [data]);
  if (error) return <ErrorState error={error} onRetry={reload} />;
  if (!a) return <LoadingBlock rows={6} label="Leyendo todas las páginas del sitio" />;
  const lista = a[t.state.que] || [];
  const q = t.state.q.toLowerCase();
  const filtrada = q ? lista.filter((x) => JSON.stringify([x.texto, x.ruta, x.nombre, x.paginas?.map((p) => p.ruta)]).toLowerCase().includes(q)) : lista;
  const paginas = Math.max(1, Math.ceil(filtrada.length / POR_PAGINA));
  const pagina = Math.min(paginas, Number(t.state.page) || 1);
  const enPagina = filtrada.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);
  return (
    <>
      <p className="mb-4 text-sm text-[var(--aula-muted)]">{a.total.toLocaleString('es-CO')} páginas que pueden aparecer en Google. Las ocultas no cuentan.</p>
      <div role="group" aria-label="Qué revisar" className="mb-5 grid grid-cols-2 gap-2 lg:grid-cols-4">
        {DE.map(([k, n]) => (
          <button key={k} type="button" aria-pressed={t.state.que === k} onClick={() => t.update({ que: k })} className={`flex flex-col rounded-2xl border px-4 py-3 text-left ${t.state.que === k ? 'border-[var(--studio-morado)] bg-[var(--studio-suave)]' : 'border-[var(--aula-border)] bg-white hover:bg-[var(--aula-surface-muted)]'}`}>
            <span className="text-2xl font-extrabold tabular-nums">{a[k].length.toLocaleString('es-CO')}</span><span className="text-sm text-[var(--aula-muted)]">{n}</span>
          </button>
        ))}
      </div>
      {lista.length > POR_PAGINA && <SearchInput className="mb-4 max-w-md" value={t.state.q} onChange={(v) => t.update({ q: v })} placeholder="Texto o dirección" />}
      {!enPagina.length ? <EmptyState title={q ? 'Nada coincide' : 'Todo en orden'} description={q ? null : 'No hay páginas con este problema.'} /> : enPagina[0].paginas ? (
        <ul className="flex flex-col gap-3">{enPagina.map((g) => (
          <li key={g.paginas[0].ruta}><details className="rounded-2xl border border-[var(--aula-border)] bg-white" open={enPagina.length <= 3}>
            <summary className="flex cursor-pointer items-baseline justify-between gap-4 px-4 py-3 text-sm"><span className="min-w-0 font-semibold">{g.texto}</span><span className="shrink-0 text-xs text-[var(--aula-muted)]">{g.paginas.length} páginas</span></summary>
            <ul className="divide-y divide-[var(--aula-border)] border-t border-[var(--aula-border)] px-4 py-1">{g.paginas.slice(0, 30).map((p) => <Pagina key={p.ruta} p={p} />)}{g.paginas.length > 30 && <li className="py-2 text-sm text-[var(--aula-muted)]">y {g.paginas.length - 30} más</li>}</ul>
          </details></li>))}
        </ul>
      ) : <ul className="divide-y divide-[var(--aula-border)] rounded-2xl border border-[var(--aula-border)] px-4 py-1">{enPagina.map((p) => <Pagina key={p.ruta} p={p} />)}</ul>}
      <Pagination page={pagina} pages={paginas} total={filtrada.length} pageSize={POR_PAGINA} onPage={(page) => t.update({ page }, { resetPage: false })} />
    </>
  );
}

const ESTADO_ENLACE = { roto: 'Rotos', no_comprobable: 'Sin respuesta clara', bien: 'Funcionan', sin_revisar: 'Sin revisar' };
function Enlaces() {
  const { puede } = useStudio();
  const toast = useToast();
  const t = useTableState({ estado: 'roto' });
  const { data, error, loading, reload } = useStudioGet(`/seo/enlaces?estado=${t.state.estado}&page=${t.state.page || 1}`);
  const [avance, setAvance] = useState(null);
  const [una, setUna] = useState(null);
  const parar = useRef(false);
  useEffect(() => () => { parar.current = true; }, []);
  const revisar = async () => {
    parar.current = false;
    let hechos = 0; let roto = 0;
    setAvance({ hechos, roto, quedan: null });
    try {
      for (;;) {
        const r = await post('/seo/enlaces/revisar', {});
        hechos += r.revisados; roto += r.roto;
        if (!r.revisados || !r.quedan || parar.current) break;
        setAvance({ hechos, roto, quedan: r.quedan });
      }
      toast.success(hechos ? `${plural(hechos, 'enlace revisado', 'enlaces revisados')}, ${plural(roto, 'roto')}.` : 'Todos se revisaron hace menos de una semana.');
    } catch (e) { toast.error(e.message); }
    setAvance(null); reload();
  };
  const otraVez = async (url) => { setUna(url); try { await post('/seo/enlaces/revisar', { url }); reload(); } catch (e) { toast.error(e.message); } setUna(null); };
  if (error) return <ErrorState error={error} onRetry={reload} />;
  const r = data?.resumen;
  return (
    <>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-wrap items-end gap-3">
          <FilterSelect label="Mostrar" allLabel="Rotos" value={t.state.estado === 'roto' ? '' : t.state.estado} onChange={(estado) => t.update({ estado })} options={Object.entries(ESTADO_ENLACE).filter(([k]) => k !== 'roto').map(([value, label]) => ({ value, label }))} />
          {r && <p className="pb-2.5 text-sm text-[var(--aula-muted)]">{plural(r.total, 'enlace')} en los contenidos de Studio: {plural(r.rotos, 'roto')}, {r.sinRevisar} sin revisar.</p>}
        </div>
        {puede('seo.editar') && (avance ? <span className="flex items-center gap-3 text-sm"><span role="status">{avance.hechos} revisados{avance.quedan ? `, quedan ${avance.quedan}` : ''}</span><Button size="sm" variant="secondary" onClick={() => { parar.current = true; }}>Detener</Button></span> : <Button size="sm" icon={RefreshCw} disabled={!r?.total} onClick={revisar}>Revisar los enlaces</Button>)}
      </div>
      <DataTable caption="Enlaces" rowKey="url" rows={data?.items} loading={loading}
        empty={<EmptyState title={r?.total ? 'Ninguno' : 'Todavía no hay enlaces que revisar'} description={r?.total ? (t.state.estado === 'roto' && r.sinRevisar ? `Hay ${r.sinRevisar} sin revisar.` : null) : 'Aparecen aquí cuando un contenido de Studio tiene enlaces.'} />}
        columns={[
          { key: 'url', header: 'Enlace', className: 'min-w-64', render: (x) => <><a href={x.url} target="_blank" rel="noopener noreferrer" className="break-all font-medium hover:underline">{x.url}</a>{(x.detalle || x.codigo) && <span className="block text-xs text-[var(--aula-muted)]">{x.detalle || `Respondió ${x.codigo}`}</span>}</> },
          { key: 'contenidos', header: 'Dónde está', className: 'min-w-48', render: (x) => <ul>{x.contenidos.slice(0, 3).map((c) => <li key={c.id}><Link to={`/studio/contenido/${c.id}`} className="font-medium text-[var(--studio-morado)] hover:underline">{c.titulo}</Link></li>)}{x.contenidos.length > 3 && <li className="text-xs text-[var(--aula-muted)]">y {x.contenidos.length - 3} más</li>}</ul> },
          { key: 'revisadoEn', header: 'Revisado', render: (x) => <span className="whitespace-nowrap">{x.revisadoEn ? fmtDate(x.revisadoEn) : 'No'}</span> },
          ...(puede('seo.editar') ? [{ key: 'a', header: <span className="sr-only">Acciones</span>, align: 'right', render: (x) => <IconButton size="sm" icon={RefreshCw} label={`Revisar ${x.url}`} loading={una === x.url} disabled={Boolean(avance)} onClick={() => otraVez(x.url)} /> }] : [])]} />
      {data && <Pagination page={data.page} pages={data.pages} total={data.total} pageSize={data.pageSize} onPage={(page) => t.update({ page }, { resetPage: false })} />}
    </>
  );
}

function Redirecciones() {
  const { puede } = useStudio();
  const toast = useToast();
  const { data, error, loading, reload } = useStudioGet('/redirecciones');
  const [nueva, setNueva] = useState(null);
  const [fallo, setFallo] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const [quitar, setQuitar] = useState(null);
  if (error) return <ErrorState error={error} onRetry={reload} />;
  const { fields, general } = errorsFrom(fallo, ['desde', 'hacia']);
  const enviar = async (e) => {
    e.preventDefault(); setOcupado(true); setFallo(null);
    try { await post('/seo/redirecciones', nueva); toast.success('Redirección creada.'); setNueva(null); reload(); } catch (err) { setFallo(err); }
    setOcupado(false);
  };
  return (
    <>
      <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
        <p className="max-w-prose text-sm text-[var(--aula-muted)]">Quien abre la dirección antigua llega a la nueva. Al cambiar la dirección de un contenido se crea sola. Google la ve después del siguiente despliegue del sitio.</p>
        {puede('seo.editar') && <Button size="sm" icon={Plus} onClick={() => { setFallo(null); setNueva({ desde: '', hacia: '' }); }}>Crear</Button>}
      </div>
      <DataTable caption="Redirecciones" rowKey="desde" rows={data?.redirecciones} loading={loading} empty={<EmptyState title="No hay redirecciones" />}
        columns={[{ key: 'desde', header: 'Dirección antigua', render: (x) => <span className="break-all">{x.desde}</span> }, { key: 'hacia', header: 'Lleva a', render: (x) => <a href={x.hacia} target="_blank" rel="noopener" className="break-all font-medium hover:underline">{x.hacia}</a> }, { key: 'creadaEn', header: 'Creada', render: (x) => fmtDate(x.creadaEn) },
          ...(puede('seo.editar') ? [{ key: 'a', header: <span className="sr-only">Acciones</span>, align: 'right', render: (x) => <IconButton size="sm" icon={Trash2} label={`Quitar la redirección de ${x.desde}`} onClick={() => setQuitar(x)} /> }] : [])]} />
      {nueva && (
        <Modal open size="sm" onClose={() => setNueva(null)} dismissable={!ocupado} title="Crear una redirección" footer={<><Button variant="ghost" disabled={ocupado} onClick={() => setNueva(null)}>Cancelar</Button><Button type="submit" form="st-redir" loading={ocupado}>Crear</Button></>}>
          <form id="st-redir" onSubmit={enviar} noValidate className="flex flex-col gap-4">
            <TextInput label="Dirección antigua" placeholder="/articulos/direccion-antigua" value={nueva.desde} error={fields.desde} onChange={(e) => setNueva({ ...nueva, desde: e.target.value })} data-autofocus />
            <TextInput label="Lleva a" placeholder="/articulos/direccion-nueva" value={nueva.hacia} error={fields.hacia} onChange={(e) => setNueva({ ...nueva, hacia: e.target.value })} />
            {general && <Alert tone="danger">{general}</Alert>}
          </form>
        </Modal>
      )}
      <ConfirmDialog open={Boolean(quitar)} onClose={() => setQuitar(null)} tone="danger" title="¿Quitar la redirección?" description={`Quien abra ${quitar?.desde} ya no llegará a ${quitar?.hacia}.`} confirmLabel="Quitar" onConfirm={async () => { await del(`/seo/redirecciones?desde=${encodeURIComponent(quitar.desde)}`); setQuitar(null); reload(); }} />
    </>
  );
}

/** Por contenido: las páginas que su texto nombra y no enlaza. Se lee de a diez para no pedir todo a la vez. */
function Internos() {
  const t = useTableState({ orden: 'reciente' });
  const paginas = usePaginas();
  const { data, error, reload } = useStudioGet(`/contenidos?formato=documento,monografia&pageSize=10&orden=reciente&page=${t.state.page || 1}&q=${encodeURIComponent(t.state.q)}`);
  const items = data?.items || [];
  const clave = items.map((c) => c.id).join(',');
  const textos = useAsync(({ signal }) => Promise.all(items.map((c) => get(`/contenidos/${c.id}`, { signal }))), [clave]);
  const destinos = useMemo(() => (paginas.data || []).filter((p) => p.indexar !== false && (p.origen === 'sitio' || p.publicado)), [paginas.data]);
  const filas = useMemo(() => (textos.data && paginas.data ? textos.data.map((c) => ({ c, s: sugerirEnlaces({ ...textoYEnlaces(c.datos), ruta: c.ruta, paginas: destinos, max: 6 }) })) : null), [textos.data, destinos, paginas.data]);
  const fallo = error || paginas.error || textos.error;
  if (fallo) return <ErrorState error={fallo} onRetry={() => { reload(); paginas.reload(); textos.reload(); }} />;
  return (
    <>
      <p className="mb-4 max-w-prose text-sm text-[var(--aula-muted)]">Páginas del sitio que un artículo o monografía de Studio nombra y todavía no enlaza. Solo coincidencias exactas; decide si el enlace ayuda a quien lee.</p>
      <SearchInput className="mb-4 max-w-md" value={t.state.q} onChange={(q) => t.update({ q })} placeholder="Título del contenido" />
      {!data || (items.length > 0 && !filas) ? <LoadingBlock rows={5} label="Buscando enlaces" /> : !items.length ? <EmptyState title="No hay contenidos en esta página" description={t.state.q ? null : 'Trae artículos o monografías a Studio para ver qué podrían enlazar.'} /> : (
        <ul className="divide-y divide-[var(--aula-border)] rounded-2xl border border-[var(--aula-border)] px-4">
          {filas.map(({ c, s }) => (
            <li key={c.id} className="grid gap-x-6 gap-y-2 py-4 md:grid-cols-2">
              <div><Link to={`/studio/contenido/${c.id}`} className="font-semibold hover:text-[var(--studio-morado)] hover:underline">{c.titulo}</Link><span className="block break-all text-xs text-[var(--aula-muted)]">{c.ruta}</span></div>
              {s.length ? <ul className="flex flex-col gap-1 text-sm">{s.map((x) => <li key={x.ruta}><a href={x.ruta} target="_blank" rel="noopener" className="break-all font-medium hover:underline">{x.ruta}</a> <span className="text-xs text-[var(--aula-muted)]">«{x.termino}», {plural(x.veces, 'vez', 'veces')}</span></li>)}</ul> : <p className="text-sm text-[var(--aula-muted)]">Nada por agregar.</p>}
            </li>
          ))}
        </ul>
      )}
      {data && <Pagination page={data.page} pages={data.pages} total={data.total} pageSize={data.pageSize} onPage={(page) => t.update({ page }, { resetPage: false })} />}
    </>
  );
}

function Paneles() {
  const t = useTableState({ vista: 'metadatos' });
  const vista = VISTAS.some(([k]) => k === t.state.vista) ? t.state.vista : 'metadatos';
  const Vista = { metadatos: Metadatos, enlaces: Enlaces, redirecciones: Redirecciones, internos: Internos }[vista];
  return (
    <>
      <PageHeader title="SEO" description="Lo que ven los buscadores y lo que conviene arreglar." />
      <nav aria-label="Secciones de SEO" className="mb-5 overflow-x-auto border-b border-[var(--aula-border)]">
        <ul className="flex min-w-max gap-1">{VISTAS.map(([k, n]) => <li key={k}><Link to={`?vista=${k}`} aria-current={vista === k ? 'page' : undefined} className={`-mb-px inline-flex h-11 items-center border-b-[3px] px-3 text-sm font-semibold ${vista === k ? 'border-[var(--studio-morado)] text-[var(--studio-morado)]' : 'border-transparent text-[var(--aula-muted)] hover:text-[var(--aula-text)]'}`}>{n}</Link></li>)}</ul>
      </nav>
      <Vista key={vista} />
    </>
  );
}

export default function Seo() {
  const { cursos } = useStudio();
  return cursos ? <SinAlcance titulo="SEO" /> : <Paneles />;
}
