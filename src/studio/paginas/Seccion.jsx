/**
 * Una sección de contenido: lo que está en Studio y lo que solo está en el
 * sitio, en una tabla. Lo del sitio vive en el código; al editarlo se crea
 * aquí un borrador igual y el sitio no cambia hasta que se publica.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Archive, Copy, Download, ExternalLink, FileText, Pencil, Plus, RotateCcw } from 'lucide-react';
import { useAsync, useTableState } from '../../aula/hooks';
import { fmtDate, plural } from '../../aula/labels';
import { Button } from '../../aula/ui/Button';
import { Modal } from '../../aula/ui/Dialog';
import { errorsFrom, Select, TextInput } from '../../aula/ui/Form';
import { ActionMenu } from '../../aula/ui/Menu';
import { PageHeader, ProgressBar } from '../../aula/ui/Page';
import { Alert, EmptyState, ErrorState, LoadingBlock } from '../../aula/ui/States';
import { DataTable, FilterSelect, Pagination, SearchInput, useSelection } from '../../aula/ui/Table';
import { useToast } from '../../aula/ui/Toast';
import { slugify } from '../../lib/slug';
import { post, useStudioGet } from '../api';
import { cargarCatalogo } from '../catalogo';
import Estado from '../componentes/Estado';
import { useStudio } from '../contexto';
import { DialogoEstado } from '../editor/Flujo';

const POR_PAGINA = 25;
const BASE = { articulo: '/articulos/', monografia: '/vademecum/' };
const DE_QUE_ES = {
  monografia: 'Monografías y grupos farmacológicos, con sus fuentes.', articulo: 'Artículos del sitio y los que se escriben en Studio.', caso_clinico: 'Casos interactivos del sitio (sus textos) y casos nuevos.',
  guia: 'Guías de venta y ebooks del sitio (sus textos) y guías nuevas.', recurso: 'Páginas con material para descargar.', herramienta: 'Los textos de la página de cada herramienta.', comunidad: 'Los textos de cada comunidad de pacientes.',
  contigo: 'Enfermedades, medicamentos, biblioteca de salud y rutas de cuidado.', institucion: 'Paquetes, áreas de capacitación y visita médica.', landing: 'Políticas editoriales del sitio y landings nuevas.', marketing: 'Servicios, programas y la escuela de marketing.',
  ruta: 'Los textos de cada ruta de aprendizaje.', escuela: 'Los textos de cada escuela.',
};
const normal = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const nada = async () => {};

/** Una fila por dirección: lo de Studio manda y se completa con lo del sitio. */
export function unir(deStudio, delSitio) {
  const sitio = new Map(delSitio.map((p) => [p.slug, p]));
  const filas = deStudio.map((c) => { const p = sitio.get(c.slug); sitio.delete(c.slug); return { ...c, clave: `s${c.id}`, categoria: p?.categoria || c.categoria, sitio: p || null }; });
  for (const p of delSitio) if (sitio.has(p.slug)) filas.push({ clave: p.ruta, slug: p.slug, ruta: p.ruta, titulo: p.nombre || p.titulo, categoria: p.categoria, estado: 'sitio', formato: p.formato, publicado: true, sitio: p, actualizadoEn: p.actualizado || null });
  return filas;
}

function Crear({ tipo, nombre, filas, categorias, onCerrar }) {
  const ir = useNavigate();
  const { data } = useStudioGet('/plantillas');
  const [f, setF] = useState({ titulo: '', slug: '', categoria: '', plantillaId: '' });
  const [propia, setPropia] = useState(false);
  const [error, setError] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const base = BASE[tipo] || '/p/';
  const slug = propia ? f.slug : slugify(f.titulo).slice(0, 90).replace(/-+$/, '');
  const ocupada = slug ? filas.find((x) => x.ruta === base + slug) : null;
  const { fields, general } = errorsFrom(error, ['titulo', 'slug', 'categoria']);
  const plantillas = (data?.plantillas || []).filter((p) => p.clase === 'plantilla' && p.tipo === tipo);
  const enviar = async (e) => {
    e.preventDefault();
    if (!f.titulo.trim()) { setError({ message: 'Escribe el título.', field: 'titulo' }); return; }
    if (ocupada) return;
    setOcupado(true); setError(null);
    try { ir(`/studio/contenido/${(await post('/contenidos', { tipo, titulo: f.titulo, slug, categoria: f.categoria, ...(tipo === 'articulo' || tipo === 'monografia' ? {} : { audiencia: 'general' }), ...(f.plantillaId ? { plantillaId: f.plantillaId } : {}) })).id}`); } catch (err) { setError(err); setOcupado(false); }
  };
  return (
    <Modal open onClose={onCerrar} dismissable={!ocupado} title={`Crear ${nombre.toLowerCase()}`} description="Empieza como borrador. No se ve en el sitio hasta que se apruebe y se publique."
      footer={<><Button variant="ghost" onClick={onCerrar} disabled={ocupado}>Cancelar</Button><Button type="submit" form="st-crear" loading={ocupado} disabled={Boolean(ocupada)}>Crear</Button></>}>
      <form id="st-crear" onSubmit={enviar} noValidate className="flex flex-col gap-4">
        <TextInput label={tipo === 'monografia' ? 'Título de la monografía' : 'Título'} required maxLength={300} value={f.titulo} error={fields.titulo} onChange={(e) => setF({ ...f, titulo: e.target.value })} data-autofocus />
        <TextInput label="Dirección" value={slug} maxLength={200} onChange={(e) => { setPropia(true); setF({ ...f, slug: e.target.value.toLowerCase().replace(/[^a-z0-9/-]/g, '-') }); }} hint={`Quedará en edvanta.co${base}${slug || '…'}`} error={ocupada ? 'Ya hay una página con esa dirección. Ábrela desde la lista para editarla o usa otra.' : fields.slug} />
        {tipo !== 'monografia' && <TextInput label="Categoría" list="st-categorias" maxLength={120} value={f.categoria} error={fields.categoria} onChange={(e) => setF({ ...f, categoria: e.target.value })} />}
        <datalist id="st-categorias">{categorias.map((c) => <option key={c} value={c} />)}</datalist>
        {plantillas.length > 0 && <Select label="Empezar con" value={f.plantillaId} onChange={(e) => setF({ ...f, plantillaId: e.target.value })} options={[{ value: '', label: 'En blanco' }, ...plantillas.map((p) => ({ value: p.id, label: p.nombre }))]} />}
        {general && <Alert tone="danger">{general}</Alert>}
      </form>
    </Modal>
  );
}

/** Trae varias, una tras otra. Se puede parar; lo ya traído queda. */
function TraerVarias({ filas, onCerrar }) {
  const [avance, setAvance] = useState(null);
  const parar = useRef(false);
  useEffect(() => () => { parar.current = true; }, []);
  const empezar = async () => {
    const r = { hechas: 0, total: filas.length, fallas: [], fin: false };
    parar.current = false; setAvance({ ...r });
    for (const f of filas) {
      if (parar.current) break;
      try { await post('/contenidos/importar', await f.sitio.cargar()); } catch (e) {
        r.fallas.push({ titulo: f.titulo, mensaje: e.message });
        // Sin sesión, sin permiso o sin red fallarían todas: se para aquí.
        if ([0, 401, 403].includes(e.status)) parar.current = true;
      }
      r.hechas += 1; setAvance({ ...r });
    }
    setAvance({ ...r, fin: true, parada: r.hechas < r.total });
  };
  const listas = avance ? avance.hechas - avance.fallas.length : 0;
  const enCurso = avance && !avance.fin;
  return (
    <Modal open onClose={() => onCerrar(Boolean(avance))} dismissable={!enCurso} title={avance?.fin ? 'Listo' : `Traer ${plural(filas.length, 'página')} a Studio`} description={avance ? null : 'Se crea un borrador igual a lo que hay hoy en el sitio. El sitio no cambia.'}
      footer={enCurso ? <Button variant="secondary" onClick={() => { parar.current = true; }}>Detener</Button> : avance ? <Button onClick={() => onCerrar(true)}>Cerrar</Button> : <><Button variant="ghost" onClick={() => onCerrar(false)}>Cancelar</Button><Button onClick={empezar}>Traer</Button></>}>
      {avance ? (
        <div className="flex flex-col gap-4">
          <p className="text-sm font-semibold tabular-nums">{avance.hechas} de {avance.total}</p>
          <ProgressBar label={`${avance.hechas} de ${avance.total}`} value={(avance.hechas / avance.total) * 100} />
          {avance.fin && <p role="status" className="text-sm">{plural(listas, 'página traída', 'páginas traídas')}.{avance.parada ? ` Quedaron ${avance.total - avance.hechas} sin traer.` : ''}</p>}
          {avance.fallas.length > 0 && <Alert tone="warning" title={`${plural(avance.fallas.length, 'página no se trajo', 'páginas no se trajeron')}`}><ul className="mt-1 max-h-48 list-disc overflow-y-auto pl-4">{avance.fallas.map((x) => <li key={x.titulo}>{x.mensaje.includes(x.titulo) ? x.mensaje : `${x.titulo}: ${x.mensaje}`}</li>)}</ul></Alert>}
        </div>
      ) : <p className="text-sm">Puedes detenerlo cuando quieras.</p>}
    </Modal>
  );
}

/** Lo del sitio no pertenece a ningún curso. */
export const SinAlcance = ({ titulo }) => (
  <><PageHeader title={titulo} /><Alert tone="info" title="Tu acceso es para los cursos que tienes asignados">El contenido del sitio lo edita quien no tiene un curso asignado. Si lo necesitas, pide el cambio a quien administra los permisos.</Alert></>
);

function Tabla({ tipo }) {
  const { tipos, estados, puede } = useStudio();
  const def = tipos[tipo];
  const ir = useNavigate();
  const toast = useToast();
  const t = useTableState();
  const enStudio = useStudioGet(`/contenidos/indice?tipo=${tipo}`);
  const sitio = useAsync(() => cargarCatalogo(tipo), [tipo]);
  const sel = useSelection();
  const [abriendo, setAbriendo] = useState(null);
  const [dialogo, setDialogo] = useState(null);
  const edita = puede('contenido.editar');
  const filas = useMemo(() => (enStudio.data ? unir(enStudio.data.contenidos, sitio.data || []) : []), [enStudio.data, sitio.data]);
  const categorias = useMemo(() => [...new Set(filas.map((f) => f.categoria).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es')), [filas]);
  const { q, estado, categoria, arreglar } = t.state;
  const visibles = useMemo(() => {
    const palabras = normal(q).split(/\s+/).filter(Boolean);
    return filas.filter((f) => (estado ? (estado === 'studio' ? f.id && f.estado !== 'archivado' : f.estado === estado) : f.estado !== 'archivado' || f.sitio)
      && (!categoria || f.categoria === categoria) && (!arreglar || (f.id && f.estado !== 'archivado' && f[arreglar]))
      && palabras.every((p) => normal(`${f.titulo} ${f.ruta}`).includes(p)));
  }, [filas, q, estado, categoria, arreglar]);
  const paginas = Math.max(1, Math.ceil(visibles.length / POR_PAGINA));
  const pagina = Math.min(paginas, Math.max(1, Number(t.state.page) || 1));
  const enPagina = visibles.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);
  const elegidas = filas.filter((f) => !f.id && sel.selected.has(f.clave));
  const recargar = enStudio.reload;

  const traer = useCallback(async (f) => (f.id ? f.id : (await post('/contenidos/importar', await f.sitio.cargar())).id), []);
  const abrir = async (f) => {
    if (f.id) { ir(`/studio/contenido/${f.id}`); return; }
    setAbriendo(f.clave);
    try { ir(`/studio/contenido/${await traer(f)}`); } catch (e) { toast.error(e.message); setAbriendo(null); }
  };
  const duplicar = async (f) => {
    setAbriendo(f.clave);
    try { const id = await traer(f); const r = await post(`/contenidos/${id}/duplicar`); toast.success(f.id ? 'Copia creada como borrador.' : 'El original quedó en Studio y esta es su copia.'); ir(`/studio/contenido/${r.id}`); } catch (e) { toast.error(e.message); setAbriendo(null); }
  };
  const acciones = (f) => [
    ...(f.id || edita ? [{ label: edita && f.estado !== 'archivado' ? 'Editar' : 'Abrir', icon: edita ? Pencil : FileText, onSelect: () => abrir(f) }] : []),
    ...(edita && f.formato !== 'ficha' ? [{ label: 'Duplicar', icon: Copy, onSelect: () => duplicar(f) }] : []),
    ...(f.sitio || f.publicado ? [{ label: 'Ver en el sitio', icon: ExternalLink, onSelect: () => window.open(f.ruta, '_blank', 'noopener') }] : []),
    ...(f.id && puede('contenido.publicar') ? (f.estado === 'archivado' ? [{ label: 'Restaurar', icon: RotateCcw, onSelect: () => setDialogo({ clase: 'estado', f, a: 'borrador' }) }]
      : ['borrador', 'en_investigacion', 'aprobado', 'publicado', 'requiere_actualizacion'].includes(f.estado) ? ['separator', { label: 'Archivar', icon: Archive, tone: 'danger', onSelect: () => setDialogo({ clase: 'estado', f, a: 'archivado' }) }] : []) : []),
  ];

  if (enStudio.error) return <ErrorState error={enStudio.error} onRetry={recargar} />;
  const cargando = (enStudio.loading && !enStudio.data) || (sitio.loading && !sitio.data);
  const filtrado = q || estado || categoria || arreglar;
  const traibles = enPagina.filter((f) => !f.id).map((f) => f.clave);
  const todas = traibles.length > 0 && traibles.every((k) => sel.selected.has(k));
  return (
    <>
      <PageHeader title={def.plural} description={DE_QUE_ES[tipo]} actions={edita && def.creable && <Button icon={Plus} onClick={() => setDialogo({ clase: 'crear' })}>Crear</Button>} />
      {sitio.error && <Alert tone="warning" className="mb-4" action={<Button size="sm" variant="secondary" onClick={sitio.reload}>Reintentar</Button>}>{sitio.error.message || 'No se pudo leer lo que hay en el sitio.'} Mientras tanto ves solo lo que está en Studio.</Alert>}
      <div className="mb-4 flex flex-wrap items-end gap-3">
        <SearchInput value={q} onChange={(v) => t.update({ q: v })} placeholder="Título o dirección" className="min-w-56 flex-1" />
        <FilterSelect label="Estado" value={estado} onChange={(v) => t.update({ estado: v })} options={[{ value: 'sitio', label: 'Solo en el sitio' }, { value: 'studio', label: 'En Studio, todos' }, ...Object.entries(estados).map(([value, label]) => ({ value, label }))]} />
        {categorias.length > 1 && <FilterSelect label="Categoría" allLabel="Todas" className="max-w-60" value={categoria} onChange={(v) => t.update({ categoria: v })} options={categorias.map((value) => ({ value, label: value }))} />}
        <FilterSelect label="Por arreglar (en Studio)" allLabel="Sin filtro" value={arreglar} onChange={(v) => t.update({ arreglar: v })} options={[...(def.formato === 'ficha' ? [] : [{ value: 'sinFuentes', label: 'Sin fuentes verificadas' }]), { value: 'vencida', label: 'Con la revisión vencida' }]} />
        {filtrado && <Button size="sm" variant="ghost" onClick={() => t.update({ q: '', estado: '', categoria: '', arreglar: '' })}>Quitar filtros</Button>}
      </div>
      {elegidas.length > 0 && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[var(--studio-suave)] px-4 py-2.5 text-sm">
          <span>{plural(elegidas.length, 'página del sitio elegida', 'páginas del sitio elegidas')}</span>
          <span className="flex gap-2"><Button size="sm" variant="ghost" onClick={sel.clear}>Quitar la selección</Button><Button size="sm" icon={Download} onClick={() => setDialogo({ clase: 'traer', filas: elegidas })}>Traer a Studio</Button></span>
        </div>
      )}
      {cargando ? <LoadingBlock rows={6} label="Cargando la sección" /> : (
        <DataTable caption={def.plural} rowKey="clave" rows={enPagina} loading={enStudio.loading}
          empty={<EmptyState icon={FileText} title={filtrado ? 'Nada con estos filtros' : 'Todavía no hay contenido aquí'} description={filtrado ? null : edita && def.creable ? 'Crea el primero con el botón de arriba.' : null} />}
          columns={[
            ...(edita ? [{ key: 'elegir', className: 'w-10', header: traibles.length > 0 && <input type="checkbox" className="h-4 w-4 accent-[var(--studio-morado)]" aria-label="Elegir las de esta página que solo están en el sitio" checked={todas} onChange={() => sel.toggleAll(traibles, !todas)} />,
              render: (f) => (f.id ? '' : <input type="checkbox" className="h-4 w-4 accent-[var(--studio-morado)]" aria-label={`Elegir ${f.titulo}`} checked={sel.selected.has(f.clave)} onChange={() => sel.toggle(f.clave)} />) }] : []),
            { key: 'titulo', header: 'Título', className: 'min-w-64', render: (f) => (
              <>
                {f.id || edita ? <button type="button" disabled={Boolean(abriendo)} onClick={() => abrir(f)} className="block text-left font-semibold hover:text-[var(--studio-morado)] hover:underline disabled:opacity-60">{abriendo === f.clave ? 'Abriendo…' : f.titulo}</button> : <a href={f.ruta} target="_blank" rel="noopener" className="block font-semibold hover:underline">{f.titulo}</a>}
                <span className="block break-all text-xs text-[var(--aula-muted)]">{f.ruta}</span>
              </>) },
            { key: 'categoria', header: 'Categoría', render: (f) => <span className="text-[var(--aula-muted)]">{f.categoria || '—'}</span> },
            { key: 'origen', header: 'Origen', render: (f) => <span className="whitespace-nowrap">{!f.id ? 'Sitio' : f.origen === 'studio' ? 'Studio' : 'Sitio, en Studio'}</span> },
            { key: 'estado', header: 'Estado', render: (f) => (f.id ? <span className="flex flex-col items-start gap-1"><Estado estado={f.estado} />{f.vencida && <span className="text-xs font-semibold text-[var(--aula-warning)]">Revisión vencida</span>}</span> : <span className="whitespace-nowrap text-[var(--aula-muted)]">En el sitio</span>) },
            { key: 'actualizadoEn', header: 'Última edición', render: (f) => (f.actualizadoEn ? <><span className="block whitespace-nowrap">{fmtDate(f.actualizadoEn)}</span>{f.editadoPor && <span className="text-xs text-[var(--aula-muted)]">{f.editadoPor}</span>}</> : '—') },
            { key: 'acciones', header: <span className="sr-only">Acciones</span>, align: 'right', render: (f) => <ActionMenu flotante label={`Acciones de ${f.titulo}`} items={acciones(f)} /> }]} />
      )}
      {!cargando && <Pagination page={pagina} pages={paginas} total={visibles.length} pageSize={POR_PAGINA} onPage={(page) => t.update({ page }, { resetPage: false })} />}

      {dialogo?.clase === 'crear' && <Crear tipo={tipo} nombre={def.nombre} filas={filas} categorias={categorias} onCerrar={() => setDialogo(null)} />}
      {dialogo?.clase === 'traer' && <TraerVarias filas={dialogo.filas} onCerrar={(cambio) => { setDialogo(null); if (cambio) { sel.clear(); recargar(); } }} />}
      {dialogo?.clase === 'estado' && <DialogoEstado contenido={dialogo.f} a={dialogo.a} guardarYa={nada} onCerrar={() => setDialogo(null)} onListo={() => { setDialogo(null); recargar(); }} onProblemas={() => {}} />}
    </>
  );
}

export default function Seccion({ tipo }) {
  const { cursos, tipos } = useStudio();
  return cursos ? <SinAlcance titulo={tipos[tipo].plural} /> : <Tabla key={tipo} tipo={tipo} />;
}
