/**
 * Diálogo de visita médica dentro de una clase.
 *
 * Se lee turno a turno, como pasa en la consulta: arriba, los pasos de la
 * visita, con el paso en que va la conversación; en cada turno, quién habla,
 * lo que dice, el código de la respuesta autorizada que usa y la pieza que
 * muestra. En las decisiones, quien estudia elige qué diría el visitador antes
 * de seguir. «Ver todo» lo abre completo para repasarlo o imprimirlo.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, FileText, MessagesSquare, RotateCcw } from 'lucide-react';
import { Decision } from './piezas';
import { Rico } from './texto';
import './dialogo.css';

const iniciales = (nombre) => String(nombre || '')
  .replace(/^(doctora?|dra?\.|dr\.)\s+/i, '')
  .split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]).join('').toUpperCase();

function Turno({ turno, personaje }) {
  return (
    <li className={`c-dg-t ${personaje.lado}`}>
      <span className="c-dg-av" aria-hidden="true">{iniciales(personaje.nombre)}</span>
      <div className="c-dg-b">
        <p className="c-dg-q"><b>{personaje.nombre}</b><span>{personaje.rol}</span></p>
        <p className="c-dg-x"><Rico>{turno.texto}</Rico></p>
        {(turno.claves?.length > 0 || turno.muestra) && (
          <p className="c-dg-k">
            {turno.claves?.map((k) => <span key={k} title="Respuesta autorizada del guion P-04">{k}</span>)}
            {turno.muestra && <em><FileText className="i" aria-hidden="true" />Muestra: <Rico>{turno.muestra}</Rico></em>}
          </p>
        )}
        {turno.nota && <p className="c-dg-n"><Rico>{turno.nota}</Rico></p>}
      </div>
    </li>
  );
}

export default function Dialogo({ dialogo }) {
  const { turnos } = dialogo;
  const personajes = useMemo(() => Object.fromEntries(dialogo.personajes.map((p) => [p.id, p])), [dialogo.personajes]);
  const pasos = useMemo(() => [...new Set(turnos.map((t) => t.paso).filter(Boolean))], [turnos]);
  const [todo, setTodo] = useState(false);
  const [vistos, setVistos] = useState(1);
  const [resueltas, setResueltas] = useState(() => new Set());
  const lista = useRef(null);
  const empezo = useRef(false);

  const mostrados = todo ? turnos.length : Math.min(vistos, turnos.length);
  const ultimo = turnos[mostrados - 1];
  const espera = !todo && ultimo?.decision && !resueltas.has(mostrados - 1);
  const termino = mostrados >= turnos.length;
  const pasoActual = [...turnos.slice(0, mostrados)].reverse().find((t) => t.paso)?.paso;

  // Al avanzar, el turno nuevo queda a la vista sin saltar la página.
  useEffect(() => {
    if (!empezo.current || todo) return;
    const ultimo = lista.current?.lastElementChild;
    if (typeof ultimo?.scrollIntoView === 'function') ultimo.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [mostrados, todo]);

  const avanzar = () => { empezo.current = true; setVistos((n) => n + 1); };
  const reiniciar = () => { empezo.current = false; setTodo(false); setVistos(1); setResueltas(new Set()); };

  return (
    <section className="c-dg" aria-label={`Diálogo de visita: ${dialogo.titulo}`}>
      <header className="c-dg-h">
        <small><MessagesSquare className="i" aria-hidden="true" />Diálogo de visita{dialogo.codigo ? ` · ${dialogo.codigo}` : ''}</small>
        <h3><Rico>{dialogo.titulo}</Rico></h3>
        {dialogo.escena && <p className="c-dg-e"><Rico>{dialogo.escena}</Rico></p>}
        <ul className="c-dg-r" aria-label="Quién habla">
          {dialogo.personajes.map((p) => (
            <li key={p.id} className={p.lado}><span aria-hidden="true">{iniciales(p.nombre)}</span><b>{p.nombre}</b> {p.rol}</li>
          ))}
        </ul>
      </header>

      {pasos.length > 1 && (
        <ol className="c-dg-p" aria-label="Pasos de la visita">
          {pasos.map((p) => {
            const i = pasos.indexOf(p);
            const actual = pasos.indexOf(pasoActual);
            return <li key={p} className={i < actual ? 'hecho' : i === actual ? 'aqui' : undefined} aria-current={i === actual ? 'step' : undefined}>{p}</li>;
          })}
        </ol>
      )}

      <ol className="c-dg-l" ref={lista} aria-live="polite">
        {turnos.slice(0, mostrados).map((t, i) => (t.decision ? (
          <li key={`d${i}`} className="c-pa c-dg-d">
            <small>¿Qué dirías tú?</small>
            <p><b><Rico>{t.decision.pregunta}</Rico></b></p>
            <Decision item={t.decision} onRespondido={() => setResueltas((s) => new Set(s).add(i))} />
          </li>
        ) : (
          <Turno key={`t${i}`} turno={t} personaje={personajes[t.quien]} />
        )))}
      </ol>

      {termino && dialogo.cierre && <p className="c-dg-c"><Rico>{dialogo.cierre}</Rico></p>}

      <div className="c-dg-a">
        {!termino && (
          <button type="button" className="bt" onClick={avanzar} disabled={espera}>
            {espera ? 'Elige una respuesta para seguir' : 'Siguiente'}<i aria-hidden="true"><ArrowRight className="i" /></i>
          </button>
        )}
        <span className="c-dg-n2">{mostrados} de {turnos.length}</span>
        {!todo && !termino && <button type="button" className="c-lk" onClick={() => setTodo(true)}>Ver todo el diálogo</button>}
        {(mostrados > 1 || todo) && <button type="button" className="c-lk" onClick={reiniciar}><RotateCcw className="i" aria-hidden="true" />Empezar de nuevo</button>}
      </div>
    </section>
  );
}
