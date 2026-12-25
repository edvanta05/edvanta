/**
 * Un foro del curso.
 *
 * Arriba, la pregunta central y las de profundización en la tarjeta azul
 * de la clase. Después, «Escribe tu intervención» (plegado hasta que se
 * abre) y la conversación: cada intervención con sus respuestas y su
 * botón para responder ahí mismo. Al lado, tu participación y los
 * criterios con que se valora.
 *
 * Lo que se escribe se guarda en este navegador hasta publicarlo. El
 * texto se envía como párrafos; el servidor lo limpia igual que siempre.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  Check, CheckCircle2, CornerDownRight, Download, Lock, MessageSquareQuote, MessagesSquare, Pin, Plus, Send,
} from 'lucide-react';
import { fileUrl, get, post } from '../../api';
import { useAsync } from '../../hooks';
import { FileUploader } from '../../ui/FileUploader';
import { useToast } from '../../ui/Toast';
import RecordatorioCertificado from '../../components/RecordatorioCertificado';
import { useCourseData } from './CursoParticipante';
import {
  Acciones, Aviso, Boton, Cargando, Fallo, MarcoDeEntregas, Pildora, Rubrica, Texto,
  contar, fechaCorta, fechaYHora, iniciales, nota, plazoDe, useLateral,
} from '../../entregas/piezas';

const escapar = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Texto plano a párrafos: una línea en blanco separa párrafos. */
export const aParrafos = (texto) => texto
  .trim()
  .split(/\n\s*\n/)
  .map((p) => `<p>${escapar(p.trim()).replace(/\n/g, '<br>')}</p>`)
  .join('');

/** Borrador en este navegador, para no perder lo escrito si se cierra la página. */
function useBorrador(llave) {
  const leer = () => {
    try { return JSON.parse(window.localStorage.getItem(llave) || 'null') || { titulo: '', cuerpo: '' }; } catch { return { titulo: '', cuerpo: '' }; }
  };
  const [valor, setValor] = useState(leer);
  useEffect(() => { setValor(leer()); }, [llave]); // eslint-disable-line react-hooks/exhaustive-deps
  const cambiar = (v) => {
    setValor(v);
    try {
      if (v.titulo || v.cuerpo) window.localStorage.setItem(llave, JSON.stringify(v));
      else window.localStorage.removeItem(llave);
    } catch { /* sin almacenamiento */ }
  };
  return [valor, cambiar];
}

function Autor({ nombre, fecha, mio }) {
  return (
    <>
      <span className="e-ini" aria-hidden="true">{iniciales(nombre)}</span>
      <span>
        <b>{mio ? `${nombre} (tú)` : nombre}</b>
        <small>{fechaYHora(fecha)}</small>
      </span>
    </>
  );
}

function Adjunto({ fileId }) {
  if (!fileId) return null;
  return <a className="e-lk" href={fileUrl(fileId, { download: true })}><Download className="i" aria-hidden="true" />Descargar el adjunto</a>;
}

function Responder({ forum, enviando, onPublicar, onCancelar, autor }) {
  const [cuerpo, setCuerpo] = useState('');
  const [archivo, setArchivo] = useState(null);
  const campo = useRef(null);
  useEffect(() => { campo.current?.focus(); }, []);
  return (
    <form className="e-rd" onSubmit={(e) => { e.preventDefault(); if (cuerpo.trim()) onPublicar(cuerpo, archivo); }}>
      <div className="e-cp">
        <label htmlFor={`resp-${autor.id}`}>Tu respuesta a {autor.nombre}</label>
        <textarea id={`resp-${autor.id}`} ref={campo} value={cuerpo} onChange={(e) => setCuerpo(e.target.value)} rows={4} maxLength={20000} placeholder="Compara, pregunta o aporta una evidencia." />
      </div>
      {forum.allowAttachments && <div className="e-fo-up"><FileUploader purpose="foro" context={{ forumId: forum.id }} value={archivo} onChange={setArchivo} label="Adjunto (opcional)" /></div>}
      <Acciones>
        <Boton type="submit" icono={Send} disabled={!cuerpo.trim() || enviando}>{enviando ? 'Publicando…' : 'Publicar respuesta'}</Boton>
        <button type="button" className="e-lk" onClick={onCancelar}>Cancelar</button>
      </Acciones>
    </form>
  );
}

function Hilo({ post: p, respuestas, forum, puedePublicar, abierto, onAbrir, onCerrar, onResponder, enviando }) {
  return (
    <article className={`e-po e-ap${p.isMine ? ' mio' : ''}`} aria-labelledby={`hilo-${p.id}`}>
      <header>
        <Autor nombre={p.author} fecha={p.createdAt} mio={p.isMine} />
        <span style={{ display: 'flex', gap: 6 }}>
          {p.isPinned && <Pildora icono={Pin}>Fijada</Pildora>}
          {p.isLocked && <Pildora icono={Lock}>Cerrada</Pildora>}
        </span>
      </header>
      <h3 id={`hilo-${p.id}`}>{p.title}</h3>
      <Texto html={p.bodyHtml} />
      {p.fileId && <p style={{ marginTop: 8 }}><Adjunto fileId={p.fileId} /></p>}

      {respuestas.length > 0 && (
        <div className="e-rp" aria-label={`Respuestas a ${p.author}`}>
          {respuestas.map((r) => (
            <div key={r.id} className={r.isMine ? 'mio' : undefined}>
              <header><Autor nombre={r.author} fecha={r.createdAt} mio={r.isMine} /></header>
              <Texto html={r.bodyHtml} />
              {r.fileId && <p style={{ marginTop: 6 }}><Adjunto fileId={r.fileId} /></p>}
            </div>
          ))}
        </div>
      )}

      {abierto ? (
        <Responder forum={forum} enviando={enviando} autor={{ id: p.id, nombre: p.isMine ? 'tu intervención' : p.author }} onPublicar={onResponder} onCancelar={onCerrar} />
      ) : (
        <footer>
          <span className="e-mu">{respuestas.length ? contar(respuestas.length, 'respuesta', 'respuestas') : 'Sin respuestas todavía'}</span>
          {puedePublicar && !p.isLocked && (
            <button type="button" className="e-lk" onClick={onAbrir}><CornerDownRight className="i" aria-hidden="true" />Responder</button>
          )}
        </footer>
      )}
    </article>
  );
}

function TuParticipacion({ forum, state, mias, respuestasMias }) {
  const evaluado = forum.weight && forum.gradingMethod !== 'formativa';
  const pasos = [
    { hecho: mias > 0, texto: 'Publica tu intervención', detalle: mias ? contar(mias, 'intervención publicada', 'intervenciones publicadas') : 'Responde la pregunta central con tu postura y un argumento.' },
    { hecho: respuestasMias > 0, texto: 'Responde a tus compañeros', detalle: respuestasMias ? `Llevas ${contar(respuestasMias, 'respuesta', 'respuestas')}.` : 'Compara, pregunta o aporta una evidencia.' },
    evaluado && { hecho: state.graded, texto: 'Valoración del docente', detalle: state.graded ? `Nota ${nota(state.score)}/100` : 'Llega después de que participes.' },
  ].filter(Boolean);
  return (
    <section className="e-cd e-tu" aria-labelledby="t-tu">
      <div className="e-ca">
        <h2 id="t-tu" style={{ fontSize: 21 }}>Tu participación</h2>
        <Pildora tono={state.graded ? 'ok' : state.participated ? 'rv' : ''}>{state.graded ? 'Valorada' : state.participated ? (evaluado ? 'Por valorar' : 'Participaste') : 'Sin participar'}</Pildora>
      </div>
      <ul>
        {pasos.map((p) => (
          <li key={p.texto} className={p.hecho ? 'ok' : undefined}>
            <i aria-hidden="true"><Check className="i" /></i>
            <span>{p.texto}<small>{p.detalle}</small>{p.hecho && <span className="e-sr"> (hecho)</span>}</span>
          </li>
        ))}
      </ul>
      {state.feedback && (
        <Aviso tono="ok" icono={MessageSquareQuote} titulo="Lo que dice tu docente"><p style={{ whiteSpace: 'pre-wrap' }}>{state.feedback}</p></Aviso>
      )}
    </section>
  );
}

export default function ForoCurso() {
  const { forumId } = useParams();
  const { data, courseId, rutas, reload } = useCourseData();
  const toast = useToast();
  const detail = useAsync(({ signal }) => get(`/me/courses/${courseId}/forums/${forumId}`, { signal }), [courseId, forumId]);
  const [borrador, setBorrador] = useBorrador(`edvanta-foro-${courseId}-${forumId}`);
  const [archivo, setArchivo] = useState(null);
  const [escribiendo, setEscribiendo] = useState(false);
  const [respondiendoA, setRespondiendoA] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(null);
  const titulo = useRef(null);

  const forum = detail.data?.forum;
  const lateral = useLateral(Boolean(forum));
  const state = detail.data?.state;
  const posts = useMemo(() => detail.data?.posts || [], [detail.data]);
  const raices = useMemo(() => posts.filter((p) => !p.threadId), [posts]);
  const respuestasDe = (id) => posts.filter((p) => p.threadId === id);
  const mias = raices.filter((p) => p.isMine).length;
  const respuestasMias = posts.filter((p) => p.threadId && p.isMine).length;
  const puedePublicar = Boolean(detail.data?.canPost);
  const unidad = useMemo(() => {
    const i = (data.snapshot?.modules || []).findIndex((m) => (m.resources || []).some((r) => r.type === 'forum' && String(r.id) === String(forumId)));
    return i >= 0 ? i + 1 : null;
  }, [data.snapshot, forumId]);

  // Si había algo escrito, el redactor se abre con eso.
  useEffect(() => { if (borrador.titulo || borrador.cuerpo) setEscribiendo(true); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (escribiendo) titulo.current?.focus({ preventScroll: true }); }, [escribiendo]);

  const publicar = async (e) => {
    e.preventDefault();
    if (!borrador.titulo.trim() || !borrador.cuerpo.trim()) return;
    setEnviando(true);
    setError(null);
    try {
      await post(`/me/courses/${courseId}/forums/${forumId}/posts`, {
        title: borrador.titulo.trim(), bodyHtml: aParrafos(borrador.cuerpo), fileId: archivo?.id || null,
      });
      setBorrador({ titulo: '', cuerpo: '' });
      setArchivo(null);
      setEscribiendo(false);
      await detail.reload();
      reload();
      toast.success('Tu intervención quedó publicada.');
    } catch (err) {
      setError(err);
    } finally {
      setEnviando(false);
    }
  };

  const responder = async (cuerpo, adjunto) => {
    if (!respondiendoA) return;
    setEnviando(true);
    setError(null);
    try {
      await post(`/me/courses/${courseId}/forums/${forumId}/posts/${respondiendoA}/replies`, {
        bodyHtml: aParrafos(cuerpo), fileId: adjunto?.id || null,
      });
      setRespondiendoA(null);
      await detail.reload();
      reload();
      toast.success('Tu respuesta quedó publicada.');
    } catch (err) {
      setError(err);
    } finally {
      setEnviando(false);
    }
  };

  const cierre = forum ? plazoDe(forum.isOpen ? forum.closesAt : null) : null;
  const evaluado = forum && forum.weight && forum.gradingMethod !== 'formativa';

  return (
    <MarcoDeEntregas
      data={data}
      rutas={rutas}
      courseId={courseId}
      volver={{ to: rutas.evaluacion, label: 'Tus entregas' }}
      sobre={`Foro${unidad ? `, unidad ${unidad}` : ''}`}
      iconoSobre={MessagesSquare}
      titulo={forum?.title || 'Foro'}
      ayuda={{ titulo: '¿No sabes cómo empezar tu mensaje?', texto: 'Escríbeme y te oriento para participar.' }}
      bajada={forum?.purpose || null}
      datos={forum ? [
        evaluado ? `${nota(forum.weight)} % de la nota` : 'Formativo',
        contar(posts.length, 'mensaje', 'mensajes'),
        forum.isOpen ? (cierre ? `Cierra: ${cierre.corto.replace(/^Vence /, '')}` : 'Abierto') : 'Cerrado a respuestas',
      ] : []}
      lado={state && <Pildora tono={state.graded || state.participated ? 'ok' : 'bl'} icono={state.graded || state.participated ? CheckCircle2 : undefined}>{state.graded ? `Valorado, ${nota(state.score)}/100` : state.participated ? 'Ya participaste' : 'Sin participar'}</Pildora>}
    >
      {detail.loading && !detail.data && <Cargando texto="Cargando el foro…" />}
      {detail.error && !detail.data && <Fallo error={detail.error} onReintentar={detail.reload} />}

      {forum && state && (
        <div className="e-g2">
          <div className="e-st">
            {(forum.centralQuestion || forum.guidingQuestions?.length > 0) && (
              <section className="e-pc" aria-label="Preguntas del foro">
                {forum.centralQuestion && <><small>La pregunta central</small><p>{forum.centralQuestion}</p></>}
                {forum.guidingQuestions?.length > 0 && (
                  <>
                    {forum.centralQuestion && <small style={{ display: 'block', marginTop: 22 }}>Para profundizar</small>}
                    <ul>{forum.guidingQuestions.map((q, i) => <li key={i}><b aria-hidden="true">{i + 1}</b><span>{q}</span></li>)}</ul>
                  </>
                )}
              </section>
            )}

            {(forum.description || forum.participationHtml || forum.rulesHtml) && (
              <section className="e-cd" aria-labelledby="t-sobre">
                <h2 id="t-sobre">Sobre este foro</h2>
                <Texto html={forum.description} className="e-mt" />
                {(forum.participationHtml || forum.rulesHtml) && (
                  <details style={{ marginTop: 16 }}>
                    <summary className="e-lk" style={{ cursor: 'pointer' }}>Cómo participar y normas</summary>
                    <Texto html={forum.participationHtml} className="e-mt" />
                    <Texto html={forum.rulesHtml} className="e-mt" />
                  </details>
                )}
              </section>
            )}

            {forum.noParticipantsAlternative && raices.filter((p) => !p.isMine).length === 0 && (
              <Aviso titulo="Si todavía no hay compañeros"><p>{forum.noParticipantsAlternative}</p></Aviso>
            )}

            {error && (error.code === 'curso_de_pago'
              ? <RecordatorioCertificado fijo courseId={courseId} titulo="Participar en este foro es parte del curso completo" />
              : <Aviso tono="ml" titulo="No se pudo publicar" rol="alert"><p>{error.message}</p></Aviso>)}

            {puedePublicar ? (
              <section className={`e-cm${escribiendo ? ' ab' : ''}`} aria-labelledby="t-escribe">
                {!escribiendo ? (
                  <button type="button" className="e-ab" onClick={() => setEscribiendo(true)} aria-expanded="false">
                    <i aria-hidden="true"><Plus className="i" /></i>
                    <span>
                      <b id="t-escribe">{mias ? 'Escribe otra intervención' : 'Escribe tu intervención'}</b>
                      <small>Tu postura, un argumento y cómo se aplica al caso.</small>
                    </span>
                  </button>
                ) : (
                  <form onSubmit={publicar}>
                    <h2 id="t-escribe" style={{ fontSize: 21, marginBottom: 16 }}>Tu intervención</h2>
                    <div className="e-cp">
                      <label htmlFor="foro-titulo">Título</label>
                      <input id="foro-titulo" ref={titulo} type="text" value={borrador.titulo} onChange={(e) => setBorrador({ ...borrador, titulo: e.target.value })} maxLength={200} required placeholder="Una frase con tu idea principal" />
                    </div>
                    <div className="e-cp">
                      <label htmlFor="foro-cuerpo">Lo que quieres decir</label>
                      <textarea id="foro-cuerpo" value={borrador.cuerpo} onChange={(e) => setBorrador({ ...borrador, cuerpo: e.target.value })} rows={8} maxLength={20000} required placeholder="Da tu postura, sostenla con un argumento o una evidencia y llévala al caso. Deja una línea en blanco entre párrafos." />
                      <div className="e-cn2"><span>Se guarda en este navegador mientras escribes.</span><span>{borrador.cuerpo.trim() ? contar(borrador.cuerpo.trim().split(/\s+/).length, 'palabra', 'palabras') : ''}</span></div>
                    </div>
                    {forum.allowAttachments && <div className="e-fo-up"><FileUploader purpose="foro" context={{ forumId: forum.id }} value={archivo} onChange={setArchivo} label="Adjunto (opcional)" /></div>}
                    <Acciones className="e-fo-up">
                      <Boton type="submit" icono={Send} disabled={!borrador.titulo.trim() || !borrador.cuerpo.trim() || enviando}>{enviando && !respondiendoA ? 'Publicando…' : 'Publicar'}</Boton>
                      <button type="button" className="e-lk" onClick={() => setEscribiendo(false)}>Dejarlo para después</button>
                    </Acciones>
                  </form>
                )}
              </section>
            ) : (
              <Aviso icono={Lock} titulo="No puedes publicar ahora">
                <p>{detail.data.isMuted ? 'Un administrador limitó tu participación en este foro.' : forum.closedMessage || 'Este foro está cerrado. Puedes leer la conversación.'}</p>
              </Aviso>
            )}

            <section aria-labelledby="t-conversacion">
              <h2 id="t-conversacion" style={{ fontSize: 23, marginBottom: 14 }}>
                La conversación <span className="e-mu" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500, letterSpacing: 0 }}>{contar(raices.length, 'intervención', 'intervenciones')}</span>
              </h2>
              {raices.length === 0 ? (
                <div className="e-vc">
                  <b>Todavía no hay intervenciones</b>
                  <p>{puedePublicar ? 'Abre la conversación: tu intervención será la primera.' : 'Cuando alguien participe, aparece aquí.'}</p>
                </div>
              ) : (
                <div className="e-hl">
                  {raices.map((p) => (
                    <Hilo
                      key={p.id}
                      post={p}
                      respuestas={respuestasDe(p.id)}
                      forum={forum}
                      puedePublicar={puedePublicar}
                      abierto={respondiendoA === p.id}
                      onAbrir={() => setRespondiendoA(p.id)}
                      onCerrar={() => setRespondiendoA(null)}
                      onResponder={responder}
                      enviando={enviando}
                    />
                  ))}
                </div>
              )}
            </section>
          </div>

          <div className="e-lt" ref={lateral}>
            <div className="e-st">
              <TuParticipacion forum={forum} state={state} mias={mias} respuestasMias={respuestasMias} />
              {forum.rubric?.criteria?.length > 0 && (
                <section className="e-cd" aria-labelledby="t-criterios">
                  <h2 id="t-criterios" style={{ fontSize: 21 }}>Cómo se valora</h2>
                  <p>Tu docente valora tu participación con estos criterios.</p>
                  <Rubrica rubrica={forum.rubric} />
                </section>
              )}
              {forum.opensAt && (
                <p className="e-mu" style={{ fontSize: 14 }}>Abrió el {fechaCorta(forum.opensAt)}.{forum.closesAt ? ` Cierra el ${fechaYHora(forum.closesAt)}` : ''}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </MarcoDeEntregas>
  );
}
