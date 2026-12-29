/**
 * Responder una pregunta y ver su solución, en todos los tipos que califica
 * el aula. Lo usan el quiz del curso y la vista previa de Edvanta Studio.
 *
 * El valor es el que guarda el servidor: el id de la opción en las de una
 * sola respuesta y un objeto en las demás (api/lib/aula/tipos-de-pregunta.js).
 */
import { ArrowDown, ArrowUp, Check, CornerUpLeft } from 'lucide-react';
import { DE_UNA_OPCION, leerNumero, tipoDe } from '../../../api/lib/aula/tipos-de-pregunta.js';
import { Texto } from './piezas';
import './pregunta.css';

export const LETRAS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function Opciones({ q, varias, marcada, onCambiar, nombre }) {
  return (
    <fieldset className="e-ops">
      <legend className={varias ? 'e-ay' : 'e-sr'}>{varias ? 'Puedes elegir más de una.' : 'Elige una respuesta'}</legend>
      {q.options.map((o, i) => (
        <label key={o.id} className="e-op">
          <input type={varias ? 'checkbox' : 'radio'} name={nombre} value={o.id} checked={marcada(o.id)} onChange={() => onCambiar(o.id)} />
          <b aria-hidden="true">{LETRAS[i] || i + 1}</b>
          <span>{o.text}</span>
        </label>
      ))}
    </fieldset>
  );
}

function Relacionar({ q, valor, onCambiar, nombre }) {
  const pares = valor?.pares || {};
  return (
    <fieldset className="e-ops">
      <legend className="e-ay">Elige la pareja de cada elemento.</legend>
      {q.options.map((o, i) => (
        <div key={o.id} className="e-par">
          <label htmlFor={`${nombre}-${o.id}`}><b aria-hidden="true">{i + 1}</b>{o.text}</label>
          <select id={`${nombre}-${o.id}`} value={pares[String(o.id)] || ''} onChange={(e) => {
            const nuevo = { ...pares, [String(o.id)]: e.target.value };
            if (!e.target.value) delete nuevo[String(o.id)];
            onCambiar(Object.keys(nuevo).length ? { pares: nuevo } : null);
          }}>
            <option value="">Elige…</option>
            {q.parejas.map((p) => <option key={p.id} value={p.id}>{p.text}</option>)}
          </select>
        </div>
      ))}
    </fieldset>
  );
}

function Ordenar({ q, valor, onCambiar }) {
  const orden = valor?.orden?.length ? valor.orden : q.options.map((o) => o.id);
  const texto = new Map(q.options.map((o) => [Number(o.id), o.text]));
  const mover = (i, d) => { const n = [...orden]; [n[i], n[i + d]] = [n[i + d], n[i]]; onCambiar({ orden: n }); };
  return (
    <div className="e-ops" role="group" aria-label="Elementos para ordenar">
      <p className="e-ay">Usa las flechas para ponerlos en orden, del primero al último.</p>
      <ol className="e-ord">
        {orden.map((id, i) => (
          <li key={id}>
            <b aria-hidden="true">{i + 1}</b><span>{texto.get(Number(id))}</span>
            <button type="button" disabled={i === 0} aria-label={`Subir «${texto.get(Number(id))}»`} onClick={() => mover(i, -1)}><ArrowUp aria-hidden="true" /></button>
            <button type="button" disabled={i === orden.length - 1} aria-label={`Bajar «${texto.get(Number(id))}»`} onClick={() => mover(i, 1)}><ArrowDown aria-hidden="true" /></button>
          </li>
        ))}
      </ol>
      {!valor?.orden?.length && <button type="button" className="e-lk" onClick={() => onCambiar({ orden })}><Check className="i" aria-hidden="true" />Este es el orden</button>}
    </div>
  );
}

function Numerica({ q, valor, onCambiar, nombre }) {
  const v = valor?.valor ?? '';
  const mal = Boolean(v.trim()) && leerNumero(v) === null;
  return (
    <div className="e-ops e-cp">
      <label className="e-ay" htmlFor={nombre}>Tu respuesta{q.unidad ? ` en ${q.unidad}` : ''}</label>
      <div className="e-num">
        <input id={nombre} type="text" inputMode="decimal" autoComplete="off" maxLength={40} value={v} aria-invalid={mal || undefined} aria-describedby={mal ? `${nombre}-mal` : undefined} onChange={(e) => onCambiar(e.target.value.trim() ? { valor: e.target.value } : null)} />
        {q.unidad && <span aria-hidden="true">{q.unidad}</span>}
      </div>
      {mal && <p id={`${nombre}-mal`} role="alert" className="e-mal">Escribe solo un número, por ejemplo 12,5.</p>}
    </div>
  );
}

function Abierta({ q, valor, onCambiar, nombre }) {
  const t = valor?.texto || '';
  const falta = Math.max(0, (q.minimo || 0) - t.trim().length);
  return (
    <div className="e-ops e-cp">
      <label className="e-ay" htmlFor={nombre}>Tu respuesta. La lee y la califica un docente.</label>
      <textarea id={nombre} rows={8} maxLength={20000} value={t} onChange={(e) => onCambiar(e.target.value.trim() ? { texto: e.target.value } : null)} style={{ minHeight: 180 }} aria-describedby={q.minimo ? `${nombre}-min` : undefined} />
      {q.minimo > 0 && <p id={`${nombre}-min`} className="e-ay">{falta ? `Faltan ${falta} caracteres para el mínimo.` : 'Cumple el mínimo.'}</p>}
    </div>
  );
}

function Caso({ q, valor, onCambiar, nombre }) {
  const nodos = new Map(q.caso.nodos.map((n) => [n.id, n]));
  const camino = valor?.camino || [];
  const pasos = [];
  let nodo = nodos.get(q.caso.inicio);
  for (const id of camino) {
    const o = nodo?.opciones.find((x) => x.id === id);
    if (!o) break;
    pasos.push({ nodo, o });
    nodo = nodos.get(o.siguiente);
  }
  const volver = (i) => onCambiar(i ? { camino: camino.slice(0, i) } : null);
  return (
    <div className="e-caso" aria-live="polite">
      {pasos.map((p, i) => (
        // eslint-disable-next-line react/no-array-index-key
        <div key={i} className="e-paso">
          <Texto html={p.nodo.html} />
          <p><span><b>Decidiste:</b> {p.o.texto}</span> <button type="button" className="e-lk" onClick={() => volver(i)}><CornerUpLeft className="i" aria-hidden="true" />Cambiar<span className="e-sr"> la decisión {i + 1}</span></button></p>
        </div>
      ))}
      {nodo && (
        <div className="e-paso act" key={nodo.id}>
          <Texto html={nodo.html} />
          {nodo.opciones.length > 0 ? <Opciones q={{ options: nodo.opciones.map((o) => ({ id: o.id, text: o.texto })) }} nombre={`${nombre}-${nodo.id}`} marcada={() => false} onCambiar={(id) => onCambiar({ camino: [...camino.slice(0, pasos.length), id] })} /> : <p className="e-ay">Llegaste al final del caso.</p>}
        </div>
      )}
    </div>
  );
}

export function ControlDeRespuesta({ q, valor, onChange, nombre }) {
  const tipo = tipoDe(q);
  const comun = { q, valor, onCambiar: onChange, nombre };
  if (DE_UNA_OPCION.has(tipo)) return <Opciones q={q} nombre={nombre} marcada={(id) => valor !== null && valor !== undefined && Number(valor) === Number(id)} onCambiar={(id) => onChange(Number(id))} />;
  if (tipo === 'multiple') {
    const ids = (valor?.optionIds || []).map(Number);
    return <Opciones q={q} varias nombre={nombre} marcada={(id) => ids.includes(Number(id))} onCambiar={(id) => { const n = ids.includes(Number(id)) ? ids.filter((x) => x !== Number(id)) : [...ids, Number(id)]; onChange(n.length ? { optionIds: n } : null); }} />;
  }
  if (tipo === 'relacionar') return <Relacionar {...comun} />;
  if (tipo === 'ordenar') return <Ordenar {...comun} />;
  if (tipo === 'numerica') return <Numerica {...comun} />;
  if (tipo === 'abierta') return <Abierta {...comun} />;
  return <Caso {...comun} />;
}

const escribe = (n) => (n === null || n === undefined ? '' : String(n).replace('.', ','));

/** Lo que respondió y, si el quiz lo permite, lo que era. `f` es la retroalimentación del servidor. */
export function SolucionDePregunta({ q, respuesta, f, conSolucion }) {
  const tipo = tipoDe(q);
  const s = f.solution;
  if (DE_UNA_OPCION.has(tipo) || tipo === 'multiple') {
    const elegidas = tipo === 'multiple' ? (respuesta?.optionIds || []).map(Number) : [Number(respuesta)];
    return (
      <div className="e-ops" role="list">
        {q.options.map((o, j) => {
          const info = f.options?.find((x) => Number(x.id) === Number(o.id));
          const tuya = elegidas.includes(Number(o.id));
          // Sin respuestas a la vista, solo se muestra lo elegido, con su acierto.
          if (!conSolucion && !tuya) return null;
          const clase = conSolucion ? (info?.isCorrect ? 'ok' : tuya ? 'no' : '') : f.isCorrect ? 'ok' : tipo === 'multiple' ? '' : 'no';
          return (
            <div key={o.id} role="listitem" className={`e-op fb ${clase}`}>
              <b aria-hidden="true">{LETRAS[j] || j + 1}</b>
              <span>
                {o.text}
                {(tuya || info?.isCorrect) && <> <em>{[tuya && 'tu respuesta', info?.isCorrect && (tipo === 'multiple' ? 'correcta' : 'la correcta')].filter(Boolean).join(', ')}</em></>}
                {info?.feedback && <small>{info.feedback}</small>}
              </span>
            </div>
          );
        })}
      </div>
    );
  }
  if (tipo === 'relacionar') {
    const pareja = new Map(q.parejas.map((p) => [p.id, p.text]));
    const filas = s?.pares || q.options.map((o) => ({ id: o.id, text: o.text, tuya: pareja.get(respuesta?.pares?.[String(o.id)]) || '' }));
    return <ul className="e-sol">{filas.map((x) => <li key={x.id} className={s ? (x.correcta === x.tuya ? 'ok' : 'no') : ''}><b>{x.text}</b><span>Tu respuesta: {x.tuya || 'sin responder'}{s && x.correcta !== x.tuya && <><br />Correcta: {x.correcta}</>}{x.feedback && <small>{x.feedback}</small>}</span></li>)}</ul>;
  }
  if (tipo === 'ordenar') {
    const texto = new Map(q.options.map((o) => [Number(o.id), o.text]));
    const tuyo = (respuesta?.orden || []).map((id) => texto.get(Number(id)));
    return <ol className="e-sol">{tuyo.map((t, i) => <li key={t} className={s ? (s.orden[i] === t ? 'ok' : 'no') : ''}><b>{i + 1}. {t}</b>{s && s.orden[i] !== t && <span>Aquí iba: {s.orden[i]}</span>}</li>)}</ol>;
  }
  if (tipo === 'numerica') return <p className="e-ex">Tu respuesta: <b>{respuesta?.valor} {q.unidad}</b>{s && <><br />Correcta: <b>{escribe(s.valor)} {s.unidad}</b>{s.tolerancia > 0 && `, con un margen de ${escribe(s.tolerancia)}`}</>}</p>;
  if (tipo === 'abierta') return <><p className="e-ex e-lit">{respuesta?.texto}</p>{f.reviewerFeedback && <p className="e-ex"><b>Comentario del docente:</b> {f.reviewerFeedback}</p>}</>;
  if (!s) return null;
  return (
    <div className="e-caso">
      {/* eslint-disable-next-line react/no-array-index-key */}
      {s.pasos.map((p, i) => <div key={i} className="e-paso"><Texto html={p.html} /><p><span><b>Decidiste:</b> {p.elegida}</span></p>{p.retro && <p className="e-ex">{p.retro}</p>}</div>)}
      {s.cierre && <div className="e-paso act"><Texto html={s.cierre} /></div>}
    </div>
  );
}
