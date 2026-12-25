/**
 * Una actividad del curso y su entrega.
 *
 * Una sola columna y tres cosas en orden: leer, subir el trabajo y
 * conversar con el grupo. «Tu trabajo» tiene un único botón principal;
 * el borrador se guarda solo. Lo que se consulta a veces (rúbrica,
 * fuentes, certificado) va plegado.
 *
 * Después del envío, el resultado sale primero. Si el docente pide
 * ajustes, «Tu trabajo» vuelve a abrirse con la versión anterior.
 *
 * Las reglas son las del servidor (api/lib/aula/pedagogia.js): qué
 * formatos recibe, el tamaño de los archivos y quién puede enviar.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Check, ChevronDown, Download, ExternalLink, FileText, Link2, Send, Upload, Users } from 'lucide-react';
import { fileUrl, get, post, put } from '../../api';
import { useAsync } from '../../hooks';
import { FileUploader } from '../../ui/FileUploader';
import { useToast } from '../../ui/Toast';
import { Ventana } from '../../../components/clase/piezas';
import GrupoDeActividad, { Archivo, rutaDelGrupo } from '../../entregas/GrupoDeActividad';
import { DibujoArchivo, DibujoEnlace, DibujoEscribir, MiniaturaPdf } from '../../entregas/dibujos';
import { ordenarConsigna, tituloDeActividad } from '../../entregas/consigna';
import RecordatorioCertificado from '../../components/RecordatorioCertificado';
import { useCourseData } from './CursoParticipante';
import {
  Barra, Cargando, Fallo, MarcoDeEntregas, Rubrica, Texto, contar, fechaYHora, hora, nota, plazoDe,
} from '../../entregas/piezas';
import '../../entregas/actividad.css';

const enlaceValido = (v) => !v || /^https?:\/\/\S+$/i.test(v.trim());
const palabras = (t) => (t.trim() ? t.trim().split(/\s+/).length : 0);
const dominio = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; } };
const AUTOGUARDADO_MS = 1600;

/** «PDF, texto o enlace», según lo que acepte la actividad. */
const comoSeEntrega = (a) => {
  const n = [a.allowFile && 'PDF', a.allowText && 'texto', a.allowLink && 'enlace'].filter(Boolean);
  return n.length > 1 ? `${n.slice(0, -1).join(', ')} o ${n.at(-1)}` : n[0];
};

// ── Lectura ──────────────────────────────────────────────────

const Plegable = ({ titulo, children }) => (
  <details>
    <summary>{titulo}<ChevronDown className="i" aria-hidden="true" /></summary>
    <div>{children}</div>
  </details>
);

function Consigna({ activity, c }) {
  const puntos = activity.pointsToSolve || [];
  const conRubrica = activity.rubric?.criteria?.length > 0;
  return (
    <article className="ac-l">
      {c.intro.map((p, i) => (
        <div key={i} className="ac-in">
          {p.objetivos && <p>Al terminar esta actividad podrás:</p>}
          <Texto html={p.html} />
        </div>
      ))}
      {c.caso && <><h2>Caso de estudio</h2><Texto html={c.caso} /></>}
      {c.instrucciones && <><h2>Instrucciones</h2><Texto html={c.instrucciones} /></>}
      {activity.materials?.map((m, i) => (
        <div key={i} className="ac-ar">
          {m.fileId ? <FileText className="i" aria-hidden="true" /> : <Link2 className="i" aria-hidden="true" />}
          <span>{m.name}{!m.fileId && <small>{dominio(m.url)}</small>}</span>
          {m.fileId
            ? <a className="ac-x" href={fileUrl(m.fileId, { download: true })}><Download className="i" aria-hidden="true" />Descargar</a>
            : <a className="ac-x" href={m.url} target="_blank" rel="noopener noreferrer"><ExternalLink className="i" aria-hidden="true" />Abrir</a>}
        </div>
      ))}
      {(activity.expectedProduct || c.entregas || puntos.length > 0) && (
        <>
          <h2>Qué entregas</h2>
          {activity.expectedProduct ? <p>{activity.expectedProduct}</p> : <Texto html={c.entregas} />}
          {activity.extensionHint && <p>Extensión: {activity.extensionHint}.</p>}
          {puntos.length > 0 && (
            <ul className="ac-pt">
              {puntos.map((p, i) => <li key={i}><Check className="i" aria-hidden="true" /><span>{p}</span></li>)}
            </ul>
          )}
        </>
      )}
      {(conRubrica || c.evaluacion || c.apoyo.length > 0) && (
        <div className="ac-mas">
          {(conRubrica || c.evaluacion) && (
            <Plegable titulo="Cómo se califica">
              {c.evaluacion && <Texto html={c.evaluacion} />}
              {conRubrica && <Rubrica rubrica={activity.rubric} />}
            </Plegable>
          )}
          {c.apoyo.length > 0 && (
            <Plegable titulo="Fuentes y uso de IA">
              {c.apoyo.map((p) => <div key={p.titulo}><h3>{p.titulo}</h3><Texto html={p.html} /></div>)}
            </Plegable>
          )}
        </div>
      )}
    </article>
  );
}

// ── Lo que ya se envió ───────────────────────────────────────

function Version({ revision, titulo, archivos = {} }) {
  if (!revision) return null;
  const a = archivos[revision.file_id];
  return (
    <div className="ac-av">
      <b>{titulo || `Versión ${revision.revision_number}`}</b>
      <small>{fechaYHora(revision.submitted_at)}{revision.is_late ? ', fuera de plazo' : ''}</small>
      {revision.text_body && <p>{revision.text_body}</p>}
      {revision.link_url && <a className="ac-x" href={revision.link_url} target="_blank" rel="noopener noreferrer"><ExternalLink className="i" aria-hidden="true" />{dominio(revision.link_url)}</a>}
      {revision.file_id && <Archivo archivo={{ id: revision.file_id, nombre: a?.name || 'Archivo de la entrega', extension: a?.extension, peso: a?.size }} />}
    </div>
  );
}

function PorCriterio({ review }) {
  if (!review?.criteria?.length) return null;
  return (
    <details className="ac-d">
      <summary>Ver la nota por criterio<ChevronDown className="i" aria-hidden="true" /></summary>
      <ul className="e-cr">
        {review.criteria.map((c) => {
          const conNota = c.score !== undefined && c.score !== null;
          const valor = conNota ? c.score : c.level !== undefined && c.level !== null ? (c.level / 4) * 100 : null;
          return (
            <li key={c.id}>
              <div><span>{c.name}</span><em>{conNota ? `${nota(c.score)}/100` : `Nivel ${c.level} de 4`}</em></div>
              <Barra valor={valor} etiqueta={`${c.name}: ${nota(valor)} de 100`} />
              {c.comment && <p>{c.comment}</p>}
            </li>
          );
        })}
      </ul>
    </details>
  );
}

function Enviada({ submission, state, recien, archivos }) {
  const titulo = useRef(null);
  useEffect(() => { if (recien) titulo.current?.focus(); }, [recien]);
  const ultima = submission?.lastRevision;
  const anteriores = (submission?.revisions || []).filter((r) => r.id !== ultima?.id);
  const aprobada = state.rawStatus === 'aprobada';
  return (
    <section className="ac-tu" id="mi-entrega" aria-labelledby="t-entrega">
      <h2 id="t-entrega" ref={titulo} tabIndex={-1}>{!state.graded ? 'Entrega enviada' : aprobada ? 'Aprobaste esta actividad' : 'Esta entrega no se aprobó'}</h2>
      {state.graded
        ? <div className="ac-nota" aria-label={`Nota ${nota(state.score100)} de 100`}>{nota(state.score100)}<small>de 100</small></div>
        : <p>Tu docente la está revisando. La nota aparecerá aquí.</p>}
      {submission?.feedback && <div className="ac-av"><b>Lo que dice tu docente</b><p>{submission.feedback}</p></div>}
      <PorCriterio review={submission?.rubricReview} />
      <Version revision={ultima} titulo="Lo que enviaste" archivos={archivos} />
      {anteriores.length > 0 && (
        <details className="ac-d">
          <summary>{contar(anteriores.length, 'versión anterior', 'versiones anteriores')}<ChevronDown className="i" aria-hidden="true" /></summary>
          {anteriores.map((r) => <Version key={r.id} revision={r} archivos={archivos} />)}
        </details>
      )}
    </section>
  );
}

export default function ActividadCurso() {
  const { activityId } = useParams();
  const { data, courseId, rutas, reload } = useCourseData();
  const toast = useToast();
  const detail = useAsync(({ signal }) => get(`/me/courses/${courseId}/activities/${activityId}`, { signal }), [courseId, activityId]);
  const [texto, setTexto] = useState('');
  const [enlace, setEnlace] = useState('');
  const [archivo, setArchivo] = useState(null);
  const [abiertos, setAbiertos] = useState({});
  const [guardado, setGuardado] = useState({ estado: 'listo' });
  const [confirmar, setConfirmar] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const grupo = useAsync(({ signal }) => get(rutaDelGrupo(courseId, activityId), { signal }).catch((err) => {
    // Sin acceso a la actividad completa no hay grupo: la tarjeta del certificado ya lo explica.
    if (err.status === 402) return null;
    throw err;
  }), [courseId, activityId]);
  const [conGrupo, setConGrupo] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState(null);
  const [recien, setRecien] = useState(false);
  const [panelVisible, setPanelVisible] = useState(false);
  const cargadoDe = useRef(null);
  const ultimoGuardado = useRef(null);
  const enviandoRef = useRef(false);
  const panel = useRef(null);

  const activity = detail.data?.activity;
  const submission = detail.data?.submission;
  const state = detail.data?.state;
  const ajustes = state?.rawStatus === 'requiere_ajustes';
  const editable = Boolean(state) && (['sin_entregar', 'borrador'].includes(state.status) || ajustes);
  // Sin certificado se prepara y se comparte con el grupo; la revisión docente es del certificado.
  const sinRevision = editable && detail.data?.revisionIncluida === false;
  const bloqueada = sinRevision && !detail.data?.puedeTrabajar;
  const payload = useMemo(() => ({ text: texto.trim() || null, link: enlace.trim() || null, fileId: archivo?.id || null }), [texto, enlace, archivo]);
  const clave = JSON.stringify(payload);
  const conContenido = Boolean(payload.text || payload.link || payload.fileId);
  const enlaceMal = !enlaceValido(enlace);
  const sinGuardar = editable && conContenido && clave !== ultimoGuardado.current;

  // Al abrir (o al llegar una versión nueva): el borrador, o la última versión si hay que corregirla.
  useEffect(() => {
    if (!activity || !state) return;
    const llave = `${activity.id}:${submission?.currentRevision || 0}:${state.rawStatus || state.status}`;
    if (cargadoDe.current === llave) return;
    cargadoDe.current = llave;
    const borrador = submission?.draft || null;
    const ultima = ajustes ? submission?.lastRevision : null;
    const t = borrador?.text || ultima?.text_body || '';
    const l = borrador?.link || ultima?.link_url || '';
    const f = borrador?.fileId || ultima?.file_id || null;
    setTexto(t);
    setEnlace(l);
    setArchivo(f ? { id: f, name: detail.data?.files?.[f]?.name || 'Archivo de la entrega', size: detail.data?.files?.[f]?.size } : null);
    // Lo que llega ya está en el servidor: no hay nada que autoguardar hasta que cambie.
    ultimoGuardado.current = JSON.stringify({ text: t.trim() || null, link: l.trim() || null, fileId: f });
    setGuardado({ estado: borrador ? 'listo' : 'nuevo' });
    setAbiertos({ texto: Boolean(t) || !activity.allowFile, enlace: Boolean(l) || (!activity.allowFile && !activity.allowText) });
  }, [activity, state, submission, ajustes, detail.data]);

  const guardar = useCallback(async () => {
    if (enviandoRef.current || !conContenido || enlaceMal) return false;
    const esta = clave;
    setGuardado({ estado: 'guardando' });
    try {
      await put(`/me/courses/${courseId}/activities/${activityId}/draft`, payload);
      ultimoGuardado.current = esta;
      if (!enviandoRef.current) setGuardado({ estado: 'ok', cuando: new Date() });
      return true;
    } catch (err) {
      if (!enviandoRef.current) setGuardado({ estado: 'mal', error: err.message });
      return false;
    }
  }, [activityId, clave, conContenido, courseId, enlaceMal, payload]);

  // Autoguardado: poco después de dejar de escribir.
  useEffect(() => {
    if (!editable || bloqueada || !conContenido || enlaceMal) return undefined;
    if (clave === ultimoGuardado.current) return undefined;
    setGuardado((g) => (g.estado === 'guardando' ? g : { estado: 'pendiente' }));
    const t = setTimeout(guardar, AUTOGUARDADO_MS);
    return () => clearTimeout(t);
  }, [clave, editable, bloqueada, conContenido, enlaceMal, guardar]);

  // Si se va con cambios sin guardar, el navegador pregunta.
  useEffect(() => {
    if (!sinGuardar) return undefined;
    const aviso = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', aviso);
    return () => window.removeEventListener('beforeunload', aviso);
  }, [sinGuardar]);

  // El botón que acompaña la lectura se esconde cuando el panel está a la vista.
  useEffect(() => {
    const el = panel.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([e]) => setPanelVisible(e.isIntersecting), { rootMargin: '0px 0px -20% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [detail.data, editable]);

  const miEntrega = grupo.data?.miEntrega;
  const yaCompartida = Boolean(miEntrega)
    && (miEntrega.texto || null) === payload.text
    && (miEntrega.enlace || null) === payload.link
    && (miEntrega.archivo?.id || null) === payload.fileId;
  useEffect(() => { if (miEntrega) setMensaje(miEntrega.mensaje || ''); }, [miEntrega]);

  const publicarEnGrupo = async () => {
    grupo.setData(await put(`${rutaDelGrupo(courseId, activityId)}/mi-entrega`, { mensaje: mensaje.trim() || null }));
  };
  const irA = (id) => window.requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));

  const enviar = async () => {
    enviandoRef.current = true;
    setEnviando(true);
    setError(null);
    try {
      await post(`/me/courses/${courseId}/activities/${activityId}/submissions`, payload);
      ultimoGuardado.current = clave;
      setConfirmar(false);
      setRecien(true);
      let compartida = false;
      if (conGrupo) {
        try { await publicarEnGrupo(); compartida = true; } catch (err) { toast.error(`Tu entrega llegó al docente, pero no se compartió: ${err.message}`); }
      }
      await detail.reload();
      reload();
      toast.success(compartida ? 'Entrega enviada y compartida con tu grupo.' : 'Entrega enviada.');
      irA('mi-entrega');
    } catch (err) {
      setError(err);
      setConfirmar(false);
    } finally {
      enviandoRef.current = false;
      setEnviando(false);
    }
  };

  const compartir = async () => {
    setEnviando(true);
    setError(null);
    try {
      // La copia sale de lo guardado: primero se guarda lo último que escribió.
      if (sinGuardar && !(await guardar())) throw new Error('No se pudo guardar tu trabajo. Inténtalo de nuevo.');
      await publicarEnGrupo();
      toast.success('Tu grupo ya puede ver tu trabajo.');
      window.requestAnimationFrame(() => document.getElementById('grupo-entregas')?.click());
      irA('conversacion');
    } catch (err) {
      setError(err);
      irA('mi-entrega');
    } finally {
      setEnviando(false);
    }
  };

  const unidad = useMemo(() => {
    const i = (data.snapshot?.modules || []).findIndex((m) => (m.resources || []).some((r) => r.type === 'activity' && String(r.id) === String(activityId)));
    return i >= 0 ? i + 1 : null;
  }, [data.snapshot, activityId]);

  const c = useMemo(() => (activity ? ordenarConsigna(activity) : null), [activity]);
  const plazo = activity && editable ? plazoDe(activity.dueAt) : null;
  const alternar = (cual) => {
    setAbiertos((a) => ({ ...a, [cual]: true }));
    requestAnimationFrame(() => document.getElementById(`entrega-${cual}`)?.focus());
  };
  const aceptaPdf = !activity?.acceptedExtensions?.length || activity.acceptedExtensions.includes('pdf');
  const puedeCompartir = Boolean(grupo.data?.puedo.compartir);
  const pregunta = (
    <div className="ac-f">
      <label htmlFor="compartir-mensaje">¿Qué quieres preguntarle al grupo? (opcional)</label>
      <input id="compartir-mensaje" value={mensaje} onChange={(e) => setMensaje(e.target.value)} maxLength={600} placeholder="Por ejemplo: ¿me falta alguna norma?" />
      <small>Lo verán tus docentes y quienes ya compartieron el suyo. Quita los datos de pacientes o de tu empresa.</small>
    </div>
  );

  return (
    <MarcoDeEntregas simple lugar={activity && tituloDeActividad(activity.title, unidad)} ayuda={{ titulo: '¿Te quedaste en alguna parte?', texto: 'Dime en qué instrucción vas y te oriento.' }} data={data} rutas={rutas} courseId={courseId} volver={{ to: rutas.evaluacion, label: 'Tus entregas' }}>
      {activity && (
        <header className="ac-t">
          <h1>{tituloDeActividad(activity.title, unidad)}</h1>
          <p>
            {[
              `Entrega: ${comoSeEntrega(activity)}`,
              c.tiempo,
              activity.weight ? `${nota(activity.weight)} % de la nota` : null,
            ].filter(Boolean).join(' · ')}
            {plazo && <> · <b className={plazo.tono === 'ml' ? 'ml' : undefined}>{plazo.corto}</b></>}
          </p>
        </header>
      )}
      {detail.loading && !detail.data && <Cargando texto="Cargando la actividad…" />}
      {detail.error && !detail.data && <Fallo error={detail.error} onReintentar={detail.reload} />}

      {activity && state && (
        <>
          {/* Ya enviada, lo primero es el resultado. */}
          {!editable && <Enviada submission={submission} state={state} recien={recien} archivos={detail.data.files} />}
          <Consigna activity={activity} c={c} />

          {bloqueada && (
            <div className="ac-tu" id="mi-entrega">
              <RecordatorioCertificado courseId={courseId} fijo titulo="Para enviar esta actividad, estudia con certificado" />
            </div>
          )}

          {editable && !bloqueada && (
            <section className="ac-tu" id="mi-entrega" ref={panel} aria-labelledby="t-entrega">
              <h2 id="t-entrega">{ajustes ? 'Corrige tu entrega' : 'Tu trabajo'}</h2>
              {ajustes && (
                <>
                  <div className="ac-av"><b>Tu docente pidió ajustes</b><p>{submission?.feedback || 'Revisa los comentarios por criterio.'}</p></div>
                  <PorCriterio review={submission?.rubricReview} />
                </>
              )}

              <div className="ac-ca">
                {activity.allowFile && (
                  <div className="ac-up">
                    <FileUploader
                      purpose="entrega"
                      context={{ activityId: activity.id }}
                      value={archivo}
                      onChange={setArchivo}
                      invitacion={aceptaPdf ? 'Subir mi PDF' : 'Subir mi archivo'}
                      dibujo={<DibujoArchivo extension={aceptaPdf ? 'pdf' : activity.acceptedExtensions[0]} />}
                      boton={<><Upload className="i" aria-hidden="true" />Elegir archivo</>}
                      preview={(a) => <MiniaturaPdf archivo={a} />}
                      accept={(activity.acceptedExtensions || []).map((e) => `.${e}`).join(',') || undefined}
                    />
                  </div>
                )}
                {activity.allowText && abiertos.texto && (
                  <div className="ac-f">
                    <label htmlFor="entrega-texto">Tu respuesta</label>
                    <textarea id="entrega-texto" value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={50000} rows={8} placeholder="Escribe o pega aquí tu respuesta" />
                    {palabras(texto) > 0 && <small>{contar(palabras(texto), 'palabra', 'palabras')}</small>}
                  </div>
                )}
                {activity.allowLink && abiertos.enlace && (
                  <div className="ac-f">
                    <label htmlFor="entrega-enlace">Enlace de tu trabajo</label>
                    <input id="entrega-enlace" type="url" inputMode="url" value={enlace} onChange={(e) => setEnlace(e.target.value)} placeholder="https://" aria-invalid={enlaceMal || undefined} aria-describedby="entrega-enlace-ayuda" />
                    <small id="entrega-enlace-ayuda" className={enlaceMal ? 'ml' : undefined}>{enlaceMal ? 'El enlace debe empezar por https://' : 'Revisa que se pueda abrir sin pedir permiso.'}</small>
                  </div>
                )}
              </div>
              {((activity.allowText && !abiertos.texto) || (activity.allowLink && !abiertos.enlace)) && (
                <div className={`ac-op${conContenido ? ' ch' : ''}`}>
                  {activity.allowText && !abiertos.texto && <button type="button" onClick={() => alternar('texto')}><DibujoEscribir /><span><b>Escribir</b><small>Redáctalo aquí mismo</small></span></button>}
                  {activity.allowLink && !abiertos.enlace && <button type="button" onClick={() => alternar('enlace')}><DibujoEnlace /><span><b>Pegar un enlace</b><small>Drive, OneDrive o video</small></span></button>}
                </div>
              )}

              {conContenido && puedeCompartir && (
                <div className="ac-ca">
                  {!sinRevision && !miEntrega && (
                    <label className="ac-ck"><input type="checkbox" checked={conGrupo} onChange={(e) => setConGrupo(e.target.checked)} /><span>Compartir también con mi grupo, para recibir comentarios</span></label>
                  )}
                  {(sinRevision ? !yaCompartida : conGrupo) && pregunta}
                </div>
              )}

              {error && <p className="ac-nt" role="alert" style={{ color: '#a1283b' }}>{error.message}</p>}
              <div className="ac-ir ac-fin">
                {!sinRevision ? (
                  <button type="button" className="ac-b" onClick={() => setConfirmar(true)} disabled={!conContenido || enlaceMal || enviando}><Send className="i" aria-hidden="true" />{ajustes ? 'Enviar la corrección' : 'Enviar al docente'}</button>
                ) : yaCompartida ? (
                  <p className="ac-ok" role="status"><Check className="i" aria-hidden="true" />Compartido con tu grupo</p>
                ) : puedeCompartir && (
                  <button type="button" className="ac-b" onClick={compartir} disabled={!conContenido || enlaceMal || enviando}><Users className="i" aria-hidden="true" />{enviando ? 'Compartiendo…' : miEntrega ? 'Actualizar en el grupo' : 'Compartir con mi grupo'}</button>
                )}
                {!conContenido && (!sinRevision || puedeCompartir) && <span>El botón se activa cuando agregues tu trabajo.</span>}
                {guardado.estado === 'mal'
                  ? <span className="ml" role="alert">{guardado.error || 'No se pudo guardar.'} <button type="button" className="ac-x" onClick={guardar}>Reintentar</button></span>
                  : conContenido && !yaCompartida && <span role="status">{guardado.estado === 'ok' ? `Guardado a las ${hora(guardado.cuando)}` : ['guardando', 'pendiente'].includes(guardado.estado) ? 'Guardando…' : 'Borrador guardado'}</span>}
              </div>

              {sinRevision && (
                <details className="ac-d">
                  <summary>¿Quieres que un docente la califique?<ChevronDown className="i" aria-hidden="true" /></summary>
                  <RecordatorioCertificado courseId={courseId} fijo titulo="Nota y comentarios de un docente" />
                </details>
              )}
            </section>
          )}

          {editable && !bloqueada && !panelVisible && !yaCompartida && (
            <div className="ac-fl">
              <a className="ac-b" href="#mi-entrega"><Upload className="i" aria-hidden="true" />{ajustes ? 'Corregir mi entrega' : conContenido ? 'Seguir con mi trabajo' : activity.allowFile ? 'Subir mi trabajo' : 'Hacer mi entrega'}</a>
            </div>
          )}
        </>
      )}

      {activity && grupo.data !== null && (
        <GrupoDeActividad courseId={courseId} activityId={activityId} grupo={grupo} onCompartir={editable ? () => irA('mi-entrega') : compartir} />
      )}

      {confirmar && (
        <Ventana titulo={ajustes ? '¿Enviamos la corrección?' : '¿Enviamos tu entrega?'} onCerrar={() => { if (!enviando) setConfirmar(false); }}>
          <p>{[payload.fileId && (archivo?.name || 'Tu archivo'), payload.text && contar(palabras(texto), 'palabra', 'palabras'), payload.link && dominio(payload.link)].filter(Boolean).join(' · ')}</p>
          {plazo?.tono === 'ml' && <p className="dl-e">El plazo ya venció: quedará como entrega tardía.</p>}
          <p>No podrás cambiarla mientras tu docente la revisa.</p>
          <button type="button" className="ac-b" onClick={enviar} disabled={enviando} aria-busy={enviando || undefined}><Send className="i" aria-hidden="true" />{enviando ? 'Enviando…' : 'Enviar'}</button>
          <button type="button" className="dl-y" onClick={() => setConfirmar(false)} disabled={enviando}>Seguir editando</button>
        </Ventana>
      )}
    </MarcoDeEntregas>
  );
}
