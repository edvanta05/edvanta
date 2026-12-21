/** Piezas para aprender: activación, pausa, ejemplo resuelto y práctica con pistas. No califican ni se envían. */
import { useMemo, useState } from 'react';
import { CheckCircle2, ChevronDown, CirclePause, Lightbulb, PencilLine, RotateCcw, XCircle } from 'lucide-react';
import { opcionesEnOrden } from '../../../api/lib/orden-de-opciones.js';
import { Rico } from './texto';

export function Activacion({ preguntas }) {
  return (
    <div className="exp-activacion">
      {preguntas.map((p) => (
        <details key={p.pregunta}>
          <summary><span><Rico>{p.pregunta}</Rico></span><span className="exp-activacion__ver">Ver respuesta <ChevronDown size={16} aria-hidden="true" /></span></summary>
          <p><Rico>{p.respuesta}</Rico></p>
        </details>
      ))}
    </div>
  );
}

/** Opciones con retroalimentación: la usan el caso y las pausas. */
export function Decision({ item, onRespondido, bien = 'Correcto', mal = 'Todavía no' }) {
  const [elegida, setElegida] = useState(null);
  const opciones = useMemo(() => opcionesEnOrden(item), [item]);
  const correcta = opciones.findIndex((o) => o.correcta);
  return (
    <>
      <ul className="exp-caso__opciones">
        {opciones.map((o, i) => {
          const estado = elegida === null ? '' : i === correcta ? 'is-correcta' : i === elegida ? 'is-incorrecta' : 'is-atenuada';
          return (
            <li key={o.texto}>
              <button type="button" className={`exp-opcion ${estado}`} disabled={elegida !== null} aria-pressed={elegida === i} onClick={() => { setElegida(i); onRespondido?.(); }}>
                <span className="exp-opcion__letra" aria-hidden="true">{String.fromCharCode(65 + i)}</span>
                <span><Rico>{o.texto}</Rico></span>
                {elegida !== null && i === correcta && <CheckCircle2 size={18} className="exp-opcion__estado" aria-label="respuesta correcta" />}
                {elegida === i && i !== correcta && <XCircle size={18} className="exp-opcion__estado" aria-label="tu respuesta" />}
              </button>
            </li>
          );
        })}
      </ul>
      {elegida !== null && (
        <div className={`exp-retro ${elegida === correcta ? 'is-bien' : 'is-mal'}`} role="status">
          <p className="exp-retro__titulo">{elegida === correcta ? bien : mal}</p>
          <p><Rico>{opciones[elegida].retro}</Rico></p>
          {elegida !== correcta && <p><strong>La mejor opción es la {String.fromCharCode(65 + correcta)}:</strong> <Rico>{opciones[correcta].retro}</Rico></p>}
          <button type="button" className="exp-boton exp-boton--suave" onClick={() => setElegida(null)}><RotateCcw size={16} aria-hidden="true" /> Volver a responder</button>
        </div>
      )}
    </>
  );
}

export function Pausa({ pausa }) {
  return (
    <aside className="exp-pausa" aria-label="Pausa para comprobar">
      <p className="exp-eyebrow"><CirclePause size={15} aria-hidden="true" /> Pausa</p>
      <p className="exp-pausa__pregunta"><Rico>{pausa.pregunta}</Rico></p>
      <Decision item={pausa} />
    </aside>
  );
}

export function EjemploResuelto({ ejemplo }) {
  return (
    <div className="exp-ejemplo">
      <p className="exp-ejemplo__enunciado"><Rico>{ejemplo.enunciado}</Rico></p>
      <ol>
        {ejemplo.pasos.map((p) => (
          <li key={p.titulo}>
            <h3 className="exp-h3"><Rico>{p.titulo}</Rico></h3>
            <p><Rico>{p.accion}</Rico></p>
            <p className="exp-ejemplo__porque"><strong>Por qué:</strong> <Rico>{p.porque}</Rico></p>
          </li>
        ))}
      </ol>
      <p className="exp-ejemplo__conclusion"><CheckCircle2 size={20} aria-hidden="true" /><span><Rico>{ejemplo.conclusion}</Rico></span></p>
    </div>
  );
}

export function Practica({ practica, onResuelta }) {
  const [pistas, setPistas] = useState(0);
  const [solucion, setSolucion] = useState(false);
  return (
    <div className="exp-tarea">
      <p className="exp-parrafo"><Rico>{practica.enunciado}</Rico></p>
      <ol className="exp-tarea__preguntas">{practica.preguntas.map((p) => <li key={p}><Rico>{p}</Rico></li>)}</ol>
      <p className="exp-ayuda"><PencilLine size={15} aria-hidden="true" /> Escríbelo en papel antes de ver la solución. Si te atascas, abre una pista.</p>
      {pistas > 0 && (
        <ol className="exp-tarea__pistas" aria-live="polite">
          {practica.pistas.slice(0, pistas).map((p) => <li key={p}><Lightbulb size={16} aria-hidden="true" /><span><Rico>{p}</Rico></span></li>)}
        </ol>
      )}
      <div className="exp-tarea__acciones">
        {pistas < practica.pistas.length && !solucion && (
          <button type="button" className="exp-boton exp-boton--suave" onClick={() => setPistas((n) => n + 1)}><Lightbulb size={16} aria-hidden="true" /> {pistas ? 'Otra pista' : 'Ver una pista'}</button>
        )}
        <button type="button" className="exp-boton" aria-expanded={solucion} onClick={() => { setSolucion((s) => !s); onResuelta?.(); }}>{solucion ? 'Ocultar la solución' : 'Ver la solución'}</button>
      </div>
      {solucion && (
        <div className="exp-retro is-bien" role="status">
          <p className="exp-retro__titulo">Solución explicada</p>
          {practica.solucion.map((p) => <p key={p.slice(0, 40)}><Rico>{p}</Rico></p>)}
        </div>
      )}
    </div>
  );
}
