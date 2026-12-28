/**
 * Un curso en el estudio: su estado de producción, las unidades y clases,
 * la información descriptiva, el equipo y los plazos y, para la
 * administración, la publicación en vivo. La pestaña va en la dirección
 * (?ver=) para que recargar o compartir el enlace abra la misma.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import {
  ExternalLink, FileText, FileUp, Info, Layers, Rocket, Send, Users,
} from 'lucide-react';
import { useAsync } from '../../aula/hooks';
import { Button } from '../../aula/ui/Button';
import { Modal } from '../../aula/ui/Dialog';
import { TextArea } from '../../aula/ui/Form';
import { PageHeader, ProgressBar } from '../../aula/ui/Page';
import { Alert, ErrorState, LoadingBlock } from '../../aula/ui/States';
import { useToast } from '../../aula/ui/Toast';
import { enviarCurso, leerCurso } from '../api';
import { ruta } from '../base';
import { NIVEL, numero } from '../lib/estados';
import { urlDelSitio } from '../lib/estructura';
import {
  EstadoDeCurso, FechaLimite, Personas, Prioridad, useTitulo,
} from '../piezas';
import { useDocsSession } from '../session';
import Estructura from './Estructura';
import Informacion from './Informacion';
import Produccion from './Produccion';
import Publicacion from './Publicacion';
import SubirWord from './SubirWord';

const REFRESCO_MS = 60000;

function EnviarARevision({ open, onClose, courseId, pendientes, onListo }) {
  const toast = useToast();
  const [nota, setNota] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [resultado, setResultado] = useState(null);
  useEffect(() => { if (open) { setNota(''); setError(null); setResultado(null); } }, [open]);

  const enviar = async () => {
    setBusy(true);
    setError(null);
    try {
      const res = await enviarCurso(courseId, nota.trim() || undefined);
      if (res?.omitidas?.length) setResultado(res);
      else { toast.success(`${res?.enviadas === 1 ? 'Se envió 1 clase' : `Se enviaron ${numero(res?.enviadas)} clases`} a revisión.`); onClose(); }
      onListo();
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={busy ? undefined : onClose}
      dismissable={!busy}
      title={resultado ? 'Envío a revisión' : 'Enviar el curso a revisión'}
      description={resultado ? undefined : `Se envían las clases en borrador o con cambios que tengan contenido (${numero(pendientes)} ahora).`}
      footer={resultado ? <Button onClick={onClose}>Entendido</Button> : (
        <>
          <Button variant="ghost" onClick={onClose} disabled={busy}>Cancelar</Button>
          <Button icon={Send} onClick={enviar} loading={busy} loadingLabel="Enviando…" disabled={!pendientes}>Enviar a revisión</Button>
        </>
      )}
    >
      {resultado ? (
        <div className="flex flex-col gap-3">
          <Alert tone={resultado.enviadas ? 'success' : 'warning'}>
            {resultado.enviadas ? `${resultado.enviadas === 1 ? 'Se envió 1 clase' : `Se enviaron ${numero(resultado.enviadas)} clases`}.` : 'No se envió ninguna clase.'}
            {' '}{resultado.omitidas.length === 1 ? 'Una se quedó por fuera:' : `${resultado.omitidas.length} se quedaron por fuera:`}
          </Alert>
          <ul className="flex flex-col gap-1.5 text-sm">
            {resultado.omitidas.map((o) => <li key={o.lessonId} className="rounded-[var(--aula-radius-sm)] bg-[var(--aula-surface-muted)] px-3 py-2">{o.titulo || o.lessonTitle || `Clase ${o.lessonId}`}: {o.motivo}</li>)}
          </ul>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {error && <Alert tone="danger">{error.message}</Alert>}
          <TextArea label="Nota para quien revisa (opcional)" rows={3} maxLength={1000} value={nota} onChange={(e) => setNota(e.target.value)}
            hint="Por ejemplo: qué fuentes usaste o qué te gustaría que mire con más cuidado." data-autofocus />
        </div>
      )}
    </Modal>
  );
}

export default function Curso() {
  const { courseId } = useParams();
  const { esAdmin } = useDocsSession();
  const [params, setParams] = useSearchParams();
  const { data, error, loading, reload, setData } = useAsync(() => leerCurso(courseId), [courseId]);
  const [enviando, setEnviando] = useState(false);
  // «Subir clases desde Word»: { unidad } o null. ?subir=word lo abre (lo usa el tablero).
  const [subiendo, setSubiendo] = useState(null);
  const curso = data?.curso;
  useTitulo(curso?.title || 'Curso');

  const permisos = data?.permisos || {};
  const pestanas = [
    { value: 'clases', label: 'Unidades y clases', icon: Layers },
    { value: 'informacion', label: 'Información', icon: Info },
    { value: 'equipo', label: 'Equipo y plazos', icon: Users },
    permisos.publicar && { value: 'publicar', label: 'Publicación', icon: Rocket },
  ].filter(Boolean);
  const ver = pestanas.some((p) => p.value === params.get('ver')) ? params.get('ver') : 'clases';
  const irA = (v) => setParams((prev) => {
    const n = new URLSearchParams(prev);
    if (v === 'clases') n.delete('ver'); else n.set('ver', v);
    return n;
  }, { replace: true });

  useEffect(() => {
    if (params.get('subir') !== 'word' || !data?.permisos?.estructura) return;
    setSubiendo({ unidad: null });
    setParams((prev) => { const n = new URLSearchParams(prev); n.delete('subir'); return n; }, { replace: true });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, params]);
  const abrirWord = useCallback((unidad) => setSubiendo({ unidad: unidad || null }), []);

  // Las clases muestran quién las está editando: se refresca cada minuto mientras la pestaña está a la vista.
  useEffect(() => {
    if (ver !== 'clases' || subiendo) return undefined;
    const t = setInterval(() => { if (document.visibilityState === 'visible') reload(); }, REFRESCO_MS);
    return () => clearInterval(t);
  }, [ver, reload, subiendo]);

  const conteo = useMemo(() => {
    const clases = (data?.unidades || []).flatMap((u) => u.clases || []);
    const por = (e) => clases.filter((c) => c.estado === e).length;
    return {
      total: clases.length,
      aprobadas: por('aprobada'),
      enRevision: por('en_revision'),
      paraEnviar: clases.filter((c) => (c.estado === 'borrador' || c.estado === 'cambios') && c.bloques !== 0).length,
      palabras: clases.reduce((s, c) => s + (Number(c.palabras) || 0), 0),
    };
  }, [data]);

  if (error && !data) return <ErrorState error={error} onRetry={reload} />;
  if (!data) return <LoadingBlock rows={6} label="Cargando el curso" />;

  const produccion = data.produccion || {};
  const avance = conteo.total ? (conteo.aprobadas / conteo.total) * 100 : 0;
  const props = { courseId: Number(courseId), datos: data, setDatos: setData, recargar: reload, esAdmin };

  return (
    <>
      <PageHeader
        back={{ to: ruta('/cursos'), label: 'Cursos' }}
        title={curso.title}
        description={[curso.category, NIVEL[curso.level], produccion.lote?.nombre && `Lote: ${produccion.lote.nombre}`].filter(Boolean).join(' · ') || undefined}
        actions={(
          <>
            {esAdmin && curso.publicado && curso.urlAula && (
              <Button variant="ghost" icon={ExternalLink} href={curso.urlAula.startsWith('http') ? curso.urlAula : urlDelSitio(curso.urlAula)} target="_blank" rel="noopener noreferrer">Ver en el Aula</Button>
            )}
            {permisos.estructura && <Button variant="secondary" icon={FileUp} onClick={() => abrirWord(null)}>Subir clases desde Word</Button>}
            {permisos.editar && !permisos.publicar && <Button variant="secondary" icon={Send} onClick={() => setEnviando(true)} disabled={!conteo.paraEnviar}>Enviar a revisión</Button>}
            {permisos.publicar && ver !== 'publicar' && <Button icon={Rocket} onClick={() => irA('publicar')}>{curso.publicado ? 'Publicar cambios' : 'Publicar'}</Button>}
          </>
        )}
      />

      <section aria-label="Estado de producción" className="mb-6 grid gap-4 rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white p-5 md:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <EstadoDeCurso estado={produccion.estado} />
            {curso.cambiosSinPublicar && <span className="rounded-full bg-[var(--aula-warning-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--aula-warning)]">Cambios sin publicar</span>}
          </div>
          <ProgressBar value={avance} label="Clases aprobadas" />
          <p className="text-sm text-[var(--aula-muted)]">
            {numero(conteo.aprobadas)} de {numero(conteo.total)} clases aprobadas · {numero(conteo.enRevision)} en revisión · {numero(conteo.palabras)} palabras
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--aula-muted)]">Redacción</p>
          <div className="mt-1.5"><Personas lista={data.asignaciones?.redactores || []} /></div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--aula-muted)]">Fecha límite</p>
          <div className="mt-1.5 text-sm"><FechaLimite fecha={produccion.fechaLimite} completo terminado={produccion.estado === 'publicado' || produccion.estado === 'aprobado'} /></div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--aula-muted)]">Prioridad</p>
          <div className="mt-1.5"><Prioridad valor={produccion.prioridad} /></div>
        </div>
      </section>

      {produccion.notas && ver === 'clases' && (
        <Alert tone="info" title="Notas de la administración" className="mb-6">
          <span className="whitespace-pre-line">{produccion.notas}</span>
        </Alert>
      )}

      <div role="tablist" aria-label="Secciones del curso" className="-mx-4 mb-6 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <div className="flex min-w-max gap-1 border-b border-[var(--aula-border)]">
          {pestanas.map((p) => (
            <button
              key={p.value}
              type="button"
              role="tab"
              id={`tab-${p.value}`}
              aria-selected={ver === p.value}
              aria-controls={`panel-${p.value}`}
              tabIndex={ver === p.value ? 0 : -1}
              onClick={() => irA(p.value)}
              onKeyDown={(e) => {
                if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
                const i = pestanas.findIndex((x) => x.value === ver);
                const sig = pestanas[(i + (e.key === 'ArrowRight' ? 1 : -1) + pestanas.length) % pestanas.length];
                irA(sig.value);
                document.getElementById(`tab-${sig.value}`)?.focus();
              }}
              className={`relative inline-flex h-11 items-center gap-2 px-3 text-sm font-semibold transition-colors ${
                ver === p.value
                  ? 'text-[var(--aula-primary)] after:absolute after:inset-x-2 after:-bottom-px after:h-[3px] after:rounded-full after:bg-[var(--aula-primary)]'
                  : 'text-[var(--aula-muted)] hover:text-[var(--aula-text)]'
              }`}
            >
              <p.icon className="h-4 w-4" aria-hidden="true" />{p.label}
            </button>
          ))}
        </div>
      </div>

      <div role="tabpanel" id={`panel-${ver}`} aria-labelledby={`tab-${ver}`}>
        {ver === 'clases' && <Estructura {...props} onSubirWord={permisos.estructura ? abrirWord : undefined} />}
        {ver === 'informacion' && <Informacion {...props} />}
        {ver === 'equipo' && <Produccion {...props} />}
        {ver === 'publicar' && <Publicacion {...props} />}
      </div>

      {!conteo.total && ver !== 'clases' && (
        <p className="mt-6 inline-flex items-center gap-2 text-sm text-[var(--aula-muted)]"><FileText className="h-4 w-4" aria-hidden="true" /> Este curso todavía no tiene clases.</p>
      )}

      <SubirWord open={Boolean(subiendo)} onClose={() => setSubiendo(null)} courseId={Number(courseId)} unidades={data.unidades || []} unidadInicial={subiendo?.unidad} onCambios={reload} />
      <EnviarARevision open={enviando} onClose={() => setEnviando(false)} courseId={courseId} pendientes={conteo.paraEnviar} onListo={reload} />
    </>
  );
}
