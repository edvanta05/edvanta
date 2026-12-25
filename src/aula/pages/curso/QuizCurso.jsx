/**
 * Un quiz del curso.
 *
 * Portada: qué es, cuántos intentos quedan, la nota para aprobar y los
 * intentos anteriores. Al empezar, una pregunta a la vez con el número de
 * cada una arriba para saltar entre ellas; cada respuesta se guarda sola.
 * Antes de enviar, un repaso de lo respondido. Al final, la nota y, si el
 * quiz lo permite, la explicación de cada pregunta.
 *
 * Las reglas son las del servidor: el intento, las preguntas servidas, la
 * calificación y si se muestran las respuestas correctas.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, Check, CheckCircle2, ClipboardCheck, Clock3, Eye, ListChecks, Loader2, Play, RotateCcw, Send, XCircle,
} from 'lucide-react';
import { get, post, put } from '../../api';
import { useAsync } from '../../hooks';
import { Ventana } from '../../../components/clase/piezas';
import RecordatorioCertificado from '../../components/RecordatorioCertificado';
import { useCourseData } from './CursoParticipante';
import {
  Acciones, Anillo, Aviso, Barra, Boton, Cargando, Fallo, MarcoDeEntregas, Pildora, Texto,
  conPunto, contar, fechaYHora, hora, nota,
} from '../../entregas/piezas';

const LETRAS = 'ABCDEFGHIJ';
const GUARDAR_MS = 700;
const ESTADO = { en_curso: 'En curso', calificado: 'Calificado', pendiente: 'Pendiente', aprobado: 'Aprobado', finalizado: 'Finalizado' };

// ── Portada ──────────────────────────────────────────────────

function Portada({ assessment, onEmpezar, onVer, ocupado }) {
  const quedan = Math.max(0, assessment.maxAttempts - assessment.used);
  const accion = assessment.used ? 'Intentar de nuevo' : 'Empezar el quiz';
  return (
    <div className="e-st">
      <section className="e-dq" aria-label="Datos del quiz">
        <div><small>Intentos</small><b>{assessment.used}<span> de {assessment.maxAttempts}</span></b></div>
        <div><small>Mejor nota</small><b>{assessment.bestScore === null ? '—' : nota(assessment.bestScore)}<span>{assessment.bestScore === null ? '' : ' /100'}</span></b></div>
        <div><small>Para aprobar</small><b>{assessment.passingScore}<span> /100</span></b></div>
        <div><small>Peso en la nota</small><b>{assessment.weight ? nota(assessment.weight) : '—'}<span>{assessment.weight ? ' %' : ' formativo'}</span></b></div>
      </section>

      {assessment.instructionsHtml && (
        <section className="e-cd" aria-labelledby="t-instrucciones">
          <h2 id="t-instrucciones">Antes de empezar</h2>
          <Texto html={assessment.instructionsHtml} className="e-mt" />
        </section>
      )}

      <section className="e-cd lv" aria-labelledby="t-como">
        <h2 id="t-como" style={{ fontSize: 21 }}>Cómo funciona</h2>
        <ul className="e-tu" style={{ marginTop: 14 }}>
          <li className="ok"><i aria-hidden="true"><Check className="i" /></i><span>Una pregunta a la vez<small>Puedes ir y volver entre preguntas con sus números.</small></span></li>
          <li className="ok"><i aria-hidden="true"><Check className="i" /></i><span>Tus respuestas se guardan solas<small>Si sales, retomas el intento donde lo dejaste.</small></span></li>
          <li className="ok"><i aria-hidden="true"><Check className="i" /></i><span>Cuenta tu mejor nota<small>{assessment.maxAttempts > 1 ? `Tienes ${contar(assessment.maxAttempts, 'intento', 'intentos')} en total.` : 'Tienes un solo intento.'}{assessment.showAnswersAfterSubmit ? ' Al enviar ves la explicación de cada pregunta.' : ''}</small></span></li>
        </ul>
        <Acciones className="e-fo-up">
          {assessment.canStart ? (
            <Boton icono={assessment.used ? RotateCcw : Play} onClick={onEmpezar} disabled={ocupado}>{ocupado ? 'Preparando…' : accion}</Boton>
          ) : (
            <span className="e-mu">{assessment.passed ? 'Ya aprobaste este quiz.' : 'Ya usaste los intentos disponibles. Si necesitas otro, escríbele a tu docente.'}</span>
          )}
          {assessment.canStart && assessment.used > 0 && <span className="e-mu">Te {quedan === 1 ? 'queda 1 intento' : `quedan ${quedan} intentos`}.</span>}
        </Acciones>
      </section>

      {assessment.attempts?.filter((a) => a.status !== 'en_curso').length > 0 && (
        <section className="e-cd" aria-labelledby="t-intentos">
          <h2 id="t-intentos" style={{ fontSize: 21 }}>Tus intentos</h2>
          <ul className="e-hi">
            {assessment.attempts.filter((a) => a.status !== 'en_curso').map((a) => (
              <li key={a.id}>
                <b>Intento {a.number}</b>
                <small className="e-mu">{a.submittedAt ? fechaYHora(a.submittedAt) : ''}</small>
                <span>{a.scorePct === null ? 'Pendiente' : `${nota(a.scorePct)}/100`}</span>
                <Acciones>
                  <Pildora tono={a.passed ? 'ok' : a.passed === false ? 'rv' : ''}>{a.passed ? 'Aprobado' : a.passed === false ? 'No aprobado' : ESTADO[a.status] || a.status}</Pildora>
                  <button type="button" className="e-lk" onClick={() => onVer(a.id)}><Eye className="i" aria-hidden="true" />Ver</button>
                </Acciones>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

// ── Intento en curso ─────────────────────────────────────────

function EstadoDeGuardado({ guardado }) {
  if (guardado.estado === 'guardando') return <span className="e-sv" role="status"><Loader2 className="i animate-spin" aria-hidden="true" />Guardando…</span>;
  if (guardado.estado === 'mal') return <span className="e-sv ml" role="alert">No se guardó: {guardado.error}</span>;
  if (guardado.estado === 'ok') return <span className="e-sv ok" role="status"><Check className="i" aria-hidden="true" />Guardado a las {hora(guardado.cuando)}</span>;
  return <span className="e-sv"><Clock3 className="i" aria-hidden="true" />Tus respuestas se guardan solas</span>;
}

function Pregunta({ q, indice, total, elegida, onElegir, enfocar }) {
  const titulo = useRef(null);
  // Al cambiar de pregunta el foco va a su enunciado; al abrir el quiz, no.
  useEffect(() => { if (enfocar) titulo.current?.focus({ preventScroll: true }); }, [q.id, enfocar]);
  return (
    <section className="e-pq e-ap" key={q.id} aria-labelledby={`q-${q.id}`}>
      <small id={`q-${q.id}`} ref={titulo} tabIndex={-1}>Pregunta {indice + 1} de {total}, {contar(q.points, 'punto', 'puntos')}</small>
      <Texto html={q.promptHtml} />
      <fieldset className="e-ops">
        <legend className="e-sr">Elige una respuesta</legend>
        {q.options.map((o, i) => (
          <label key={o.id} className="e-op">
            <input type="radio" name={`quiz-${q.id}`} value={o.id} checked={Number(elegida) === Number(o.id)} onChange={() => onElegir(q.id, o.id)} />
            <b aria-hidden="true">{LETRAS[i] || i + 1}</b>
            <span>{o.text}</span>
          </label>
        ))}
      </fieldset>
    </section>
  );
}

function Repaso({ preguntas, respuestas, onIr, enfocar }) {
  const faltan = preguntas.filter((q) => !respuestas[q.id]).length;
  const titulo = useRef(null);
  useEffect(() => { if (enfocar) titulo.current?.focus({ preventScroll: true }); }, [enfocar]);
  return (
    <section className="e-pq e-ap" aria-labelledby="t-repaso">
      <small>Antes de enviar</small>
      <h2 id="t-repaso" ref={titulo} tabIndex={-1} style={{ fontSize: 'clamp(24px,2.4vw,31px)', marginTop: 8 }}>Repasa tus respuestas</h2>
      <p className="e-mu" style={{ marginTop: 8, fontSize: 16 }}>
        {faltan ? `Te ${faltan === 1 ? 'falta 1 pregunta' : `faltan ${faltan} preguntas`}. Tócala para responderla.` : 'Respondiste todas. Toca una pregunta si quieres cambiar algo.'}
      </p>
      <div className="e-rv2">
        {preguntas.map((q, i) => (
          <button key={q.id} type="button" className={respuestas[q.id] ? 'si' : 'no'} onClick={() => onIr(i)}>
            <b aria-hidden="true">{respuestas[q.id] ? <Check className="i" style={{ width: 16, height: 16 }} /> : i + 1}</b>
            <span>Pregunta {i + 1}<span className="e-sr">{respuestas[q.id] ? ', respondida' : ', sin responder'}</span></span>
          </button>
        ))}
      </div>
    </section>
  );
}

function Intento({ attempt, respuestas, onElegir, guardado, onEnviar }) {
  const preguntas = attempt.questions;
  const total = preguntas.length;
  const [indice, setIndice] = useState(() => {
    const i = preguntas.findIndex((q) => !respuestas[q.id]);
    return i < 0 ? total : i;
  });
  const enRepaso = indice >= total;
  const respondidas = preguntas.filter((q) => respuestas[q.id]).length;
  const todas = respondidas === total;
  const arriba = useRef(null);
  const movido = useRef(false);

  const ir = (i) => {
    movido.current = true;
    setIndice(i);
    arriba.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };

  return (
    <div>
      <div className="e-qb" ref={arriba}>
        <div className="e-qb-t">
          <b>{enRepaso ? 'Repaso' : `Pregunta ${indice + 1} de ${total}`}</b>
          <span className="e-mu">{respondidas} de {total} respondidas</span>
          <EstadoDeGuardado guardado={guardado} />
        </div>
        <Barra valor={(respondidas / Math.max(1, total)) * 100} etiqueta={`${respondidas} de ${total} respondidas`} />
        <nav className="e-nv" aria-label="Preguntas del quiz">
          {preguntas.map((q, i) => (
            <button
              key={q.id}
              type="button"
              className={respuestas[q.id] ? 'si' : undefined}
              aria-current={i === indice ? 'step' : undefined}
              aria-label={`Pregunta ${i + 1}${respuestas[q.id] ? ', respondida' : ''}`}
              onClick={() => ir(i)}
            >{i + 1}</button>
          ))}
          <button type="button" aria-current={enRepaso ? 'step' : undefined} aria-label="Repasar y enviar" onClick={() => ir(total)} style={{ width: 'auto', padding: '0 14px' }}>
            <ListChecks className="i" style={{ width: 17, height: 17 }} aria-hidden="true" />
          </button>
        </nav>
      </div>

      {enRepaso
        ? <Repaso preguntas={preguntas} respuestas={respuestas} onIr={ir} enfocar={movido.current} />
        : <Pregunta q={preguntas[indice]} indice={indice} total={total} elegida={respuestas[preguntas[indice].id]} onElegir={onElegir} enfocar={movido.current} />}

      <div className="e-qn">
        <Acciones>
          {indice > 0 && <Boton tipo="s" icono={ArrowLeft} onClick={() => ir(indice - 1)}>Anterior</Boton>}
        </Acciones>
        <Acciones>
          {enRepaso ? (
            <Boton icono={Send} onClick={onEnviar} disabled={!todas}>{todas ? 'Enviar mis respuestas' : `Faltan ${total - respondidas}`}</Boton>
          ) : indice === total - 1 ? (
            <Boton icono={ListChecks} onClick={() => ir(total)}>Repasar y enviar</Boton>
          ) : (
            <Boton icono={ArrowRight} onClick={() => ir(indice + 1)}>Siguiente</Boton>
          )}
        </Acciones>
      </div>
    </div>
  );
}

// ── Resultado ────────────────────────────────────────────────

function Resultado({ result, puedeOtro, onOtro, onVolver, rutas, ocupado }) {
  const a = result.attempt;
  const titulo = useRef(null);
  useEffect(() => { titulo.current?.focus(); }, [a.id]);
  const feedback = result.feedback || [];
  const conOpciones = feedback.some((f) => f.options?.length);
  const buenas = feedback.filter((f) => f.isCorrect).length;
  return (
    <div className="e-st">
      <section className={`e-cd ${a.passed ? 'aq' : 'lv'} e-ap`} aria-labelledby="t-resultado">
        <div className="e-re">
          <Anillo valor={a.scorePct} tono={a.passed ? '' : 'rv'} tamano={150} etiqueta={`Nota ${nota(a.scorePct)} de 100`}>
            <b>{nota(a.scorePct)}</b><small>de 100</small>
          </Anillo>
          <div>
            <Pildora tono={a.passed ? 'ok' : 'rv'} icono={a.passed ? CheckCircle2 : RotateCcw}>{a.passed ? 'Aprobado' : `Apruebas con ${a.passingScore}`}</Pildora>
            <h2 id="t-resultado" ref={titulo} tabIndex={-1} style={{ marginTop: 12 }}>{a.passed ? '¡Aprobaste este intento!' : 'Esta vez no alcanzaste la nota'}</h2>
            <p>
              {conPunto(`Intento ${a.number}${a.submittedAt ? `, ${fechaYHora(a.submittedAt)}` : ''}`)}
              {feedback.length > 0 && ` Acertaste ${buenas} de ${feedback.length}.`}
              {' '}Cuenta la mejor nota de tus intentos{result.bestScore !== undefined && result.bestScore !== null ? `; por ahora, ${nota(result.bestScore)}/100` : ''}.
            </p>
            {result.alreadySubmitted && <p className="e-mu">Este envío ya estaba registrado: no se creó otro intento.</p>}
            <Acciones>
              {puedeOtro && <Boton icono={RotateCcw} onClick={onOtro} disabled={ocupado}>{ocupado ? 'Preparando…' : 'Intentar de nuevo'}</Boton>}
              <Boton tipo={puedeOtro ? 's' : 'p'} to={rutas.evaluacion}>Volver a tus entregas</Boton>
              <button type="button" className="e-lk" onClick={onVolver}>Ver el quiz</button>
            </Acciones>
          </div>
        </div>
      </section>

      {feedback.length > 0 && (
        <section aria-labelledby="t-fb">
          <h2 id="t-fb" style={{ fontSize: 23, marginBottom: 14 }}>Pregunta por pregunta</h2>
          {!conOpciones && <p className="e-mu" style={{ marginBottom: 14 }}>Este quiz muestra si acertaste, pero no las respuestas correctas.</p>}
          <div className="e-fb">
            {feedback.map((f, i) => {
              const q = a.questions.find((x) => x.id === f.questionId);
              const elegida = Number(a.answers?.[String(f.questionId)] ?? a.answers?.[f.questionId]);
              const Icono = f.isCorrect ? CheckCircle2 : XCircle;
              return (
                <article key={f.questionId}>
                  <header>
                    <small>Pregunta {i + 1}, {f.pointsAwarded} de {contar(f.maxPoints, 'punto', 'puntos')}</small>
                    <Pildora tono={f.isCorrect ? 'ok' : 'ml'} icono={Icono}>{f.isCorrect ? 'Correcta' : 'Incorrecta'}</Pildora>
                  </header>
                  {q && <Texto html={q.promptHtml} />}
                  {q && (
                    <div className="e-ops" role="list">
                      {q.options.map((o, j) => {
                        const info = f.options?.find((x) => Number(x.id) === Number(o.id));
                        const tuya = elegida === Number(o.id);
                        // Sin respuestas a la vista, solo se muestra la elegida, con su acierto.
                        if (!conOpciones && !tuya) return null;
                        const clase = conOpciones
                          ? (info?.isCorrect ? 'ok' : tuya ? 'no' : '')
                          : (f.isCorrect ? 'ok' : 'no');
                        return (
                          <div key={o.id} role="listitem" className={`e-op fb ${clase}`}>
                            <b aria-hidden="true">{LETRAS[j] || j + 1}</b>
                            <span>
                              {o.text}
                              {(tuya || info?.isCorrect) && <> <em>{[tuya && 'tu respuesta', info?.isCorrect && 'la correcta'].filter(Boolean).join(', ')}</em></>}
                              {info?.feedback && <small>{info.feedback}</small>}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                  {f.explanation && <p className="e-ex"><b>Por qué:</b> {f.explanation}</p>}
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

// ── Página ───────────────────────────────────────────────────

export default function QuizCurso() {
  const { quizId } = useParams();
  const { courseId, rutas, data, reload } = useCourseData();
  const detail = useAsync(({ signal }) => get(`/me/courses/${courseId}/assessments/${quizId}`, { signal }), [courseId, quizId]);
  const [respuestas, setRespuestas] = useState({});
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState(null);
  const [resultado, setResultado] = useState(null);
  const [confirmar, setConfirmar] = useState(false);
  const [guardado, setGuardado] = useState({ estado: 'listo' });
  const cargado = useRef(null);
  const porGuardar = useRef(new Map());
  const reloj = useRef(null);

  const attempt = detail.data?.openAttempt || null;
  const assessment = detail.data?.assessment;

  useEffect(() => {
    if (!attempt || cargado.current === attempt.id) return;
    cargado.current = attempt.id;
    setRespuestas(attempt.answers || {});
    setResultado(null);
    setError(null);
    setGuardado({ estado: 'listo' });
  }, [attempt]);

  const guardarAhora = useCallback(async () => {
    clearTimeout(reloj.current);
    if (!porGuardar.current.size) return;
    const lote = [...porGuardar.current].map(([questionId, optionId]) => ({ questionId, optionId }));
    porGuardar.current = new Map();
    setGuardado({ estado: 'guardando' });
    try {
      await put(`/me/courses/${courseId}/assessments/${quizId}/attempt`, { answers: lote });
      setGuardado({ estado: 'ok', cuando: new Date() });
    } catch (err) {
      lote.forEach(({ questionId, optionId }) => { if (!porGuardar.current.has(questionId)) porGuardar.current.set(questionId, optionId); });
      setGuardado({ estado: 'mal', error: err.message });
    }
  }, [courseId, quizId]);

  const elegir = (questionId, optionId) => {
    setRespuestas((r) => ({ ...r, [questionId]: optionId }));
    porGuardar.current.set(questionId, optionId);
    clearTimeout(reloj.current);
    reloj.current = setTimeout(guardarAhora, GUARDAR_MS);
  };

  useEffect(() => () => clearTimeout(reloj.current), []);

  const empezar = async () => {
    setOcupado(true);
    setError(null);
    try {
      await post(`/me/courses/${courseId}/assessments/${quizId}/attempts`, {});
      setResultado(null);
      cargado.current = null;
      await detail.reload();
    } catch (err) {
      setError(err);
    } finally {
      setOcupado(false);
    }
  };

  const enviar = async () => {
    clearTimeout(reloj.current);
    porGuardar.current = new Map();
    setOcupado(true);
    setError(null);
    try {
      const lote = (attempt?.questions || []).map((q) => ({ questionId: q.id, optionId: respuestas[q.id] }));
      const res = await post(`/me/courses/${courseId}/assessments/${quizId}/attempt/submit`, { answers: lote });
      setResultado(res);
      setConfirmar(false);
      await detail.reload();
      reload();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setConfirmar(false);
      setError(err);
    } finally {
      setOcupado(false);
    }
  };

  const ver = async (attemptId) => {
    setOcupado(true);
    setError(null);
    try {
      setResultado(await get(`/me/courses/${courseId}/assessments/${quizId}/attempts/${attemptId}`));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err);
    } finally {
      setOcupado(false);
    }
  };

  const unidad = useMemo(() => {
    const i = (data.snapshot?.modules || []).findIndex((m) => (m.resources || []).some((r) => r.type === 'quiz' && String(r.id) === String(quizId)));
    return i >= 0 ? i + 1 : null;
  }, [data.snapshot, quizId]);

  const pago = detail.error?.code === 'curso_de_pago' || error?.code === 'curso_de_pago';
  const total = attempt?.questions?.length || 0;
  const estadoTexto = !assessment ? null
    : attempt ? { tono: 'nv', texto: 'Intento en curso' }
      : assessment.passed ? { tono: 'ok', texto: `Aprobado, ${nota(assessment.bestScore)}/100` }
        : assessment.used ? { tono: assessment.canStart ? 'rv' : 'ml', texto: assessment.canStart ? `Mejor nota ${nota(assessment.bestScore)}/100` : 'No aprobado' }
          : { tono: 'bl', texto: 'Sin empezar' };

  return (
    <MarcoDeEntregas
      data={data}
      rutas={rutas}
      courseId={courseId}
      volver={{ to: rutas.evaluacion, label: 'Tus entregas' }}
      sobre={`Quiz${unidad ? `, unidad ${unidad}` : ''}`}
      iconoSobre={ClipboardCheck}
      titulo={assessment?.title || 'Quiz'}
      ayuda={!attempt && { titulo: '¿Algo del quiz no te quedó claro?', texto: 'Cuéntame qué tema o qué parte y lo repasamos.' }}
      datos={assessment ? [
        assessment.weight ? `${nota(assessment.weight)} % de la nota` : 'Formativo',
        contar(assessment.maxAttempts, 'intento', 'intentos'),
        `Apruebas con ${assessment.passingScore}/100`,
        attempt && contar(total, 'pregunta', 'preguntas'),
      ] : []}
      lado={estadoTexto && <Pildora tono={estadoTexto.tono}>{estadoTexto.texto}</Pildora>}
    >
      {detail.loading && !detail.data && <Cargando texto="Cargando el quiz…" />}
      {pago && <RecordatorioCertificado fijo courseId={courseId} curso={data?.snapshot?.course?.title || ''} titulo="Esta evaluación es parte del curso completo" />}
      {detail.error && !detail.data && !pago && <Fallo error={detail.error} onReintentar={detail.reload} />}
      {error && !pago && <div style={{ marginBottom: 18 }}><Aviso tono="ml" titulo="Algo no salió bien" rol="alert"><p>{error.message}</p></Aviso></div>}

      {assessment && (resultado && !attempt ? (
        <Resultado
          result={resultado}
          puedeOtro={Boolean(assessment.canStart)}
          onOtro={empezar}
          onVolver={() => setResultado(null)}
          rutas={rutas}
          ocupado={ocupado}
        />
      ) : attempt ? (
        <Intento
          key={attempt.id}
          attempt={attempt}
          respuestas={respuestas}
          onElegir={elegir}
          guardado={guardado}
          onEnviar={async () => { await guardarAhora(); setConfirmar(true); }}
        />
      ) : (
        <Portada assessment={assessment} onEmpezar={empezar} onVer={ver} ocupado={ocupado} />
      ))}

      {confirmar && attempt && (
        <Ventana titulo="¿Enviamos tus respuestas?" onCerrar={() => { if (!ocupado) setConfirmar(false); }}>
          <p>Respondiste las {contar(total, 'pregunta', 'preguntas')}. Al enviar se califica el intento {attempt.number} y ya no se puede cambiar.</p>
          <Boton icono={Send} onClick={enviar} disabled={ocupado} aria-busy={ocupado || undefined}>{ocupado ? 'Calificando…' : 'Sí, enviar y calificar'}</Boton>
          <button type="button" className="dl-y" onClick={() => setConfirmar(false)} disabled={ocupado}>Revisar otra vez</button>
        </Ventana>
      )}
    </MarcoDeEntregas>
  );
}
