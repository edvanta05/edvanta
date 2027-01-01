/**
 * Practicar la conversación de la clase con Megan: ella pregunta en inglés con
 * su voz, la persona responde hablando o escribiendo y sigue la conversación.
 *
 * - Funciona sin IA. Si el aula la tiene, al final Megan corrige cada respuesta.
 * - Nada se guarda ni se califica: al cerrar, se borra.
 * - Las grabaciones y los movimientos de la boca salen de scripts/practica-con-megan.mjs.
 */
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUp, Lightbulb, Mic, RotateCcw, Turtle, Volume2, X } from 'lucide-react';
import { get, post } from '../api';
import { trackEvent } from '../../utils/analytics';
import CaraViva from './CaraViva';
import { formasDe, revisar, usePractica } from './practica';
import { useDictado, useGrabacion } from './voz';
import './tutora-virtual.css';

export const MEGAN = { id: 'megan-collins', nombre: 'Megan Collins', foto: '/img/avatares/megan-collins.webp', color: '#2f63a0' };
const RESPIRO = 1100;

function Correccion({ courseId, claseId, turno, respuesta }) {
  const [estado, setEstado] = useState(null);
  const pedir = async () => {
    setEstado({ espera: true });
    try {
      const r = await post(`/avatar/${courseId}/preguntar`, {
        claseId, historial: [],
        pregunta: `Corrige mi respuesta de la práctica. Me preguntaste: «${turno.t}». Respondí: «${respuesta}». Explica en español un solo error y escribe la frase correcta. No hagas otra pregunta.`,
      });
      setEstado({ texto: r.modo === 'ia' ? r.texto : 'Ahora no puedo corregirla. Compárala con la forma de la clase.' });
    } catch (e) { setEstado({ texto: e.status === 429 ? e.message : 'No pude corregirla en este momento. Intenta de nuevo en unos segundos.' }); }
  };
  if (estado?.texto) return <p className="tp-nota" role="status">{estado.texto}</p>;
  return <button type="button" className="tv-oir" onClick={pedir} disabled={estado?.espera}>{estado?.espera ? 'Megan la está leyendo' : 'Pedirle a Megan que la corrija'}</button>;
}

export default function PracticaConMegan({ conversaciones, courseId = null, claseId = null, alCerrar }) {
  const titulo = useId();
  const [conv, setConv] = useState(conversaciones.length === 1 ? conversaciones[0] : null);
  const [respuestas, setRespuestas] = useState([]);
  const [borrador, setBorrador] = useState('');
  const [aviso, setAviso] = useState(null); // { tipo: 'forma' | 'otra' | 'libre', respuesta }
  const [pista, setPista] = useState(false);
  const [texto, setTexto] = useState(true);
  const [conIa, setConIa] = useState(false);
  const caja = useRef(null);
  const panel = useRef(null);
  const cuerpo = useRef(null);
  const reloj = useRef(0);
  const { sonando, falla, nivel, sonar, callar } = useGrabacion('/audio/ingles/megan');
  const dictado = useDictado((t) => { setBorrador(t); caja.current?.focus({ preventScroll: true }); }, 'en-US');

  const n = respuestas.length;
  const fin = Boolean(conv) && n >= conv.turnos.length;
  const turno = conv && (fin ? conv.cierre : conv.turnos[n]);
  const formas = conv && !fin ? formasDe(turno.ayuda) : [];

  useEffect(() => {
    const antes = document.activeElement;
    panel.current?.focus({ preventScroll: true });
    return () => { clearTimeout(reloj.current); antes?.focus?.({ preventScroll: true }); };
  }, []);
  useEffect(() => {
    if (!courseId) return undefined;
    let sigue = true;
    get(`/avatar/${courseId}`).then((r) => { if (sigue) setConIa(r?.modo === 'ia'); }, () => {});
    return () => { sigue = false; };
  }, [courseId]);
  // Cada turno empieza cuando Megan habla.
  useEffect(() => { if (cuerpo.current) cuerpo.current.scrollTop = 0; if (turno) sonar(turno); }, [turno, sonar]);
  useEffect(() => { if (fin) trackEvent('practica_ingles_fin', { clase: conv.llave }); }, [fin, conv]);

  const empezar = useCallback((c) => { clearTimeout(reloj.current); setRespuestas([]); setBorrador(''); setAviso(null); setPista(false); setConv(c); }, []);
  const seguir = (respuesta) => { clearTimeout(reloj.current); setRespuestas((r) => [...r, respuesta]); setBorrador(''); setAviso(null); setPista(false); };
  const responder = () => {
    const respuesta = borrador.trim();
    if (!respuesta || aviso?.tipo === 'forma' || aviso?.tipo === 'libre') return;
    callar();
    const tipo = revisar(respuesta, turno.ayuda);
    setAviso({ tipo, respuesta });
    if (tipo !== 'otra') reloj.current = setTimeout(() => seguir(respuesta), RESPIRO);
  };
  const dictar = () => { callar(); setAviso(null); dictado.alternar(); };
  const alTeclear = (e) => {
    if (e.key === 'Escape') { e.stopPropagation(); alCerrar(); }
    if (e.key !== 'Tab') return;
    const xs = [...panel.current.querySelectorAll('button:not(:disabled), input')];
    const [a, b] = [xs[0], xs.at(-1)];
    if (e.shiftKey && (document.activeElement === a || document.activeElement === panel.current)) { e.preventDefault(); b.focus(); }
    else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); }
  };

  return createPortal(
    <div className="tp-fondo" style={{ '--tv': MEGAN.color }}>
      <section ref={panel} className="tp" role="dialog" aria-modal="true" aria-labelledby={titulo} tabIndex={-1} onKeyDown={alTeclear}>
        <header>
          <div><h2 id={titulo}>Conversa con Megan</h2><p>Tutora virtual{conv ? ` · ${conv.corto}` : ''}</p></div>
          <button type="button" className="tv-x" onClick={alCerrar} aria-label="Cerrar la práctica"><X size={22} /></button>
        </header>
        <div className="tp-cuerpo" ref={cuerpo}>
          <CaraViva avatar={MEGAN} nivel={nivel} hablando={sonando} />

          {!conv && (
            <div className="tp-lista">
              <p>Elige una conversación de la unidad para repasarla.</p>
              {conversaciones.map((c) => <button type="button" key={c.llave} onClick={() => empezar(c)} lang="en">{c.corto}</button>)}
            </div>
          )}

          {conv && (
            <>
              {!fin && <p className="tp-paso">Pregunta {n + 1} de {conv.turnos.length}</p>}
              <p className={`tp-dice${texto || fin ? '' : ' oculto'}`} lang="en" aria-live="polite">{texto || fin ? turno.t : 'Escucha y responde'}</p>
              <div className="tp-oir">
                <button type="button" onClick={() => sonar(turno)}><Volume2 size={18} />Repetir</button>
                <button type="button" onClick={() => sonar(turno, true)}><Turtle size={18} />Más lento</button>
                {!fin && <button type="button" onClick={() => setTexto((v) => !v)} aria-pressed={!texto}>{texto ? 'Ocultar el texto' : 'Ver el texto'}</button>}
              </div>
              {falla && <p className="tp-nota" role="status">No pude reproducir el audio. Toca «Repetir» o lee la frase y responde.</p>}
            </>
          )}

          {conv && !fin && (
            <>
              <form onSubmit={(e) => { e.preventDefault(); responder(); }}>
                {dictado.puede && (
                  <button type="button" className={`tv-mic${dictado.oyendo ? ' oye' : ''}`} onClick={dictar} aria-pressed={dictado.oyendo} aria-label={dictado.oyendo ? 'Dejar de hablar' : 'Responder hablando en inglés'}><Mic size={22} /></button>
                )}
                <input ref={caja} value={borrador} maxLength={200} lang="en" autoComplete="off" autoCapitalize="sentences" spellCheck={false}
                  onChange={(e) => { setBorrador(e.target.value); if (aviso?.tipo === 'otra') setAviso(null); }}
                  aria-label="Tu respuesta en inglés" placeholder={dictado.oyendo ? 'Te escucho' : dictado.puede ? 'Responde en inglés' : 'Escribe en inglés'} />
                <button type="submit" className="tv-enviar" disabled={!borrador.trim()} aria-label="Enviar la respuesta"><ArrowUp size={22} /></button>
              </form>
              <div aria-live="polite">
                {dictado.fallo && <p className="tp-nota">{dictado.fallo}</p>}
                {aviso?.tipo === 'forma' && <p className="tp-nota bien">Usaste la forma de la clase.</p>}
                {aviso?.tipo === 'otra' && (
                  <div className="tp-nota">
                    <p>Tu respuesta puede servir. En esta clase practicamos: {formas.map((f, i) => <span key={f}>{i ? ' o ' : ''}<b lang="en">{f}</b></span>)}</p>
                    <button type="button" className="tp-seguir" onClick={() => seguir(aviso.respuesta)}>Seguir con mi respuesta</button>
                  </div>
                )}
                {pista && !aviso && <p className="tp-nota">{formas.length ? <>Puedes responder: {formas.map((f, i) => <span key={f}>{i ? ' o ' : ''}<b lang="en">{f}</b></span>)}</> : turno.ayuda === '…' ? 'Responde con una frase corta y tus datos, o inventados.' : turno.ayuda}</p>}
              </div>
              {!pista && !aviso && <button type="button" className="tv-oir" onClick={() => setPista(true)}><Lightbulb size={18} />Ver una pista</button>}
            </>
          )}

          {fin && (
            <div className="tp-fin">
              <h3>Terminaste la conversación</h3>
              <ol>
                {conv.turnos.map((t, i) => (
                  <li key={t.a}>
                    <p lang="en">{t.t}</p>
                    <p lang="en"><b>{respuestas[i]}</b></p>
                    {conIa && <Correccion courseId={courseId} claseId={claseId} turno={t} respuesta={respuestas[i]} />}
                  </li>
                ))}
              </ol>
              <p>Escribe tu mejor respuesta en los comentarios de la clase y contéstale a un compañero.</p>
              <div className="tp-botones">
                <button type="button" className="tp-seguir" onClick={() => empezar({ ...conv })}><RotateCcw size={18} />Repetir la conversación</button>
                {conversaciones.length > 1 && <button type="button" className="tp-otra" onClick={() => { callar(); empezar(null); }}>Elegir otra</button>}
              </div>
            </div>
          )}
          <p className="tv-nota">Megan es una tutora virtual: no califica tu pronunciación y no guardamos lo que respondes. Si hablas, tu navegador convierte la voz en texto y puede usar su propio servicio. No des datos de pacientes ni de tu empresa.</p>
        </div>
      </section>
    </div>,
    document.body,
  );
}

/** La invitación dentro de la clase. No aparece si la clase no tiene conversación. */
export function InvitacionAPracticar({ curso, clase, courseId }) {
  const conversaciones = usePractica(curso, clase);
  const [abierta, setAbierta] = useState(false);
  if (!conversaciones) return null;
  return (
    <>
      <aside className="tp-invita" style={{ '--tv': MEGAN.color }} aria-label="Práctica con la tutora virtual">
        <img src={MEGAN.foto} width={84} height={84} alt="" />
        <div><h2>Conversa en inglés con Megan</h2><p>Tu tutora virtual te pregunta en voz alta. Tú respondes hablando o por escrito.</p></div>
        <button type="button" onClick={() => { setAbierta(true); trackEvent('practica_ingles_abrir', { desde: 'clase' }); }}>{conversaciones.length > 1 ? 'Repasar la unidad' : 'Practicar la conversación'}</button>
      </aside>
      {abierta && <PracticaConMegan conversaciones={conversaciones} courseId={courseId} claseId={clase.id} alCerrar={() => setAbierta(false)} />}
    </>
  );
}
