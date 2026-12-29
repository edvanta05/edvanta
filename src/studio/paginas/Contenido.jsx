/** Editor de un contenido: cabecera con su flujo, el cuerpo según el formato y los paneles. */
import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Copy, ExternalLink, Eye, Maximize2, Minimize2, MoreHorizontal, Save, CalendarClock } from 'lucide-react';
import { Button, IconButton } from '../../aula/ui/Button';
import { ConfirmDialog, Modal } from '../../aula/ui/Dialog';
import { ActionMenu } from '../../aula/ui/Menu';
import { Alert, ErrorState, LoadingBlock } from '../../aula/ui/States';
import { useToast } from '../../aula/ui/Toast';
import { post } from '../api';
import { useStudio } from '../contexto';
import Estado from '../componentes/Estado';
import Cambios from '../editor/Cambios';
import { CitasProvider, idsDe } from '../editor/citas';
import { diferenciasLocales } from '../editor/diferencia';
import { descargar } from '../editor/exportar';
import { DialogoEstado, DialogoPublicar, pasoDe, pasosDe } from '../editor/Flujo';
import { irA } from '../editor/irA';
import { useBorrador } from '../editor/useBorrador';
import PanelComentarios from '../editor/paneles/PanelComentarios';
import PanelEstado from '../editor/paneles/PanelEstado';
import PanelVersiones from '../editor/paneles/PanelVersiones';
import '../editor/editor.css';

const CUERPOS = {
  documento: lazy(() => import('../editor/CuerpoDocumento')), clase: lazy(() => import('../editor/CuerpoClase')),
  monografia: lazy(() => import('../editor/CuerpoMonografia')), ficha: lazy(() => import('../editor/CuerpoFicha')),
};
const PanelReferencias = lazy(() => import('../editor/paneles/PanelReferencias'));
const PanelIA = lazy(() => import('../editor/paneles/PanelIA'));
const PanelSeo = lazy(() => import('../editor/paneles/PanelSeo'));
const PanelRelaciones = lazy(() => import('../editor/paneles/PanelRelaciones'));
const VistaPrevia = lazy(() => import('../editor/VistaPrevia'));
const VOLVER = { clase: ['clases', 'Clases'], articulo: ['articulos', 'Artículos'], monografia: ['vademecum', 'Vademécum'], caso_clinico: ['casos', 'Casos clínicos'], guia: ['guias', 'Guías'], recurso: ['recursos', 'Recursos'], herramienta: ['herramientas', 'Herramientas'], comunidad: ['comunidades', 'Comunidades'], contigo: ['contigo', 'Contigo'], institucion: ['instituciones', 'Instituciones'], landing: ['landings', 'Landings'], marketing: ['marketing', 'Marketing'], ruta: ['rutas', 'Rutas'] };

const hace = (f, ahora) => { const s = Math.max(0, Math.round((ahora - f) / 1000)); return s < 10 ? 'ahora' : s < 60 ? 'hace unos segundos' : s < 3600 ? `hace ${Math.round(s / 60)} min` : `a las ${f.toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' })}`; };
function Guardado({ b, onReintentar }) {
  const [ahora, setAhora] = useState(() => Date.now());
  useEffect(() => { setAhora(Date.now()); const t = setInterval(() => setAhora(Date.now()), 20000); return () => clearInterval(t); }, [b.guardadoEn]);
  const texto = {
    pendiente: 'Sin guardar todavía', guardando: 'Guardando…', sin_red: 'Sin conexión. Hay una copia en este equipo', sin_sesion: 'Tu sesión terminó. Hay una copia en este equipo', error: b.falla?.message || 'No se pudo guardar', conflicto: 'Otra persona guardó antes',
    limpio: b.guardadoEn ? `Guardado ${hace(b.guardadoEn, ahora)}` : 'Al día',
  }[b.modo];
  const mal = ['sin_red', 'sin_sesion', 'error', 'conflicto'].includes(b.modo);
  return (
    <span className={`flex min-w-0 items-center gap-2 text-xs ${mal ? 'font-semibold text-[var(--aula-danger)]' : 'text-[var(--aula-muted)]'}`}>
      <span role={mal ? 'alert' : 'status'} data-guardado={b.modo} className="min-w-0">{texto}</span>
      {['sin_red', 'sin_sesion', 'error'].includes(b.modo) && <button type="button" className="shrink-0 underline" onClick={onReintentar}>Reintentar</button>}
    </span>
  );
}

function Conflicto({ b, nombre }) {
  const [ver, setVer] = useState(false);
  const [confirmar, setConfirmar] = useState(false);
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState(null);
  const { servidor, mensaje } = b.conflicto;
  const cambios = useMemo(() => (ver && servidor ? diferenciasLocales(servidor.formato, servidor.datos, b.local.datos) : []), [ver, servidor, b.local.datos]);
  const mio = async () => { setOcupado(true); setError(null); try { await b.conservarLoMio(); } catch (e) { setError(e.message); setOcupado(false); } };
  return (
    <Alert tone="warning" title="Dos personas editaron a la vez" className="mb-5">
      <p>{mensaje.split('. ')[0].replace(/\.$/, '')}. El autoguardado está en pausa y nada de lo tuyo se ha perdido.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button size="sm" onClick={mio} loading={ocupado}>Conservar lo mío</Button>
        {servidor && <Button size="sm" variant="secondary" onClick={() => setVer(true)}>Ver las diferencias</Button>}
        <Button size="sm" variant="secondary" onClick={() => setConfirmar(true)}>Usar lo del servidor</Button>
        <Button size="sm" variant="ghost" onClick={() => descargar(`${nombre}-mi-copia.json`, JSON.stringify({ titulo: b.local.titulo, datos: b.local.datos }, null, 2), 'application/json')}>Descargar lo mío</Button>
      </div>
      <p className="mt-2 text-xs">Si conservas lo tuyo, lo que guardó la otra persona queda en Versiones.</p>
      {error && <p className="mt-2 font-semibold">{error}</p>}
      {ver && <Modal open size="xl" onClose={() => setVer(false)} title="Lo del servidor y lo tuyo" description="En rojo, lo que está guardado. En verde, lo que tienes en pantalla." footer={<Button onClick={() => setVer(false)}>Cerrar</Button>}><Cambios cambios={cambios} formato={servidor.formato} datosA={servidor.datos} datosB={b.local.datos} /></Modal>}
      <ConfirmDialog open={confirmar} onClose={() => setConfirmar(false)} tone="danger" title="¿Descartar lo que tienes en pantalla?" description="Verás lo que guardó la otra persona. Si dudas, descarga antes tu copia." confirmLabel="Usar lo del servidor" onConfirm={b.usarLoDelServidor} />
    </Alert>
  );
}

function Editor({ id }) {
  const b = useBorrador(id);
  const { puede, cursos, roles } = useStudio();
  const toast = useToast();
  const ir = useNavigate();
  const { contenido, local, cambiar, guardar, recargar, pendiente } = b;
  const [panel, setPanel] = useState('estado');
  const [dialogo, setDialogo] = useState(null); // 'publicar' | 'programar' | estado destino
  const [propios, setPropios] = useState(null); // problemas que devolvió el servidor al publicar
  const [foco, setFoco] = useState(false);
  const [previa, setPrevia] = useState(false);
  const [marca, setMarca] = useState(0);
  const [resultado, setResultado] = useState(null);

  useEffect(() => {
    const raiz = document.querySelector('.studio');
    raiz?.classList.toggle('en-foco', foco);
    if (!foco) return undefined;
    const tecla = (e) => { if (e.key === 'Escape' && !e.defaultPrevented && !document.querySelector('[role="dialog"], [role="menu"]')) setFoco(false); };
    document.addEventListener('keydown', tecla);
    return () => { document.removeEventListener('keydown', tecla); raiz?.classList.remove('en-foco'); };
  }, [foco]);
  const guardarYa = useCallback(async (o) => {
    if (o?.version) { await guardar(); return; }
    for (let i = 0; i < 5; i += 1) { await guardar({ auto: true }); if (!pendiente()) return; }
  }, [guardar, pendiente]);
  const aMano = useCallback(async () => { try { await guardar(); setMarca((n) => n + 1); toast.success('Versión guardada.'); } catch (e) { toast.error(e.message); } }, [guardar, toast]);
  useEffect(() => {
    const tecla = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); aMano(); } };
    document.addEventListener('keydown', tecla);
    return () => document.removeEventListener('keydown', tecla);
  }, [aMano]);
  useEffect(() => { if (contenido) document.title = `${contenido.titulo} · Edvanta Studio`; }, [contenido]);
  useEffect(() => { setPropios(null); }, [contenido?.revision]);
  const cambiarDatos = useCallback((v) => cambiar('datos', v), [cambiar]);
  const ids = useMemo(() => idsDe(contenido?.formato, local?.datos), [contenido?.formato, local?.datos]);
  const cerrarPrevia = useCallback(() => setPrevia(false), []);

  if (b.error) return <ErrorState error={b.error} onRetry={() => window.location.reload()} />;
  if (!contenido || !local) return <LoadingBlock rows={6} label="Abriendo el contenido" />;

  const { formato, estado } = contenido;
  const edita = puede('contenido.editar') && estado !== 'archivado';
  const soloLectura = !edita || b.modo === 'conflicto';
  const problemas = propios || contenido.problemas || [];
  const Cuerpo = CUERPOS[formato];
  const { publicable, principal, otros } = pasosDe(contenido, puede);
  const titulo = formato === 'clase' ? local.datos.title : local.titulo;
  const listo = async () => { setDialogo(null); await recargar(); setMarca((n) => n + 1); };
  const irAlProblema = (ruta) => { if (/^seo\b/.test(ruta)) setPanel('seo'); else irA(ruta); };
  const conProblemas = (p) => { setDialogo(null); setPropios(p); setPanel('estado'); toast.error('Faltan datos. Están en «Estado» y señalados en cada bloque.'); if (p[0]) requestAnimationFrame(() => irAlProblema(p[0].ruta)); };
  const publicado = async (r, clase) => {
    await listo();
    if (clase === 'traer') { toast.success('Ya tienes la versión del aula.'); return; }
    if (clase === 'programar') toast.success('Publicación programada.');
    else setResultado(r);
  };
  // Quien administra el aula no tiene inscripciones: ve la clase en la vista previa del curso.
  const [, cursoId, lessonId] = /curso\/(\d+)\/clase\/(\d+)/.exec(contenido.aula?.ruta || '') || [];
  const enAula = roles.includes('superadministrador') ? cursoId && `/aula/admin/cursos/${cursoId}/vista-previa/${lessonId}` : contenido.aula?.estadoDelCurso === 'publicado' && contenido.aula.ruta;
  const enSitio = formato === 'clase' ? enAula : (contenido.publicado || contenido.origen === 'importado') && contenido.ruta;
  const [volverA, volverNombre] = VOLVER[contenido.tipo] || ['', 'Studio'];
  const pasoPrincipal = principal && principal !== 'publicar' ? pasoDe(estado, principal) : null;
  const TABS = [['estado', problemas.length ? `Estado (${problemas.length})` : 'Estado'], ...(formato === 'ficha' ? [] : [['referencias', 'Referencias']]), ...(puede('ia.usar') ? [['ia', 'IA']] : []), ['versiones', 'Versiones'], ['comentarios', 'Comentarios'], ...(formato === 'clase' ? [] : [['seo', 'SEO']]), ...(formato === 'clase' ? [] : [['relaciones', 'Relaciones']])];
  const teclasDeTabs = (e) => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    e.preventDefault();
    const i = (TABS.findIndex(([k]) => k === panel) + (e.key === 'ArrowRight' ? 1 : -1) + TABS.length) % TABS.length;
    setPanel(TABS[i][0]); e.currentTarget.children[i].focus();
  };

  return (
    <CitasProvider ids={ids}>
      <header className="ct-cab">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <Link to={`/studio/${volverA}`} aria-label={`Volver a ${volverNombre}`} className="studio-icono"><ArrowLeft className="h-5 w-5" aria-hidden="true" /></Link>
          <div className="min-w-0 flex-1 basis-64">
            <input className="ct-titulo" aria-label="Título" value={titulo || ''} maxLength={formato === 'clase' ? 160 : 300} readOnly={soloLectura} onChange={(e) => { const v = e.target.value; if (formato === 'clase') cambiarDatos((d) => ({ ...d, title: v })); else cambiar('titulo', v); }} />
            <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 px-1.5"><Estado estado={estado} />{contenido.cambiosSinPublicar && <span className="text-xs text-[var(--aula-muted)]">Hay cambios sin publicar</span>}<Guardado b={b} onReintentar={() => guardar({ auto: true }).catch(() => {})} /></div>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {['documento', 'clase'].includes(formato) && <IconButton icon={Eye} label="Vista previa" onClick={() => setPrevia(true)} />}
            <IconButton icon={foco ? Minimize2 : Maximize2} label={foco ? 'Salir del modo concentración' : 'Modo concentración'} aria-pressed={foco} onClick={() => setFoco((v) => !v)} />
            {(edita || puede('seo.editar')) && estado !== 'archivado' && <IconButton icon={Save} label="Guardar una versión (Ctrl S)" disabled={b.modo === 'guardando' || b.modo === 'conflicto'} onClick={aMano} />}
            <ActionMenu icon={MoreHorizontal} label="Más acciones" items={[
              ...otros.map((a) => { const [label, icon] = pasoDe(estado, a); return { label, icon, tone: a === 'archivado' ? 'danger' : undefined, onSelect: () => setDialogo(a) }; }),
              ...(publicable && principal !== 'publicar' ? [{ label: 'Aprobar y publicar', icon: Eye, onSelect: () => setDialogo('publicar') }] : []),
              ...(publicable ? [{ label: 'Programar', icon: CalendarClock, onSelect: () => setDialogo('programar') }] : []),
              ...(enSitio ? [{ label: formato === 'clase' ? 'Ver en el aula' : 'Ver en el sitio', icon: ExternalLink, onSelect: () => window.open(enSitio, '_blank', 'noopener') }] : []),
              ...(formato !== 'clase' && formato !== 'ficha' && puede('contenido.editar') && !cursos ? [{ label: 'Duplicar', icon: Copy, onSelect: async () => { try { await guardarYa(); const r = await post(`/contenidos/${id}/duplicar`); toast.success('Copia creada como borrador.'); ir(`/studio/contenido/${r.id}`); } catch (e) { toast.error(e.message); } } }] : []),
            ]} />
            {pasoPrincipal && <Button size="sm" icon={pasoPrincipal[1]} onClick={() => setDialogo(principal)}>{pasoPrincipal[0]}</Button>}
            {principal === 'publicar' && <Button size="sm" onClick={() => setDialogo('publicar')}>Publicar</Button>}
          </div>
        </div>
      </header>

      {b.conflicto && <Conflicto b={b} nombre={contenido.slug?.replace(/\//g, '-')} />}
      {b.copia && !b.conflicto && (
        <Alert tone="info" className="mb-5" title="Hay cambios que no se alcanzaron a guardar" action={<div className="flex gap-2"><Button size="sm" onClick={b.recuperarCopia} disabled={soloLectura}>Recuperar</Button><Button size="sm" variant="ghost" onClick={b.descartarCopia}>Descartar</Button></div>}>
          Quedaron en este equipo el {new Date(b.copia.hora).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' })}.{b.copia.revision !== contenido.revision && ' Desde entonces alguien guardó otra versión: al recuperarlos se reemplaza, y la suya queda en Versiones si ya se había guardado.'}
        </Alert>
      )}
      {estado === 'archivado' && <Alert tone="info" className="mb-5">Está archivado. Restáuralo para editarlo.</Alert>}
      {!puede('contenido.editar') && estado !== 'archivado' && <Alert tone="info" className="mb-5">Tu rol puede leer{puede('contenido.comentar') ? ' y comentar' : ''} este contenido, no editarlo.</Alert>}

      <div className="ct-cuerpo">
        <div className="min-w-0"><Suspense fallback={<LoadingBlock rows={5} />}>
          <Cuerpo datos={local.datos} onChange={cambiarDatos} archivos={b.archivos} onArchivo={b.onArchivo} soloLectura={soloLectura} problemas={problemas} contenido={contenido} />
        </Suspense></div>
        <aside className="ct-lado min-w-0" aria-label="Paneles del contenido">
          <div role="tablist" aria-label="Paneles" className="ct-tabs" onKeyDown={teclasDeTabs}>
            {TABS.map(([k, t]) => <button key={k} type="button" role="tab" id={`ct-t-${k}`} aria-selected={panel === k} aria-controls="ct-panel" tabIndex={panel === k ? 0 : -1} onClick={() => setPanel(k)}>{t}</button>)}
          </div>
          <div id="ct-panel" role="tabpanel" aria-labelledby={`ct-t-${panel}`} className="pt-4"><Suspense fallback={<LoadingBlock rows={3} />}>
            {panel === 'estado' && <PanelEstado contenido={contenido} local={local} cambiar={cambiar} soloLectura={soloLectura} problemas={problemas} irA={irAlProblema} abrirPaso={setDialogo} recargar={recargar} />}
            {panel === 'referencias' && <PanelReferencias contenido={contenido} datos={local.datos} />}
            {panel === 'ia' && <PanelIA contenido={contenido} guardarYa={guardarYa} recargar={recargar} soloLectura={soloLectura} />}
            {panel === 'versiones' && <PanelVersiones contenido={contenido} soloLectura={soloLectura} guardarYa={guardarYa} recargar={recargar} marca={marca} />}
            {panel === 'comentarios' && <PanelComentarios contenido={contenido} marca={marca} />}
            {panel === 'seo' && <PanelSeo contenido={contenido} seo={local.seo} onChange={(v) => cambiar('seo', v)} soloLectura={estado === 'archivado' || b.modo === 'conflicto' || !(puede('contenido.editar') || puede('seo.editar'))} />}
            {panel === 'relaciones' && <PanelRelaciones contenido={contenido} soloLectura={soloLectura} onCambio={recargar} />}
          </Suspense></div>
        </aside>
      </div>

      {['publicar', 'programar'].includes(dialogo) && <DialogoPublicar inicial={dialogo} contenido={contenido} guardarYa={guardarYa} onCerrar={() => setDialogo(null)} onListo={publicado} onProblemas={conProblemas} />}
      {dialogo && !['publicar', 'programar'].includes(dialogo) && <DialogoEstado contenido={contenido} a={dialogo} guardarYa={guardarYa} onCerrar={() => setDialogo(null)} onListo={listo} onProblemas={conProblemas} />}
      {resultado && (
        <Modal open size="sm" onClose={() => setResultado(null)} title={resultado.curso && !resultado.curso.publicada ? 'Clase lista' : 'Publicado'} footer={<><Button variant="ghost" onClick={() => setResultado(null)}>Seguir editando</Button>{(resultado.curso ? enAula : resultado.ruta) && <Button href={resultado.curso ? enAula : resultado.ruta} target="_blank" rel="noopener">{resultado.curso ? 'Ver en el aula' : 'Ver la página'}</Button>}</>}>
          <p className="text-sm leading-relaxed">{resultado.curso ? resultado.curso.aviso || `La versión ${resultado.curso.version} del curso ya está activa.${resultado.curso.inscripciones ? ` ${resultado.curso.inscripciones} inscripciones pasaron a ella.` : ''}${resultado.curso.enVersionesAnteriores ? ` ${resultado.curso.enVersionesAnteriores} siguen en la versión con la que empezaron.` : ''}` : `La versión ${resultado.version} quedó publicada en ${resultado.ruta}.`}</p>
        </Modal>
      )}
      {previa && <Suspense fallback={null}><VistaPrevia contenido={contenido} local={local} archivos={b.archivos} onCerrar={cerrarPrevia} /></Suspense>}
    </CitasProvider>
  );
}

export default function Contenido() {
  const { id } = useParams();
  return <Editor key={id} id={id} />;
}
