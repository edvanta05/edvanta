/**
 * ============================================================
 *  FichaInteractiva.jsx — La ficha del medicamento que se usa
 *
 *  23-dic-2026. Rediseño aprobado por Karla (ficha de salbutamol).
 *  La monografía se lee; esta ficha se usa: el profesional mueve
 *  un control y la página le responde con lo que dice la ficha
 *  técnica para ese caso.
 *
 *  Los datos vienen de src/data/vademecum/interactivas/<slug>.js.
 *  Una monografía sin esos datos conserva su presentación actual,
 *  así que esto se puede ir extendiendo monografía por monografía.
 *
 *  Todo el marcado cuelga de .fi, el contenedor: el diseño trae
 *  clases cortas (.wrap, .bt, .i) y así no alcanzan al resto del
 *  sitio (src/styles/ficha-interactiva.css).
 * ============================================================
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import '../../styles/ficha-interactiva.css';

const pct = (n) => `${Math.max(0, Math.min(100, n))}%`;

/** El tramo que corresponde a un valor, en una lista ordenada por `hasta`. */
const tramoDe = (tramos, valor) => tramos.find((t) => valor <= t.hasta) || tramos.at(-1);

/** Flecha o icono de línea, el único que usa el diseño. */
function Icono({ d, clase = '' }) {
  return (
    <svg className={`i ${clase}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
const FLECHA = 'M5 12h14 M12 5l7 7-7 7';
const ABAJO = 'M12 5v14 M19 12l-7 7-7-7';
const CHECK = 'M20 6 9 17l-5-5';

/* ── El hero: el dispositivo, el reloj del efecto y las cifras ── */

function Escena({ mono, datos }) {
  const { escena, reloj } = datos;
  const [pulsado, setPulsado] = useState(false);
  const [minuto, setMinuto] = useState(0);
  const tramo = tramoDe(reloj.tramos, minuto);
  const avance = (minuto / reloj.minutos) * 100;

  const pulsar = () => {
    setPulsado(true);
    setMinuto(5);
    window.setTimeout(() => setPulsado(false), 1200);
  };

  return (
    <section className="mh">
      <div className="wrap">
        <div className="xt">
          <p className="mk">{mono.clase}</p>
          <h1>{mono.nombre}</h1>
          <p className="ml">{datos.entrada || mono.resumenCorto}</p>
          <div className="act">
            <button className="bt p" type="button" onClick={() => document.getElementById('m-dosis')?.scrollIntoView({ behavior: 'smooth' })}>
              Ver la dosis<i><Icono d={ABAJO} /></i>
            </button>
            <button className="bt s" type="button" onClick={() => document.getElementById('m-practica')?.scrollIntoView({ behavior: 'smooth' })}>
              Ponerme a prueba<i><Icono d={ABAJO} /></i>
            </button>
          </div>
        </div>

        <div className="mv inh">
          <div className="ln">
            <img src={escena.fondo} alt={escena.fondoAlt} width="560" height="560" />
            <img src={escena.fondoAbierto} alt="" aria-hidden="true" style={{ opacity: avance > 2 ? Math.min(1, avance / 30) : 0 }} />
            <svg viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="97" />
              <circle className="q" cx="100" cy="100" r="97" pathLength="100" strokeDasharray={`${avance} 100`} />
            </svg>
          </div>
          <button className={`dv ${pulsado ? 'on' : ''}`} type="button" aria-label={escena.accion} onClick={pulsar}>
            <img src={escena.dispositivo} alt={escena.dispositivoAlt} width="200" height="340" />
            <span className="pu" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></span>
          </button>
          <button className="bt p xo" type="button" onClick={pulsar}>
            {minuto ? escena.accionActiva : escena.accion}
          </button>
          <div className="xl">
            <p aria-live="polite"><b>{tramo.titulo}</b><span>{tramo.texto}</span></p>
            <div className="xr">
              <i style={{ width: pct(avance) }} />
              <input
                type="range" min="0" max={reloj.minutos} step="1" value={minuto}
                aria-label={reloj.etiqueta} onChange={(e) => setMinuto(Number(e.target.value))}
              />
            </div>
            <div className="tk">
              {reloj.hitos.map((h, i) => (
                <span key={h.texto} className={i === 0 ? 'k0' : i === reloj.hitos.length - 1 ? 'k2' : 'k1'} style={{ left: pct(h.pos) }}>{h.texto}</span>
              ))}
            </div>
          </div>
        </div>

        <dl className="mf">
          {(datos.cifras || []).map((c) => (
            <div key={c.etiqueta}><dt>{c.valor}</dt><dd>{c.etiqueta}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ── El umbral de uso ───────────────────────────────────────── */

function Umbral({ datos }) {
  const [valor, setValor] = useState(0);
  const tramo = tramoDe(datos.tramos, valor);
  return (
    <section className={`mq ${tramo.estado}`}>
      <div className="wrap">
        <div>
          <h2>{datos.pregunta}</h2>
          <div className="xr">
            <i style={{ width: pct((valor / datos.maximo) * 100) }} />
            <input
              type="range" min="0" max={datos.maximo} step="1" value={valor}
              aria-label={datos.pregunta} onChange={(e) => setValor(Number(e.target.value))}
            />
            <em style={{ left: pct((datos.marca / datos.maximo) * 100) }}>{datos.marca} {datos.unidad[1]}</em>
          </div>
          <p className="fu">{datos.nota}</p>
        </div>
        <div className="mo" aria-live="polite">
          <p className="nb"><b>{valor}</b> {valor === 1 ? datos.unidad[0] : datos.unidad[1]} por semana</p>
          <h3>{tramo.titulo}</h3>
          <p>{tramo.texto}</p>
        </div>
      </div>
    </section>
  );
}

/* ── La dosis, por situación ────────────────────────────────── */

function Dosis({ datos }) {
  const [i, setI] = useState(0);
  const sit = datos.situaciones[i];
  return (
    <section className="mdz" id="m-dosis">
      <div className="wrap">
        <div>
          <h2>{datos.titulo}</h2>
          <p className="sb0">{datos.subtitulo}</p>
          <div className="rw" role="group" aria-label="Elegir la situación">
            {datos.situaciones.map((s, n) => (
              <button key={s.t} type="button" className={n === i ? 'on' : ''} aria-pressed={n === i} onClick={() => setI(n)}>{s.t}</button>
            ))}
          </div>
        </div>
        <div className="dp">
          <div className="cls c2" aria-live="polite">
            {sit.campos.map((c) => (
              <div key={c.l}>
                <small>{c.l}</small><b>{c.v}</b><span>{c.u}</span>
                <i><u style={{ width: c.w }} /></i>
              </div>
            ))}
          </div>
          <ul>
            {datos.avisos.map((a) => (
              <li key={a}><Icono d="M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0 M12 16v-4 M12 8h.01" />{a}</li>
            ))}
          </ul>
          <p className="fu">{datos.fuente}</p>
        </div>
      </div>
    </section>
  );
}

/* ── La técnica, paso a paso, con la cuenta del envase ──────── */

function Tecnica({ datos }) {
  const [abierto, setAbierto] = useState(0);
  const [porDia, setPorDia] = useState(datos.pasos.find((p) => p.calculadora)?.calculadora.inicial ?? 4);
  const calc = datos.pasos.find((p) => p.calculadora)?.calculadora;
  const dias = calc ? Math.max(1, Math.round(calc.inhalacionesPorEnvase / porDia)) : 0;
  const duracion = dias >= 30 ? `${Math.round(dias / 30)} ${Math.round(dias / 30) === 1 ? 'mes' : 'meses'}` : `${dias} días`;

  return (
    <section className="mw" id="m-tecnica">
      <div className="wrap">
        <div className="fo0">
          {datos.imagenes.map((im, n) => (
            <img key={im.src} src={im.src} alt={im.alt} className={n === Math.min(abierto, datos.imagenes.length - 1) ? 'on' : ''} width="560" height="560" />
          ))}
        </div>
        <div>
          <h2>{datos.titulo}</h2>
          <ol>
            {datos.pasos.map((p, n) => (
              <li key={p.t} className={n === abierto ? 'on' : ''}>
                <button type="button" aria-expanded={n === abierto} onClick={() => setAbierto(n)}>
                  <i>{p.n}</i>{p.t}
                </button>
                {n === abierto && (
                  <div>
                    <p>{p.d}</p>
                    {p.calculadora && (
                      <div className="ca0">
                        <label htmlFor="m-calc">{p.calculadora.etiqueta}: <b>{porDia}</b></label>
                        <div className="xr">
                          <i style={{ width: pct((porDia / p.calculadora.maximo) * 100) }} />
                          <input
                            id="m-calc" type="range" min="1" max={p.calculadora.maximo} step="1" value={porDia}
                            onChange={(e) => setPorDia(Number(e.target.value))}
                          />
                        </div>
                        <p>El envase se acaba en <b>{duracion}</b></p>
                      </div>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ── Dónde se nota ──────────────────────────────────────────── */

function Cuerpo({ datos }) {
  const [i, setI] = useState(0);
  const p = datos.puntos[i];
  return (
    <section className="mg0" id="m-seguridad">
      <div className="wrap">
        <div className="s0">
          <h2>{datos.titulo}</h2>
          <p className="sb0">{datos.subtitulo}</p>
          <div className="rw">
            {datos.puntos.map((x, n) => (
              <button key={x.t} type="button" className={n === i ? 'on' : ''} aria-pressed={n === i} onClick={() => setI(n)}>{x.t}</button>
            ))}
          </div>
        </div>
        <div className="cu1">
          <img src={datos.imagen} alt={datos.imagenAlt} width="420" height="700" />
          {datos.puntos.map((x, n) => (
            <button
              key={x.t} type="button" className={`xp0 ${n === i ? 'on' : ''}`}
              style={{ left: x.x, top: x.y }} aria-label={x.t} onClick={() => setI(n)}
            />
          ))}
        </div>
        <div className="s1">
          <div className="bd" aria-live="polite">
            <small>{p.k}</small><h3>{p.t}</h3><p>{p.d}</p>
          </div>
          <dl>
            <div><dt>Embarazo</dt><dd>{datos.embarazo}</dd></div>
            <div><dt>Lactancia</dt><dd>{datos.lactancia}</dd></div>
          </dl>
          <p className="fu">{datos.fuente}</p>
        </div>
      </div>
    </section>
  );
}

/* ── Interacciones ──────────────────────────────────────────── */

function Interacciones({ mono, datos }) {
  const [i, setI] = useState(0);
  const x = datos.lista[i];
  return (
    <section className="mi">
      <div className="wrap">
        <h2>{datos.titulo}</h2>
        <div className="ch" role="group" aria-label="Elegir otro medicamento">
          {datos.lista.map((o, n) => (
            <button key={o.t} type="button" className={n === i ? 'on' : ''} aria-pressed={n === i} onClick={() => setI(n)}>{o.t}</button>
          ))}
        </div>
        <div className="eq" aria-live="polite">
          <p className="a">{mono.nombre}</p>
          <span aria-hidden="true">+</span>
          <p className="b">{x.t}<small>{x.s}</small></p>
          <span aria-hidden="true">=</span>
          <p className={`c ${x.tono}`}>{x.e}<small>{x.q}</small></p>
        </div>
        <p className="fu">{datos.nota}</p>
      </div>
    </section>
  );
}

/* ── En el mostrador: Minnesota, casos y registro ───────────── */

function Mostrador({ datos }) {
  const [caso, setCaso] = useState(0);
  const [elegida, setElegida] = useState(null);
  const [hechos, setHechos] = useState(() => new Set());
  const [copiado, setCopiado] = useState(false);
  const c = datos.casos[caso];
  const acierto = elegida !== null && c.opciones[elegida].ok;

  const marcar = (t) => setHechos((prev) => {
    const s = new Set(prev);
    if (s.has(t)) s.delete(t); else s.add(t);
    return s;
  });

  const copiar = async () => {
    const texto = datos.entrevista.puntos.map((t) => `${hechos.has(t) ? '[x]' : '[ ]'} ${t}`).join('\n');
    try { await navigator.clipboard.writeText(texto); setCopiado(true); window.setTimeout(() => setCopiado(false), 2000); } catch { /* sin portapapeles */ }
  };

  return (
    <section className="ma" id="m-atencion">
      <div className="wrap">
        <h2>{datos.titulo}</h2>
        <p className="sb0">{datos.subtitulo}</p>
        <ol className="nd">
          {datos.minnesota.map((m) => (<li key={m.t}><b>{m.t}</b>{m.d}</li>))}
        </ol>
        <div className="gm">
          <div className="ga">
            <p className="pg0">Situación {caso + 1} de {datos.casos.length}</p>
            <h3>{c.q}</h3>
            <p>¿Qué tipo de problema es?</p>
            <div className="op">
              {c.opciones.map((o, n) => (
                <button
                  key={o.t} type="button"
                  className={elegida === n ? (o.ok ? 'ok' : 'ko') : ''}
                  onClick={() => setElegida(n)}
                >{o.t}</button>
              ))}
            </div>
            {acierto && (
              <div className="fb">
                <p><b>Correcto.</b> {c.explica}</p>
                {caso + 1 < datos.casos.length && (
                  <button className="bt w" type="button" onClick={() => { setCaso(caso + 1); setElegida(null); }}>
                    Siguiente situación<i><Icono d={FLECHA} /></i>
                  </button>
                )}
              </div>
            )}
            {elegida !== null && !acierto && <p className="ko">Todavía no. Vuelve a leer la situación.</p>}
          </div>
          <div className="xg">
            <h3>{datos.entrevista.titulo}</h3>
            <p>{datos.entrevista.subtitulo}</p>
            <ul>
              {datos.entrevista.puntos.map((t) => (
                <li key={t}>
                  <button type="button" role="checkbox" aria-checked={hechos.has(t)} className={hechos.has(t) ? 'on' : ''} onClick={() => marcar(t)}>
                    <i><Icono d={CHECK} /></i><span>{t}</span>
                  </button>
                </li>
              ))}
            </ul>
            <button className="bt s" type="button" onClick={copiar}>
              {copiado ? 'Copiado' : 'Copiar el registro'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── La ciencia, por pestañas ───────────────────────────────── */

function Ciencia({ datos, Estructura }) {
  const [tab, setTab] = useState(0);
  const [parte, setParte] = useState(0);
  const tabs = ['Estructura', 'Mecanismo', 'Farmacocinética', 'Evidencia', 'Regulatorio'];
  return (
    <section className="mx" id="m-ciencia">
      <div className="wrap">
        <div className="xh">
          <h2>{datos.titulo}</h2>
          <div className="tb0" role="tablist" aria-label="La ciencia del medicamento">
            {tabs.map((t, n) => (
              <button key={t} type="button" role="tab" aria-selected={n === tab} className={n === tab ? 'on' : ''} onClick={() => setTab(n)}>{t}</button>
            ))}
          </div>
        </div>
        <div className="xp">
          {tab === 0 && (
            <div className="mo0">
              <div>
                {Estructura ? <Estructura parte={parte} /> : null}
                <p>{datos.estructura.formula}</p>
              </div>
              <div className="mg1">
                {datos.estructura.partes.map((p, n) => (
                  <button key={p.t} type="button" className={n === parte ? 'on' : ''} aria-pressed={n === parte} onClick={() => setParte(n)}>
                    <b>{p.t}</b>{p.d}
                  </button>
                ))}
                <p className="fu">{datos.estructura.fuente}</p>
              </div>
            </div>
          )}
          {tab === 1 && (
            <div>
              <ol className="xc">{datos.mecanismo.pasos.map((p) => (<li key={p}>{p}</li>))}</ol>
              <p>{datos.mecanismo.texto}</p>
              <p className="fu">{datos.mecanismo.fuente}</p>
            </div>
          )}
          {tab === 2 && (
            <div>
              <dl className="kv">
                {datos.cinetica.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
              </dl>
            </div>
          )}
          {tab === 3 && (
            <div className="ev">
              <div>
                <h3>{datos.evidencia.titulo}</h3>
                <p>{datos.evidencia.texto}</p>
                {datos.evidencia.barras.map((b) => (
                  <div className="br" key={b.t}><span>{b.t}</span><i><u style={{ width: b.w }} /></i><b>{b.v}</b></div>
                ))}
              </div>
            </div>
          )}
          {tab === 4 && (
            <div>
              <dl className="kv">
                {datos.regulatorio.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
              </dl>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ── Autoevaluación y qué sigue ─────────────────────────────── */

function Practica({ prueba, sigue }) {
  const [elegida, setElegida] = useState(null);
  const ok = elegida !== null && prueba.opciones[elegida].ok;
  return (
    <section className="mp0" id="m-practica">
      <div className="wrap">
        <div className="qz">
          <h2>{prueba.titulo}</h2>
          <p className="qq">{prueba.pregunta}</p>
          <div>
            {prueba.opciones.map((o, n) => (
              <button
                key={o.t} type="button"
                className={elegida === n ? (o.ok ? 'ok' : 'ko') : ''}
                aria-pressed={elegida === n} onClick={() => setElegida(n)}
              ><i>{'ABC'[n]}</i>{o.t}</button>
            ))}
          </div>
          <p className="qr" aria-live="polite">{elegida === null ? '' : ok ? prueba.acierto : prueba.error}</p>
        </div>
        <div className="ap">
          <h2>{sigue.titulo}</h2>
          <ul className="cl0">
            {sigue.clases.map(([t, u]) => (
              <li key={u}><Link to={u}><Icono d={FLECHA} /><span>{t}</span></Link></li>
            ))}
          </ul>
          <Link className="cx" to={sigue.curso.url}>
            <span><b>{sigue.curso.titulo}</b>{sigue.curso.detalle}</span>
            <span className="ra"><Icono d={FLECHA} /></span>
          </Link>
          <p className="xk"><b>Casos clínicos</b>{sigue.casos.map(([t, u]) => (<Link key={u} to={u}>{t}</Link>))}</p>
          <p className="xk"><b>Para el paciente</b>{sigue.paciente.map(([t, u]) => (<Link key={u} to={u}>{t}</Link>))}</p>
        </div>
      </div>
    </section>
  );
}

/* ── La ficha entera ────────────────────────────────────────── */

export default function FichaInteractiva({ mono, datos, Estructura = null, referencias = null }) {
  if (!datos) return null;
  return (
    <div className="fi">
      <Escena mono={mono} datos={datos} />
      {datos.umbral && <Umbral datos={datos.umbral} />}
      {datos.dosis && <Dosis datos={datos.dosis} />}
      {datos.tecnica && <Tecnica datos={datos.tecnica} />}
      {datos.cuerpo && <Cuerpo datos={datos.cuerpo} />}
      {datos.interacciones && <Interacciones mono={mono} datos={datos.interacciones} />}
      {datos.mostrador && <Mostrador datos={datos.mostrador} />}
      {datos.ciencia && <Ciencia datos={datos.ciencia} Estructura={Estructura} />}
      {datos.prueba && datos.sigue && <Practica prueba={datos.prueba} sigue={datos.sigue} />}
      {referencias}
    </div>
  );
}
