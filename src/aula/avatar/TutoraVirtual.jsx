/**
 * La tutora virtual del curso: su cara siempre a mano y una conversación
 * sobre las clases. Quién es, cómo habla y qué sabe lo decide la API
 * (api/routes/aula/avatar.js, docs/aula/AVATARES.md).
 *
 * - Se presenta siempre como tutora virtual.
 * - No aparece dentro de un quiz: ahí la persona responde sola.
 * - La conversación vive en esta pantalla; al recargar, empieza de nuevo.
 */
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp, Mic, Square, Volume2, X } from 'lucide-react';
import { get, post } from '../api';
import { Link } from '../navegacion';
import { buscarClase } from '../rutas';
import { trackEvent } from '../../utils/analytics';
import { usePractica } from './practica';
import PracticaConMegan from './PracticaConMegan';
import { useDictado, useVoz } from './voz';
import './tutora-virtual.css';

const EN_QUIZ = /\/evaluacion\/quiz\//;
/** «Practiquemos esta conversación», como lo invita la clase. */
const PIDE_PRACTICAR = /^\W*(?:quiero |podemos |vamos a )?practi(?:quemos|car|ca)\b.*\bconversaci/i;
const YA_SALUDO = 'edvanta:tutora-saludo';

/** El texto de una respuesta: párrafos y listas con guion. */
function Texto({ texto }) {
  const partes = [];
  for (const l of texto.split('\n').map((x) => x.trim()).filter(Boolean)) {
    const punto = /^(?:[-•]|\d+[.)])\s+/.test(l);
    if (punto && partes.at(-1)?.lista) partes.at(-1).lista.push(l);
    else partes.push(punto ? { lista: [l] } : { p: l });
  }
  return partes.map((x, i) => (x.lista
    ? <ul key={i}>{x.lista.map((l, j) => <li key={j}>{l.replace(/^[-•]\s+/, '')}</li>)}</ul>
    : <p key={i}>{x.p}</p>));
}

function Cara({ avatar, tam, hablando }) {
  return (
    <span className={`tv-cara${hablando ? ' habla' : ''}`} style={{ '--tam': `${tam}px` }}>
      <img src={avatar.foto} width={tam} height={tam} alt="" />
    </span>
  );
}

function Conversacion({ avatar, info, courseId, clase, rutas, turnos, setTurnos, alCerrar, alPracticar }) {
  const titulo = useId();
  const [borrador, setBorrador] = useState('');
  const [pensando, setPensando] = useState(false);
  const caja = useRef(null);
  const fondo = useRef(null);
  const ultima = useRef(null);
  const viva = useRef(true);
  const { hayVoz, hablando, decir, callar } = useVoz(avatar.voz, { ingles: info.deIngles });
  const dictado = useDictado((t) => { setBorrador((b) => `${b} ${t}`.trim()); caja.current?.focus(); });

  useEffect(() => { viva.current = true; caja.current?.focus({ preventScroll: true }); return () => { viva.current = false; }; }, []);
  // Una respuesta larga se lee desde su comienzo, no desde el final.
  useEffect(() => {
    const respondio = !pensando && turnos.at(-1)?.de === 'tutora';
    (respondio ? ultima.current : fondo.current)?.scrollIntoView?.({ block: respondio ? 'start' : 'end' });
  }, [turnos, pensando]);

  const preguntar = async (texto) => {
    const pregunta = texto.trim();
    if (pregunta.length < 2 || pensando) return;
    callar();
    if (alPracticar && PIDE_PRACTICAR.test(pregunta)) { alPracticar(); return; }
    const historial = turnos.filter((t) => !t.falla).map((t) => ({ de: t.de, texto: [t.texto, ...(t.puntos || [])].join('\n') })).slice(-8);
    setTurnos((ts) => [...ts, { de: 'persona', texto: pregunta }]);
    setBorrador('');
    setPensando(true);
    trackEvent('tutora_pregunta', { avatar: avatar.id });
    try {
      const r = await post(`/avatar/${courseId}/preguntar`, { pregunta, claseId: clase?.id || null, historial });
      setTurnos((ts) => [...ts, { de: 'tutora', ...r }]);
    } catch (e) {
      setTurnos((ts) => [...ts, { de: 'tutora', falla: true, texto: e.status === 429 ? e.message : 'No pude responder en este momento. Intenta de nuevo en unos segundos.' }]);
    } finally {
      if (viva.current) { setPensando(false); caja.current?.focus({ preventScroll: true }); }
    }
  };

  const alTeclear = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); preguntar(borrador); }
  };

  return (
    <section className="tv-panel" role="dialog" aria-labelledby={titulo} style={{ '--tv': avatar.color }}
      onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); alCerrar(); } }}>
      <header>
        <Cara avatar={avatar} tam={64} hablando={hablando !== null || pensando} />
        <div><h2 id={titulo}>{avatar.nombre}</h2><p>{avatar.rol}{clase ? ` · ${clase.title}` : ''}</p></div>
        <button type="button" className="tv-x" onClick={alCerrar} aria-label="Cerrar la conversación"><X size={22} /></button>
      </header>

      <div className="tv-hilo" role="log" aria-live="polite">
        <div className="tv-ella"><p>{avatar.saludo}</p></div>
        {turnos.map((t, i) => (t.de === 'persona'
          ? <div className="tv-yo" key={i}><p>{t.texto}</p></div>
          : (
            <div className="tv-ella" key={i} ref={i === turnos.length - 1 ? ultima : undefined}>
              <Texto texto={t.texto} />
              {t.puntos?.length > 0 && <ul>{t.puntos.map((p, j) => <li key={j}>{p}</li>)}</ul>}
              {t.clases?.length > 0 && (
                <div className="tv-clases"><span>Está en</span>{t.clases.map((c) => <Link key={c.id} to={rutas.clase(c.id)}>{c.titulo}</Link>)}</div>
              )}
              {hayVoz && !t.falla && (
                <button type="button" className="tv-oir" onClick={() => (hablando === i ? callar() : decir(i, [t.texto, ...(t.puntos || [])].join('\n')))}>
                  {hablando === i ? <Square size={16} /> : <Volume2 size={18} />}{hablando === i ? 'Detener' : 'Escuchar'}
                </button>
              )}
            </div>
          )))}
        {pensando && <div className="tv-ella tv-espera"><p>{info.modo === 'ia' ? 'Pensando' : 'Buscando en las clases'}<i /><i /><i /></p></div>}
        {alPracticar && !turnos.length && <button type="button" className="tv-practicar" onClick={alPracticar}>Practicar la conversación en inglés</button>}
        {!turnos.length && info.sugerencias.length > 0 && (
          <div className="tv-ideas">{info.sugerencias.map((s) => <button type="button" key={s} onClick={() => preguntar(s)}>{s}</button>)}</div>
        )}
        <div ref={fondo} />
      </div>

      <form onSubmit={(e) => { e.preventDefault(); preguntar(borrador); }}>
        <textarea ref={caja} rows={1} value={borrador} maxLength={600} onChange={(e) => setBorrador(e.target.value)} onKeyDown={alTeclear}
          aria-label={`Tu pregunta para ${avatar.nombre}`} placeholder="Escribe tu pregunta" />
        {dictado.puede && (
          <button type="button" className={`tv-mic${dictado.oyendo ? ' oye' : ''}`} onClick={dictado.alternar} aria-pressed={dictado.oyendo} aria-label={dictado.oyendo ? 'Dejar de dictar' : 'Dictar la pregunta'}><Mic size={20} /></button>
        )}
        <button type="submit" className="tv-enviar" disabled={pensando || borrador.trim().length < 2} aria-label="Enviar la pregunta"><ArrowUp size={22} /></button>
      </form>
      <p className="tv-nota">
        {avatar.nombre.split(' ')[0]} es una tutora virtual y puede equivocarse. No escribas datos personales ni de pacientes.
        {info.paraPacientes ? ' No reemplaza a tu médico.' : ''}
      </p>
    </section>
  );
}

export default function TutoraVirtual({ courseId, snapshot, rutas }) {
  const { pathname, search } = useLocation();
  const [info, setInfo] = useState(null);
  const [abierta, setAbierta] = useState(() => new URLSearchParams(search).get('tutora') === '1');
  const [turnos, setTurnos] = useState([]);
  const [saluda, setSaluda] = useState(false);
  const boton = useRef(null);

  const ref = /\/clase\/([^/]+)/.exec(pathname)?.[1];
  const clase = useMemo(() => (ref ? buscarClase((snapshot.modules || []).flatMap((m) => m.lessons || []), decodeURIComponent(ref)) : null), [ref, snapshot]);
  const claseId = clase?.id || null;
  const enQuiz = EN_QUIZ.test(pathname);
  const conversaciones = usePractica(snapshot.course?.title, clase);
  const [practica, setPractica] = useState(false);

  // Otra aula, otra tutora: la conversación no se mezcla entre cursos.
  useEffect(() => { setTurnos([]); setInfo(null); }, [courseId]);
  useEffect(() => {
    if (enQuiz) return undefined;
    let sigue = true;
    // Si no responde, el aula queda como siempre: la tutora solo no aparece.
    get(`/avatar/${courseId}${claseId ? `?clase=${claseId}` : ''}`).then((r) => { if (sigue && r?.avatar) setInfo(r); }, () => {});
    return () => { sigue = false; };
  }, [courseId, claseId, enQuiz]);

  // La presentación sale una vez por curso y se quita sola.
  const clave = `${YA_SALUDO}:${courseId}`;
  const lista = Boolean(info);
  useEffect(() => {
    if (!lista) return undefined;
    try { if (localStorage.getItem(clave)) return undefined; localStorage.setItem(clave, '1'); } catch { return undefined; }
    setSaluda(true);
    const t = setTimeout(() => setSaluda(false), 9000);
    return () => clearTimeout(t);
  }, [lista, clave]);

  const cerrar = useCallback(() => { setAbierta(false); setTimeout(() => boton.current?.focus(), 0); }, []);

  if (!info || enQuiz) return null;
  const { avatar } = info;
  if (practica && conversaciones) {
    return <PracticaConMegan key={claseId} {...{ conversaciones, courseId, claseId }} alCerrar={() => { setPractica(false); cerrar(); }} />;
  }
  if (abierta) {
    return (
      <Conversacion {...{ avatar, info, courseId, clase, rutas, turnos, setTurnos }} alCerrar={cerrar}
        alPracticar={conversaciones ? () => { setPractica(true); trackEvent('practica_ingles_abrir', { desde: 'tutora' }); } : null} />
    );
  }
  return (
    <button ref={boton} type="button" className={`tv-boton${saluda ? ' saluda' : ''}`} style={{ '--tv': avatar.color }}
      aria-label={`Preguntarle a ${avatar.nombre}, tutora virtual del curso`}
      onClick={() => { setSaluda(false); setAbierta(true); trackEvent('tutora_abrir', { avatar: avatar.id }); }}>
      <span className="tv-letrero"><b>{avatar.nombre}</b>{avatar.rol}. Pregúntame.</span>
      <Cara avatar={avatar} tam={60} />
    </button>
  );
}
