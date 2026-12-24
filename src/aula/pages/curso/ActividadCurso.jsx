/**
 * Una actividad del curso y su entrega.
 *
 * A la izquierda, la consigna (caso, instrucciones, lo que debe contener,
 * materiales y rúbrica). A la derecha, «Tu entrega», que acompaña la
 * lectura: el texto, el enlace o el archivo en pestañas, lo que se va a
 * enviar y un solo botón. El borrador se guarda solo mientras se escribe.
 *
 * Después del envío, el mismo panel muestra el recibo, la revisión del
 * docente y la nota. Si el docente pide ajustes, vuelve a abrirse con la
 * versión anterior lista para corregir.
 *
 * Las reglas son las del servidor (api/lib/aula/pedagogia.js): qué
 * formatos recibe, el tamaño de los archivos y quién puede enviar.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  AlertTriangle, Check, CheckCircle2, Clock3, CloudOff, Download, ExternalLink, FileText, FileUp, Link2,
  Loader2, MessageSquareQuote, PenLine, RotateCcw, Send, Share2, Type,
} from 'lucide-react';
import { fileUrl, get, post, put } from '../../api';
import { useAsync } from '../../hooks';
import { FileUploader } from '../../ui/FileUploader';
import { useToast } from '../../ui/Toast';
import { Ventana } from '../../../components/clase/piezas';
import GrupoDeActividad, { Archivo, rutaDelGrupo } from '../../entregas/GrupoDeActividad';
import { ordenarConsigna, tituloDeActividad } from '../../entregas/consigna';
import RecordatorioCertificado from '../../components/RecordatorioCertificado';
import { useCourseData } from './CursoParticipante';
import {
  Acciones, Anillo, Aviso, Barra, Boton, Cargando, Fallo, MarcoDeEntregas, Pasos, Pildora, Plazo, Rubrica, Texto,
  conPunto, contar, fechaCorta, fechaYHora, hora, nota, plazoDe, useLateral,
} from '../../entregas/piezas';

const PASOS = ['Prepara', 'Envía', 'En revisión', 'Nota'];
const PASOS_EN_GRUPO = ['Prepara', 'Comparte', 'Recibe comentarios'];
const FORMATOS = {
  texto: { nombre: 'Texto', icono: Type },
  enlace: { nombre: 'Enlace', icono: Link2 },
  archivo: { nombre: 'PDF o archivo', icono: FileUp },
};
const enlaceValido = (v) => !v || /^https?:\/\/\S+$/i.test(v.trim());
const palabras = (t) => (t.trim() ? t.trim().split(/\s+/).length : 0);
const dominio = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; } };
const AUTOGUARDADO_MS = 1600;

/** Lo que el estudiante marca de la lista «Qué debe contener». Solo en este navegador. */
function useListaPropia(clave, total) {
  const llave = `edvanta-entrega-lista-${clave}`;
  const [marcadas, setMarcadas] = useState(() => {
    try { return new Set(JSON.parse(window.localStorage.getItem(llave) || '[]')); } catch { return new Set(); }
  });
  const cambiar = (i) => setMarcadas((m) => {
    const n = new Set(m);
    if (n.has(i)) n.delete(i); else n.add(i);
    try { window.localStorage.setItem(llave, JSON.stringify([...n].filter((x) => x < total))); } catch { /* sin almacenamiento */ }
    return n;
  });
  return [marcadas, cambiar];
}

function estadoDe(state, guardadoLocal) {
  if (state.rawStatus === 'requiere_ajustes') return { tono: 'rv', texto: 'Devuelta con ajustes' };
  if (state.graded) return state.rawStatus === 'aprobada' ? { tono: 'ok', texto: 'Aprobada' } : { tono: 'ml', texto: 'No aprobada' };
  if (state.submitted) return { tono: 'rv', texto: 'En revisión' };
  if (state.draft || guardadoLocal) return { tono: '', texto: 'Borrador guardado' };
  return { tono: '', texto: 'Sin entregar' };
}

// ── La consigna ──────────────────────────────────────────────

function Lista({ puntos, clave }) {
  const [marcadas, cambiar] = useListaPropia(clave, puntos.length);
  const listos = puntos.filter((_, i) => marcadas.has(i)).length;
  return (
    <section className="e-cd lv" aria-labelledby="t-lista">
      <h2 id="t-lista">Revisa antes de enviar</h2>
      <ul className="e-ck">
        {puntos.map((punto, i) => (
          <li key={i}>
            <label>
              <input type="checkbox" checked={marcadas.has(i)} onChange={() => cambiar(i)} />
              <i aria-hidden="true"><Check className="i" /></i>
              <span>{punto}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="e-ck-n">
        <span>{listos} de {puntos.length} listos</span>
        <div style={{ width: 140 }}><Barra valor={(listos / puntos.length) * 100} etiqueta="Puntos revisados" /></div>
      </div>
    </section>
  );
}

function Materiales({ materiales }) {
  if (!materiales?.length) return null;
  return (
    <section className="e-cd" aria-labelledby="t-materiales">
      <h2 id="t-materiales">Materiales</h2>
      <div className="e-ma">
        {materiales.map((m, i) => (m.fileId ? (
          <a key={i} href={fileUrl(m.fileId, { download: true })}>
            <i aria-hidden="true"><FileText className="i" /></i>
            <span>{m.name}<small>Descargar</small></span>
            <Download className="i" aria-hidden="true" />
          </a>
        ) : (
          <a key={i} href={m.url} target="_blank" rel="noopener noreferrer">
            <i aria-hidden="true"><Link2 className="i" /></i>
            <span>{m.name}<small>{dominio(m.url)}, se abre en otra pestaña</small></span>
            <ExternalLink className="i" aria-hidden="true" />
          </a>
        )))}
      </div>
    </section>
  );
}

function Consigna({ activity, clave, lista = true }) {
  const c = useMemo(() => ordenarConsigna(activity), [activity]);
  const conRubrica = activity.rubric?.criteria?.length > 0;
  return (
    <div className="e-st">
      <section className="e-cd e-cs" aria-label="La actividad">
        {c.intro.map((p, i) => (
          <div key={i} className="e-in">
            {p.objetivos && <p>Al terminar esta actividad podrás:</p>}
            <Texto html={p.html} />
          </div>
        ))}
        {c.caso && <><h2>Caso de estudio</h2><Texto html={c.caso} /></>}
        {c.instrucciones && <><h2>Instrucciones</h2><Texto html={c.instrucciones} /></>}
        {(activity.expectedProduct || c.entregas || activity.extensionHint || c.tiempo) && (
          <>
            <h2>Qué entregas</h2>
            {activity.expectedProduct ? <p>{activity.expectedProduct}</p> : <Texto html={c.entregas} />}
            {(activity.extensionHint || c.tiempo) && (
              <dl className="e-tl">
                {activity.extensionHint && <div><dt>Extensión</dt><dd>{activity.extensionHint}</dd></div>}
                {c.tiempo && <div><dt>Tiempo</dt><dd>{c.tiempo}</dd></div>}
              </dl>
            )}
          </>
        )}
        {c.evaluacion && <><h2>Cómo se califica</h2><Texto html={c.evaluacion} /></>}
      </section>
      {lista && activity.pointsToSolve?.length > 0 && <Lista puntos={activity.pointsToSolve} clave={clave} />}
      {conRubrica && (
        <section className="e-cd" aria-labelledby="t-rubrica">
          <h2 id="t-rubrica">Cómo se califica</h2>
          <Rubrica rubrica={activity.rubric} />
        </section>
      )}
      <Materiales materiales={activity.materials} />
      {c.apoyo.length > 0 && (
        <section className="e-cd" aria-labelledby="t-apoyo">
          <h2 id="t-apoyo">Fuentes y apoyo</h2>
          {c.apoyo.map((p) => <div key={p.titulo}><h3>{p.titulo}</h3><Texto html={p.html} /></div>)}
        </section>
      )}
    </div>
  );
}

// ── Lo que ya se envió ───────────────────────────────────────

function Version({ revision, titulo, archivos = {} }) {
  if (!revision) return null;
  return (
    <div className="e-vr">
      <small>{titulo || `Versión ${revision.revision_number}`}, {fechaYHora(revision.submitted_at)}{revision.is_late ? ', tardía' : ''}</small>
      {revision.text_body && <pre>{revision.text_body}</pre>}
      {revision.link_url && <p><a className="e-lk" href={revision.link_url} target="_blank" rel="noopener noreferrer"><ExternalLink className="i" aria-hidden="true" />{dominio(revision.link_url)}</a></p>}
      {revision.file_id && <Archivo archivo={{ id: revision.file_id, nombre: archivos[revision.file_id]?.name || 'Archivo de la entrega', extension: archivos[revision.file_id]?.extension, peso: archivos[revision.file_id]?.size }} />}
    </div>
  );
}

function Revision({ submission, state }) {
  const criterios = submission?.rubricReview?.criteria || [];
  return (
    <>
      {state.graded && (
        <div className="e-re">
          <Anillo valor={state.score100} tono={state.rawStatus === 'aprobada' ? '' : 'nv'} tamano={120} etiqueta={`Nota ${nota(state.score100)} de 100`}>
            <b>{nota(state.score100)}</b><small>de 100</small>
          </Anillo>
          <div>
            <h2 style={{ fontSize: 22 }}>{state.rawStatus === 'aprobada' ? 'Aprobaste esta actividad' : 'Esta entrega no se aprobó'}</h2>
            <p style={{ marginTop: 6, fontSize: 15.5 }}>{submission?.reviewedAt ? conPunto(`Revisada el ${fechaYHora(submission.reviewedAt)}`) : 'Tu docente ya publicó la revisión.'}</p>
          </div>
        </div>
      )}
      {submission?.feedback && (
        <Aviso tono={state.rawStatus === 'requiere_ajustes' ? 'rv' : 'ok'} icono={MessageSquareQuote} titulo="Lo que dice tu docente">
          <p style={{ whiteSpace: 'pre-wrap' }}>{submission.feedback}</p>
        </Aviso>
      )}
      {criterios.length > 0 && (
        <div>
          <h3 className="e-h3" style={{ marginTop: 4 }}>Por criterio</h3>
          <ul className="e-cr">
            {criterios.map((c) => {
              const valor = c.score ?? (c.level !== undefined && c.level !== null ? (c.level / 4) * 100 : null);
              return (
                <li key={c.id}>
                  <div><span>{c.name}</span><em>{c.score !== undefined && c.score !== null ? `${nota(c.score)}/100` : `Nivel ${c.level} de 4`}</em></div>
                  <Barra valor={valor} etiqueta={`${c.name}: ${nota(valor)} de 100`} />
                  {c.comment && <p>{c.comment}</p>}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </>
  );
}

function Enviada({ activity, submission, state, rutas, recien, archivos }) {
  const estado = estadoDe(state);
  const titulo = useRef(null);
  useEffect(() => { if (recien) titulo.current?.focus(); }, [recien]);
  const ultima = submission?.lastRevision;
  const anteriores = (submission?.revisions || []).filter((r) => r.id !== ultima?.id);
  return (
    <section className="e-en e-ap" id="mi-entrega" aria-labelledby="t-entrega">
      <header>
        <h2 id="t-entrega" ref={titulo} tabIndex={-1}>{state.graded ? 'Tu resultado' : 'Entrega enviada'}</h2>
        <Pildora tono={estado.tono}>{estado.texto}</Pildora>
      </header>
      <Pasos pasos={PASOS} actual={state.graded ? PASOS.length : 2} />
      {!state.graded && (
        <Aviso tono="ok" icono={CheckCircle2} titulo={recien ? '¡Listo! Tu entrega llegó' : 'Tu entrega llegó'} rol={recien ? 'status' : undefined}>
          <p>Tu docente la va a revisar. La nota y los comentarios aparecen aquí y en «Tus entregas». Mientras está en revisión no se puede cambiar.</p>
        </Aviso>
      )}
      <Revision submission={submission} state={state} />
      {ultima && (
        <div className="e-rc">
          <dl>
            <div><dt>Versión</dt><dd>{ultima.revision_number}</dd></div>
            <div><dt>Enviada</dt><dd>{fechaCorta(ultima.submitted_at)}, {hora(ultima.submitted_at)}</dd></div>
            <div><dt>Plazo</dt><dd>{ultima.is_late ? 'Entregada tarde' : activity.dueAt ? 'A tiempo' : 'Sin fecha límite'}</dd></div>
          </dl>
        </div>
      )}
      <Version revision={ultima} titulo="Lo que enviaste" archivos={archivos} />
      {anteriores.length > 0 && (
        <details>
          <summary className="e-lk" style={{ cursor: 'pointer' }}>Ver {contar(anteriores.length, 'versión anterior', 'versiones anteriores')}</summary>
          <div style={{ marginTop: 10 }}>{anteriores.map((r) => <Version key={r.id} revision={r} archivos={archivos} />)}</div>
        </details>
      )}
      <Acciones lleno>
        <Boton to={rutas.evaluacion} tipo="s">Volver a tus entregas</Boton>
      </Acciones>
    </section>
  );
}

// ── El panel para entregar ───────────────────────────────────

function EstadoDelGuardado({ guardado, vacio, onGuardar }) {
  if (vacio) return <p className="e-sv">Con un archivo, un texto o un enlace basta.</p>;
  const { estado } = guardado;
  if (estado === 'guardando') return <p className="e-sv" role="status"><Loader2 className="i animate-spin" aria-hidden="true" />Guardando el borrador…</p>;
  if (estado === 'mal') {
    return (
      <p className="e-sv ml" role="alert">
        <CloudOff className="i" aria-hidden="true" />{guardado.error || 'No se pudo guardar el borrador.'}
        <button type="button" className="e-lk" onClick={onGuardar}>Reintentar</button>
      </p>
    );
  }
  if (estado === 'ok') return <p className="e-sv ok" role="status"><Check className="i" aria-hidden="true" />Borrador guardado a las {hora(guardado.cuando)}</p>;
  if (estado === 'pendiente') return <p className="e-sv"><Clock3 className="i" aria-hidden="true" />Cambios sin guardar…</p>;
  if (estado === 'nuevo') return <p className="e-sv"><PenLine className="i" aria-hidden="true" />Se guarda solo cuando haces un cambio.</p>;
  return <p className="e-sv"><Check className="i" aria-hidden="true" />Tu borrador está guardado.</p>;
}

function PestanasDeFormato({ formatos, actual, onCambiar, llenos }) {
  if (formatos.length < 2) return null;
  const mover = (e, i) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = formatos[(i + d + formatos.length) % formatos.length];
    onCambiar(n);
    requestAnimationFrame(() => document.getElementById(`formato-${n}`)?.focus());
  };
  return (
    <div className="e-fm" role="tablist" aria-label="Cómo entregar" style={{ '--n': formatos.length }}>
      {formatos.map((f, i) => {
        const { nombre, icono: Icono } = FORMATOS[f];
        return (
          <button
            key={f}
            id={`formato-${f}`}
            type="button"
            role="tab"
            aria-selected={actual === f}
            aria-controls={`panel-${f}`}
            tabIndex={actual === f ? 0 : -1}
            onClick={() => onCambiar(f)}
            onKeyDown={(e) => mover(e, i)}
          >
            <Icono className="i" aria-hidden="true" />{nombre}
            {llenos[f] && <em aria-label="con contenido" />}
          </button>
        );
      })}
    </div>
  );
}

function LoQueVasAEnviar({ formatos, texto, enlace, archivo, onIr }) {
  const filas = {
    texto: { si: Boolean(texto.trim()), titulo: 'Texto', detalle: texto.trim() ? contar(palabras(texto), 'palabra', 'palabras') : 'Sin escribir', icono: Type },
    enlace: { si: Boolean(enlace.trim()), titulo: 'Enlace', detalle: enlace.trim() ? dominio(enlace.trim()) : 'Sin enlace', icono: Link2 },
    archivo: { si: Boolean(archivo), titulo: 'PDF o archivo', detalle: archivo ? archivo.name || 'Archivo de la entrega' : 'Sin archivo', icono: FileUp },
  };
  const listas = formatos.filter((f) => filas[f].si);
  if (!listas.length) return null;
  return (
    <div>
      <h3 className="e-h3" style={{ margin: '0 0 10px', fontSize: 16.5 }}>Lo que vas a enviar</h3>
      <ul className="e-ld">
        {listas.map((f) => {
          const r = filas[f];
          return (
            <li key={f} className="si">
              <i aria-hidden="true"><Check className="i" /></i>
              <span><b>{r.titulo}</b><small>{r.detalle}</small></span>
              {formatos.length > 1 && <button type="button" onClick={() => onIr(f)}>Ver</button>}
            </li>
          );
        })}
      </ul>
    </div>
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
  const [formato, setFormato] = useState(null);
  const [guardado, setGuardado] = useState({ estado: 'listo' });
  const [confirmar, setConfirmar] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const grupo = useAsync(({ signal }) => get(rutaDelGrupo(courseId, activityId), { signal }).catch((err) => {
    // Sin acceso a la actividad completa no hay grupo: la tarjeta del certificado ya lo explica.
    if (err.status === 402) return null;
    throw err;
  }), [courseId, activityId]);
  const [compartir, setCompartir] = useState(false);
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
  const formatos = useMemo(() => (activity ? [
    activity.allowFile && 'archivo', activity.allowText && 'texto', activity.allowLink && 'enlace',
  ].filter(Boolean) : []), [activity]);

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
    setFormato((actual) => actual || (f ? 'archivo' : t ? 'texto' : l ? 'enlace' : null));
  }, [activity, state, submission, ajustes, detail.data]);

  const formatoActual = formatos.includes(formato) ? formato : formatos[0];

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

  useLateral(editable, panel);

  // En el celular, el botón «Ir a mi entrega» se esconde cuando el panel está a la vista.
  useEffect(() => {
    const el = panel.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([e]) => setPanelVisible(e.isIntersecting), { rootMargin: '0px 0px -30% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [detail.data, editable]);

  const enviar = async () => {
    enviandoRef.current = true;
    setEnviando(true);
    setError(null);
    try {
      await post(`/me/courses/${courseId}/activities/${activityId}/submissions`, payload);
      ultimoGuardado.current = clave;
      setConfirmar(false);
      setRecien(true);
      await detail.reload();
      reload();
      toast.success('Entrega enviada. Queda en revisión.');
      window.requestAnimationFrame(() => document.getElementById('mi-entrega')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    } catch (err) {
      setError(err);
      setConfirmar(false);
    } finally {
      enviandoRef.current = false;
      setEnviando(false);
    }
  };

  const abrirCompartir = () => {
    setMensaje(grupo.data?.miEntrega?.mensaje || '');
    setError(null);
    setCompartir(true);
  };
  const confirmarCompartir = async () => {
    setEnviando(true);
    setError(null);
    try {
      // La copia sale de lo guardado: primero se guarda lo último que escribió.
      if (sinGuardar && !(await guardar())) throw new Error('No se pudo guardar tu trabajo. Inténtalo de nuevo.');
      grupo.setData(await put(`${rutaDelGrupo(courseId, activityId)}/mi-entrega`, { mensaje: mensaje.trim() || null }));
      setCompartir(false);
      toast.success('Tu grupo ya puede ver y comentar tu trabajo.');
      window.requestAnimationFrame(() => {
        document.getElementById('grupo-entregas')?.click();
        document.getElementById('conversacion')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } catch (err) {
      setError(err);
    } finally {
      setEnviando(false);
    }
  };

  const unidad = useMemo(() => {
    const i = (data.snapshot?.modules || []).findIndex((m) => (m.resources || []).some((r) => r.type === 'activity' && String(r.id) === String(activityId)));
    return i >= 0 ? i + 1 : null;
  }, [data.snapshot, activityId]);

  const estado = state ? estadoDe(state, guardado.estado === 'ok') : null;
  // El plazo solo importa mientras se puede entregar.
  const plazo = activity && editable ? plazoDe(activity.dueAt) : null;
  const nombresDeFormato = formatos.map((f) => FORMATOS[f].nombre.toLowerCase());
  const comoSeEntrega = nombresDeFormato.length > 1
    ? `${nombresDeFormato.slice(0, -1).join(', ')} o ${nombresDeFormato.at(-1)}`
    : nombresDeFormato[0];
  const numeroDeVersion = (submission?.currentRevision || 0) + 1;
  const llenos = { texto: Boolean(texto.trim()), enlace: Boolean(enlace.trim()), archivo: Boolean(archivo) };

  return (
    <MarcoDeEntregas
      data={data}
      rutas={rutas}
      courseId={courseId}
      volver={{ to: rutas.evaluacion, label: 'Tus entregas' }}
      sobre={unidad ? `Unidad ${unidad}` : null}
      titulo={activity ? tituloDeActividad(activity.title, unidad) : 'Actividad'}
      datos={activity ? [
        activity.weight ? `${nota(activity.weight)} % de la nota` : 'Formativa',
        comoSeEntrega && `Se entrega en ${comoSeEntrega.replace('pdf', 'PDF')}`,
        plazo && plazo.corto,
      ] : []}
      lado={estado && <Pildora tono={estado.tono === '' ? 'bl' : estado.tono}>{estado.texto}</Pildora>}
    >
      {detail.loading && !detail.data && <Cargando texto="Cargando la actividad…" />}
      {detail.error && !detail.data && <Fallo error={detail.error} onReintentar={detail.reload} />}

      {activity && state && (
        // Ya enviada, lo primero es el resultado: en el celular va arriba.
        <div className={`e-g2${editable ? '' : ' res'}${editable && !bloqueada ? ' con-fj' : ''}`}>
          {editable && <Consigna activity={activity} clave={`${courseId}-${activity.id}`} />}

          <div className={editable ? 'e-lt' : undefined} ref={panel}>
            {error && !compartir && <div style={{ marginBottom: 14 }}><Aviso tono="ml" icono={AlertTriangle} titulo="No se pudo enviar" rol="alert"><p>{error.message}</p></Aviso></div>}

            {!editable ? (
              <Enviada activity={activity} submission={submission} state={state} rutas={rutas} recien={recien} archivos={detail.data.files} />
            ) : bloqueada ? (
              <RecordatorioCertificado courseId={courseId} fijo titulo="Para enviar esta actividad, estudia con certificado" />
            ) : (
              <section className="e-en" id="mi-entrega" aria-labelledby="t-entrega">
                <header>
                  <h2 id="t-entrega">{ajustes ? `Versión ${numeroDeVersion}` : 'Tu entrega'}</h2>
                  <Pildora tono={estado.tono}>{estado.texto}</Pildora>
                </header>
                {sinRevision
                  ? <Pasos pasos={PASOS_EN_GRUPO} actual={!grupo.data?.miEntrega ? (conContenido ? 1 : 0) : grupo.data.miEntrega.comentarios ? 3 : 2} />
                  : <Pasos pasos={PASOS} actual={conContenido ? 1 : 0} />}

                {ajustes && (
                  <Aviso tono="rv" icono={RotateCcw} titulo="Tu docente pidió ajustes">
                    {submission?.feedback ? <p style={{ whiteSpace: 'pre-wrap' }}>{submission.feedback}</p> : <p>Revisa los comentarios por criterio y envía una versión corregida.</p>}
                    <p>Te dejamos tu versión anterior para que la corrijas.</p>
                  </Aviso>
                )}
                {ajustes && submission?.rubricReview?.criteria?.length > 0 && (
                  <details>
                    <summary className="e-lk" style={{ cursor: 'pointer' }}>Ver la revisión por criterio</summary>
                    <Revision submission={{ rubricReview: submission.rubricReview }} state={{}} />
                  </details>
                )}
                <Plazo fecha={activity.dueAt} />

                <PestanasDeFormato formatos={formatos} actual={formatoActual} onCambiar={setFormato} llenos={llenos} />

                {formatoActual === 'texto' && (
                  <div className="e-cp" id="panel-texto" role={formatos.length > 1 ? 'tabpanel' : undefined} aria-labelledby={formatos.length > 1 ? 'formato-texto' : undefined}>
                    <label htmlFor="entrega-texto">Escribe tu entrega</label>
                    <textarea
                      id="entrega-texto"
                      value={texto}
                      onChange={(e) => setTexto(e.target.value)}
                      placeholder="Escribe o pega aquí tu respuesta: el análisis del caso, el informe o el procedimiento."
                      maxLength={50000}
                      rows={10}
                    />
                    <div className="e-cn2">
                      <span className="n">{contar(palabras(texto), 'palabra', 'palabras')}</span>
                      {activity.extensionHint && <span>Orientación: {activity.extensionHint}</span>}
                    </div>
                  </div>
                )}
                {formatoActual === 'enlace' && (
                  <div className="e-cp" id="panel-enlace" role={formatos.length > 1 ? 'tabpanel' : undefined} aria-labelledby={formatos.length > 1 ? 'formato-enlace' : undefined}>
                    <label htmlFor="entrega-enlace">Pega el enlace de tu trabajo</label>
                    <input
                      id="entrega-enlace"
                      type="url"
                      inputMode="url"
                      value={enlace}
                      onChange={(e) => setEnlace(e.target.value)}
                      placeholder="https://"
                      aria-invalid={enlaceMal || undefined}
                      aria-describedby="entrega-enlace-ayuda"
                    />
                    {enlaceMal
                      ? <p className="e-er" id="entrega-enlace-ayuda">El enlace debe empezar por https://</p>
                      : <p className="e-hn" id="entrega-enlace-ayuda">Un documento de Google Drive, OneDrive, Canva o similar. Revisa que tu docente pueda abrirlo sin pedir permiso.</p>}
                  </div>
                )}
                {formatoActual === 'archivo' && (
                  <div id="panel-archivo" role={formatos.length > 1 ? 'tabpanel' : undefined} aria-labelledby={formatos.length > 1 ? 'formato-archivo' : undefined}>
                    <FileUploader
                      purpose="entrega"
                      context={{ activityId: activity.id }}
                      value={archivo}
                      onChange={setArchivo}
                      label="Sube tu archivo"
                      hint={`${(activity.acceptedExtensions || []).length ? `Formatos: ${(activity.acceptedExtensions || []).map((e) => e.toUpperCase()).join(', ')}. ` : ''}Hasta ${activity.maxFileMb} MB.`}
                      accept={(activity.acceptedExtensions || []).map((e) => `.${e}`).join(',') || undefined}
                    />
                  </div>
                )}

                <LoQueVasAEnviar formatos={formatos} texto={texto} enlace={enlace} archivo={archivo} onIr={setFormato} />
                <EstadoDelGuardado guardado={guardado} vacio={!conContenido} onGuardar={guardar} />

                <Acciones lleno>
                  {!sinRevision && (
                    <Boton icono={Send} onClick={() => setConfirmar(true)} disabled={!conContenido || enlaceMal || enviando}>
                      {ajustes ? `Revisar y enviar la versión ${numeroDeVersion}` : 'Enviar al docente'}
                    </Boton>
                  )}
                  {grupo.data?.puedo.compartir && (
                    <Boton tipo={sinRevision ? 'p' : 's'} icono={Share2} onClick={abrirCompartir} disabled={!conContenido || enlaceMal || enviando}>
                      {grupo.data.miEntrega ? 'Actualizar en el grupo' : 'Compartir con el grupo'}
                    </Boton>
                  )}
                </Acciones>
              </section>
            )}
            {sinRevision && !bloqueada && (
              <div className="e-fo-up"><RecordatorioCertificado courseId={courseId} fijo titulo="¿Quieres que un docente la califique?" /></div>
            )}
          </div>

          {!editable && <Consigna activity={activity} clave={`${courseId}-${activity.id}`} lista={false} />}

          {editable && !bloqueada && !panelVisible && (
            <div className="pg e-acc e-fj">
              <Boton href="#mi-entrega" icono={PenLine}>{ajustes ? 'Corregir mi entrega' : conContenido ? 'Seguir con mi entrega' : 'Preparar mi entrega'}</Boton>
            </div>
          )}
        </div>
      )}

      {activity && grupo.data !== null && (
        <GrupoDeActividad
          courseId={courseId}
          activityId={activityId}
          grupo={grupo}
          onCompartir={abrirCompartir}
          puedeCompartir={editable ? conContenido && !enlaceMal : true}
        />
      )}

      {compartir && (
        <Ventana titulo="Comparte tu trabajo con el grupo" onCerrar={() => { if (!enviando) setCompartir(false); }}>
          <p>Lo ven tus docentes y quienes ya hicieron su entrega. Quita antes los datos de pacientes o de tu empresa.</p>
          <div className="e-cp">
            <label htmlFor="compartir-mensaje">¿Qué quieres que te comenten? (opcional)</label>
            <textarea id="compartir-mensaje" value={mensaje} onChange={(e) => setMensaje(e.target.value)} rows={3} maxLength={600} placeholder="Por ejemplo: ¿la tabla compara bien los cuatro marcos?" />
          </div>
          {error && <p role="alert" className="dl-e">{error.message}</p>}
          <Boton icono={Share2} onClick={confirmarCompartir} disabled={enviando} aria-busy={enviando || undefined}>{enviando ? 'Compartiendo…' : 'Compartir'}</Boton>
          <button type="button" className="dl-y" onClick={() => setCompartir(false)} disabled={enviando}>Cancelar</button>
        </Ventana>
      )}

      {confirmar && (
        <Ventana titulo={ajustes ? `¿Enviamos la versión ${numeroDeVersion}?` : '¿Enviamos tu entrega?'} onCerrar={() => { if (!enviando) setConfirmar(false); }}>
          <p>Tu docente verá exactamente esto:</p>
          <ul className="e-ld" style={{ margin: '0 0 18px' }}>
            {payload.text && <li className="si"><i aria-hidden="true"><Check className="i" /></i><span><b>Texto</b><small>{contar(palabras(texto), 'palabra', 'palabras')}</small></span></li>}
            {payload.link && <li className="si"><i aria-hidden="true"><Check className="i" /></i><span><b>Enlace</b><small>{dominio(payload.link)}</small></span></li>}
            {payload.fileId && <li className="si"><i aria-hidden="true"><Check className="i" /></i><span><b>Archivo</b><small>{archivo?.name || 'Archivo de la entrega'}</small></span></li>}
          </ul>
          {plazo?.tono === 'ml' && <p className="dl-e">El plazo ya venció: quedará como entrega tardía.</p>}
          <p style={{ fontSize: 15, marginTop: 0 }}>Mientras esté en revisión no podrás cambiarla.</p>
          <Boton icono={Send} onClick={enviar} disabled={enviando} aria-busy={enviando || undefined}>{enviando ? 'Enviando…' : 'Sí, enviar'}</Boton>
          <button type="button" className="dl-y" onClick={() => setConfirmar(false)} disabled={enviando}>Seguir editando</button>
        </Ventana>
      )}
    </MarcoDeEntregas>
  );
}
