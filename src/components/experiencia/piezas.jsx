/** Piezas para aprender: activación, pausa, ejemplo resuelto y práctica con pistas. No califican ni se envían. */
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Download, RotateCcw } from 'lucide-react';
import { LICENCIAS, formatoDeRecurso } from '../../../api/lib/experiencia-piezas.js';
import { opcionesEnOrden } from '../../../api/lib/orden-de-opciones.js';
import { Rico } from './texto';

export function Activacion({ preguntas }) {
  return (
    <div className="c-de">
      {preguntas.map((p) => (
        <details key={p.pregunta}>
          <summary><span><Rico>{p.pregunta}</Rico></span><small>Ver respuesta</small><ChevronDown className="i" aria-hidden="true" /></summary>
          <p><Rico>{p.respuesta}</Rico></p>
        </details>
      ))}
    </div>
  );
}

/** Opciones con retroalimentación: la usan el caso y las pausas. */
export function Decision({ item, onRespondido }) {
  const [elegida, setElegida] = useState(null);
  const opciones = useMemo(() => opcionesEnOrden(item), [item]);
  const correcta = opciones.findIndex((o) => o.correcta);
  const respondida = elegida !== null;
  const elegir = (i) => { if (!respondida) { setElegida(i); onRespondido?.(); } };
  return (
    <>
      <div className="c-op" role="group" aria-label="Opciones">
        {opciones.map((o, i) => (
          <button
            key={o.texto}
            type="button"
            className={!respondida ? undefined : i === correcta ? 'ok' : i === elegida ? 'no' : 'at'}
            aria-pressed={elegida === i}
            aria-disabled={respondida || undefined}
            onClick={() => elegir(i)}
          >
            <b aria-hidden="true">{String.fromCharCode(65 + i)}</b>
            <em><Rico>{o.texto}</Rico></em>
            {respondida && i === correcta && <span className="sr-only">Respuesta correcta.</span>}
            {respondida && i === elegida && i !== correcta && <span className="sr-only">Tu respuesta.</span>}
          </button>
        ))}
      </div>
      {respondida && (
        <div className="rt" role="status">
          <p><b>{elegida === correcta ? 'Correcto.' : 'Todavía no.'}</b> <Rico>{opciones[elegida].retro}</Rico></p>
          {elegida !== correcta && correcta >= 0 && <p><b>La mejor opción es la {String.fromCharCode(65 + correcta)}.</b> <Rico>{opciones[correcta].retro}</Rico></p>}
          <button type="button" className="c-lk" onClick={() => setElegida(null)}><RotateCcw className="i" aria-hidden="true" />Volver a responder</button>
        </div>
      )}
    </>
  );
}

export function Pausa({ pausa }) {
  return (
    <aside className="c-pa" aria-label="Pausa para comprobar">
      <small>Pausa para comprobar</small>
      <p><b><Rico>{pausa.pregunta}</Rico></b></p>
      <Decision item={pausa} />
    </aside>
  );
}

export function EjemploResuelto({ ejemplo }) {
  return (
    <div className="c-ej">
      <p><Rico>{ejemplo.enunciado}</Rico></p>
      <ol>
        {ejemplo.pasos.map((p, i) => (
          <li key={p.titulo}>
            <b aria-hidden="true">{i + 1}</b>
            <h3><Rico>{p.titulo}</Rico></h3>
            <p><Rico>{p.accion}</Rico></p>
            <p className="c-nt"><strong>Por qué:</strong> <Rico>{p.porque}</Rico></p>
          </li>
        ))}
      </ol>
      <p className="c-rt"><Rico>{ejemplo.conclusion}</Rico></p>
    </div>
  );
}

export function Practica({ practica, onResuelta }) {
  const [pistas, setPistas] = useState(0);
  const [solucion, setSolucion] = useState(false);
  return (
    <div className="c-pc">
      <p><Rico>{practica.enunciado}</Rico></p>
      <ol>{practica.preguntas.map((p) => <li key={p}><Rico>{p}</Rico></li>)}</ol>
      <p className="c-nt">Escríbelo en papel antes de ver la solución. Si te atascas, abre una pista.</p>
      {pistas > 0 && (
        <ul aria-label="Pistas" aria-live="polite">
          {practica.pistas.slice(0, pistas).map((p) => <li key={p}><Rico>{p}</Rico></li>)}
        </ul>
      )}
      <div className="c-ln">
        <button type="button" className="bt s" aria-expanded={solucion} onClick={() => { setSolucion((s) => !s); onResuelta?.(); }}>{solucion ? 'Ocultar la solución' : 'Ver la solución'}<i aria-hidden="true"><ArrowRight className="i" /></i></button>
        {pistas < practica.pistas.length && !solucion && (
          <button type="button" className="c-lk" onClick={() => setPistas((n) => n + 1)}>{pistas ? 'Otra pista' : 'Ver una pista'}</button>
        )}
      </div>
      {solucion && (
        <div className="c-rt" role="status">
          <h3>Solución explicada</h3>
          {practica.solucion.map((p, i) => <p key={i}><Rico>{p}</Rico></p>)}
        </div>
      )}
    </div>
  );
}

/** Imagen de la clase: foto de contexto o lámina científica. */
/** De qué artículo viene una imagen de revista y con qué licencia. */
export function Credito({ credito: c }) {
  if (!c) return null;
  return (
    <small className="c-cred">
      Imagen: <a href={c.url} target="_blank" rel="noopener noreferrer">{c.fuente}</a>. Licencia <a href={LICENCIAS[c.licencia]} target="_blank" rel="license noopener noreferrer">{c.licencia}</a>.{c.cambios ? ` ${c.cambios}` : ''}
    </small>
  );
}

export function Ilustracion({ imagen: m }) {
  return (
    <figure className={`c-il c-il-${m.tipo}`}>
      <img src={m.src} alt={m.alt} width={m.ancho} height={m.alto} loading={m.despuesDe ? 'lazy' : undefined} decoding="async" style={m.tipo === 'revista' ? { maxWidth: `min(100%, ${m.ancho}px)` } : undefined} />
      <figcaption><Rico>{m.pie}</Rico><Credito credito={m.credito} /></figcaption>
    </figure>
  );
}

/** Llamado a consultar o practicar lo que se acaba de leer. */
export function Recurso({ recurso: r }) {
  return (
    <aside className="c-lla">
      <div>
        <p className="c-lla-t"><Rico>{r.titulo}</Rico></p>
        <p><Rico>{r.texto}</Rico></p>
      </div>
      <a className="bt p" href={r.archivo} download>Descargar en {formatoDeRecurso(r.archivo)}<i aria-hidden="true"><Download className="i" /></i></a>
    </aside>
  );
}

export function Accion({ accion: a }) {
  return (
    <aside className="c-lla">
      <div>
        <p className="c-lla-t">{a.titulo}</p>
        <p>{a.texto}</p>
      </div>
      <Link className="bt p" to={a.ruta}>{a.boton}<i aria-hidden="true"><ArrowRight className="i" /></i></Link>
    </aside>
  );
}
