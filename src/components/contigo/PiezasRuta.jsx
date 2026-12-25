/**
 * ============================================================
 *  PiezasRuta.jsx — Las piezas interactivas de las rutas por condición
 *
 *   Explora   temas en pestañas: qué es y qué hacer
 *   Practica  una técnica paso a paso, con cronómetro donde se espera
 *   Mitos     verdad o mito, con la explicación
 *   MiLista   preguntas para la consulta, para copiar
 *
 *  Nada se guarda ni se envía (ver HerramientaRuta.jsx).
 * ============================================================
 */

import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity, ArrowLeft, ArrowRight, Check, Cigarette, CloudFog, Copy, Crosshair, Droplets, Eye, Filter, Footprints, Gauge,
  HeartPulse, Info, Pill, Plus, Radiation, RotateCcw, Scale, Scissors, ShieldCheck, Siren, Syringe, Timer, Wind, X,
} from 'lucide-react';
import { Icono, ListaSi, Nota } from './PacientesPg';

const ICONOS = {
  Activity, Cigarette, CloudFog, Crosshair, Droplets, Eye, Filter, Footprints, Gauge, HeartPulse, Pill, Radiation, Scale, Scissors, ShieldCheck, Syringe, Wind,
};

export function Explora({ datos }) {
  const [elegido, setElegido] = useState(0);
  const x = datos.items[elegido];
  return (
    <section className="s2" id="entiende">
      <div className="wrap">
        <div className="s2h">
          <h2>{datos.titulo}</h2>
          <p>{datos.texto}</p>
        </div>
        <div className="pr-exa">
          <ul>
            {datos.items.map((it, i) => (
              <li key={it.nombre}>
                <button type="button" className={i === elegido ? 'on' : ''} aria-pressed={i === elegido} onClick={() => setElegido(i)}>
                  <span className="ci"><Icono de={ICONOS[it.icono]} /></span>
                  <b>{it.nombre}</b>
                </button>
              </li>
            ))}
          </ul>
          <div className="pr-ficha" aria-live="polite">
            <h3>{x.nombre}</h3>
            <p className="pr-lead">{x.resumen}</p>
            <ListaSi items={x.puntos} />
            {x.to && <Link to={x.to} className="lk">{x.enlace} <Icono de={ArrowRight} /></Link>}
          </div>
        </div>
      </div>
    </section>
  );
}

const reloj = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** Cuenta con la hora de fin, para no atrasarse si la pestaña queda atrás. */
function Cronometro({ segundos }) {
  const [fin, setFin] = useState(null);
  const [quedan, setQuedan] = useState(segundos);
  useEffect(() => {
    if (!fin) return undefined;
    const t = setInterval(() => {
      const q = Math.max(0, Math.ceil((fin - Date.now()) / 1000));
      setQuedan(q);
      if (!q) { clearInterval(t); setFin(null); }
    }, 250);
    return () => clearInterval(t);
  }, [fin]);
  const listo = quedan === 0;
  return (
    <div className="pr-crono">
      <span className="num" role="timer">{reloj(quedan)}</span>
      <button type="button" className="bt s" onClick={() => { setQuedan(segundos); setFin(fin ? null : Date.now() + segundos * 1000); }}>
        {fin ? 'Detener' : listo ? 'Repetir' : 'Iniciar el tiempo'}
        <i><Icono de={fin ? X : listo ? RotateCcw : Timer} /></i>
      </button>
      <span role="status">{listo ? 'Tiempo cumplido. Pasa al siguiente paso.' : ''}</span>
    </div>
  );
}

export function Practica({ datos }) {
  const [cual, setCual] = useState(0);
  const [paso, setPaso] = useState(0);
  const titulo = useRef(null);
  const { pasos, nombre } = datos.variantes[cual];
  const p = pasos[paso];
  const ultimo = paso === pasos.length - 1;
  const ir = (n) => { setPaso(n); titulo.current?.focus({ preventScroll: true }); };
  return (
    <section className="s2 pl" id="practica">
      <div className="wrap pr-pra">
        <div className="s2h">
          <h2>{datos.titulo}</h2>
          <p>{datos.texto}</p>
          {datos.variantes.length > 1 && (
            <div className="pr-var" role="group" aria-label="Elige tu inhalador">
              {datos.variantes.map((v, i) => (
                <button key={v.nombre} type="button" className={i === cual ? 'on' : ''} aria-pressed={i === cual} onClick={() => { setCual(i); setPaso(0); }}>{v.nombre}</button>
              ))}
            </div>
          )}
          <Nota icono={Info} caja>{datos.aviso}</Nota>
        </div>
        <div className="pr-paso">
          <div className="pr-barra" aria-hidden="true">{pasos.map((x, i) => <i key={x.titulo} className={i <= paso ? 'on' : ''} />)}</div>
          <small>{nombre}. Paso {paso + 1} de {pasos.length}</small>
          <h3 ref={titulo} tabIndex={-1}>{p.titulo}</h3>
          <p>{p.texto}</p>
          {p.segundos && <Cronometro key={`${cual}-${paso}`} segundos={p.segundos} />}
          <div className="act">
            {paso > 0 && <button type="button" className="bt s" onClick={() => ir(paso - 1)}>Anterior<i><Icono de={ArrowLeft} /></i></button>}
            <button type="button" className="bt p" onClick={() => ir(ultimo ? 0 : paso + 1)}>
              {ultimo ? 'Repasar otra vez' : 'Siguiente paso'}
              <i><Icono de={ultimo ? RotateCcw : ArrowRight} /></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Mitos({ items }) {
  const [n, setN] = useState(0);
  const [respuestas, setRespuestas] = useState([]);
  const titulo = useRef(null);
  const fin = n === items.length;
  const x = items[n];
  const dicha = respuestas[n];
  const aciertos = respuestas.filter((r, i) => r === items[i].cierto).length;
  const ir = (k) => { setN(k); titulo.current?.focus({ preventScroll: true }); };
  return (
    <section className="s2 te" id="mitos">
      <div className="wrap pr-mit">
        <div className="s2h">
          <h2>¿Verdad o mito?</h2>
          <p>{items.length} frases que se oyen en la sala de espera. Responde y mira la explicación.</p>
        </div>
        <div className="pr-paso">
          <div className="pr-barra" aria-hidden="true">{items.map((m, i) => <i key={m.frase} className={respuestas[i] !== undefined ? 'on' : ''} />)}</div>
          <small>{fin ? 'Terminaste' : `Frase ${n + 1} de ${items.length}`}</small>
          <h3 ref={titulo} tabIndex={-1}>{fin ? `Acertaste ${aciertos} de ${items.length}` : `«${x.frase}»`}</h3>
          {fin ? (
            <>
              <p>Lo importante no es el puntaje. Si alguna te sorprendió, cuéntasela a quien te cuida.</p>
              <div className="act"><button type="button" className="bt s" onClick={() => { setRespuestas([]); ir(0); }}>Empezar de nuevo<i><Icono de={RotateCcw} /></i></button></div>
            </>
          ) : (
            <>
              <div className="act pr-vm" role="group" aria-label="Tu respuesta">
                {[[true, 'Es verdad', Check], [false, 'Es un mito', X]].map(([v, t, I]) => (
                  <button key={t} type="button" className="bt s" aria-pressed={dicha === v} disabled={dicha !== undefined} onClick={() => setRespuestas([...respuestas, v])}>{t}<i><Icono de={I} /></i></button>
                ))}
              </div>
              <div role="status">
                {dicha !== undefined && (
                  <div className={`pr-res t-${dicha === x.cierto ? 'verde' : 'ambar'}`}>
                    <p><strong>{dicha === x.cierto ? 'Así es' : 'No exactamente'}: {x.cierto ? 'es verdad' : 'es un mito'}.</strong> {x.explica}</p>
                  </div>
                )}
              </div>
              {dicha !== undefined && <div className="act"><button type="button" className="bt p" onClick={() => ir(n + 1)}>{n + 1 === items.length ? 'Ver mi resultado' : 'Siguiente frase'}<i><Icono de={ArrowRight} /></i></button></div>}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export function MiLista({ preguntas }) {
  const [propias, setPropias] = useState([]);
  const [marcadas, setMarcadas] = useState([]);
  const [nueva, setNueva] = useState('');
  const [aviso, setAviso] = useState('');
  const todas = [...preguntas, ...propias];
  const alternar = (q) => { setAviso(''); setMarcadas((m) => (m.includes(q) ? m.filter((y) => y !== q) : [...m, q])); };
  const agregar = (e) => {
    e.preventDefault();
    const q = nueva.trim();
    if (!q) return;
    if (!todas.includes(q)) setPropias([...propias, q]);
    if (!marcadas.includes(q)) setMarcadas([...marcadas, q]);
    setNueva('');
    setAviso('');
  };
  const copiar = async () => {
    const texto = ['Preguntas para mi consulta', ...todas.filter((q) => marcadas.includes(q)).map((q, i) => `${i + 1}. ${q}`)].join('\n');
    try {
      await navigator.clipboard.writeText(texto);
      setAviso('Lista copiada. Pégala en tus notas o envíatela por WhatsApp.');
    } catch {
      setAviso('Tu navegador no permitió copiar. Toma una captura de pantalla de tu lista.');
    }
  };
  return (
    <section className="s2" id="consulta">
      <div className="wrap pr-con">
        <div className="s2h">
          <h2>Llega a tu consulta con tu lista</h2>
          <p>Marca lo que quieres preguntar, agrega lo tuyo y cópialo. No lo guardamos.</p>
        </div>
        <div className="pc-caja">
          <fieldset className="pr-sig">
            <legend className="pc-fuera">Preguntas para la consulta</legend>
            {todas.map((q) => (
              <label key={q}>
                <input type="checkbox" checked={marcadas.includes(q)} onChange={() => alternar(q)} />
                <span>{q}</span>
              </label>
            ))}
          </fieldset>
          <form className="pr-add" onSubmit={agregar}>
            <label htmlFor="mi-pregunta" className="pc-fuera">Agrega tu pregunta</label>
            <input id="mi-pregunta" type="text" maxLength={160} autoComplete="off" placeholder="Agrega tu pregunta" value={nueva} onChange={(e) => setNueva(e.target.value)} />
            <button type="submit" aria-label="Agregar la pregunta"><Icono de={Plus} /></button>
          </form>
          <div className="act">
            <button type="button" className="bt p" disabled={!marcadas.length} onClick={copiar}>
              {marcadas.length ? `Copiar mi lista (${marcadas.length})` : 'Marca al menos una'}
              <i><Icono de={Copy} /></i>
            </button>
          </div>
          <p role="status" className="pr-aviso">{aviso}</p>
        </div>
      </div>
    </section>
  );
}

export function Alarma({ datos }) {
  return (
    <section className="s2 pr-ala" id="alarma">
      <div className="wrap">
        <div className="s2h">
          <span className="ci"><Icono de={Siren} /></span>
          <h2>Señales que no esperan</h2>
          <p>{datos.texto}</p>
          <a href="tel:123" className="bt w">Llamar al 123<i><Icono de={Siren} /></i></a>
        </div>
        <ul>{datos.items.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
    </section>
  );
}
