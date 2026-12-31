/**
 * Experiencia de clase — la clase como un recorrido (diseño «Curso y
 * clase», diciembre de 2026).
 *
 * Dibuja el bloque «experiencia» (api/lib/experiencia.js) en el aula, en
 * la página pública de la clase y en la vista previa de autoría. Lectura
 * limpia primero; la interacción está donde ayuda a aprender:
 *
 *   · objetivos que se marcan;
 *   · mapa de ideas: se elige una rama y se ven las suyas;
 *   · pasos: se recorren uno a uno y se puede practicar el orden;
 *   · caso: se toma una decisión y se recibe la explicación;
 *   · pausas, ejemplo resuelto y práctica con pistas (piezas.jsx);
 *   · presentaciones que se deslizan, se abren aparte y se ven en
 *     pantalla completa (Presentacion.jsx);
 *   · repaso: tarjetas que se voltean.
 *
 * Solo aparece lo que la clase trae. Las figuras están en Figura.jsx y las
 * citas Vancouver en texto.jsx. Los estilos (c-*) en edvanta-clase.css.
 *
 * Nada de esto califica ni se envía al servidor: es práctica. `onAvance`
 * recibe lo hecho, para la pestaña «Actividades» de la clase.
 */
import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, RotateCcw, X } from 'lucide-react';
import { fileUrl } from '../../aula/api';
import Figura from './Figura';
import Presentacion from './Presentacion';
import Dialogo from './Dialogo';
import { Accion, Activacion, Decision, EjemploResuelto, Ilustracion, Pausa, Practica, Recurso } from './piezas';
import { Citas, Rico, volverAlTexto } from './texto';
import { anclaDeLectura } from './indice';
import '../../styles/edvanta-clase.css';
import './formato.css';

/** Un texto largo se lee mejor con letra de lectura que con letra de título. */
const largo = (t, tope) => (String(t || '').length > tope ? 'lg' : undefined);

// ── Objetivos ────────────────────────────────────────────────

function Objetivos({ items, onCambio }) {
  const [hechos, setHechos] = useState(() => new Set());
  useEffect(() => { onCambio?.(hechos.size); }, [hechos, onCambio]);
  const alternar = (i) => setHechos((s) => {
    const n = new Set(s);
    if (n.has(i)) n.delete(i); else n.add(i);
    return n;
  });
  return (
    <>
      <ol className="c-ob">
        {items.map((o, i) => (
          <li key={o}>
            <button type="button" role="checkbox" aria-checked={hechos.has(i)} className={hechos.has(i) ? 'on' : undefined} onClick={() => alternar(i)}>
              <i aria-hidden="true"><Check className="i" /></i>
              <em><Rico>{o}</Rico></em>
            </button>
          </li>
        ))}
      </ol>
      <p className="c-nt">Al final de la clase, marca los que sientes que ya dominas.</p>
    </>
  );
}

// ── Mapa de ideas ────────────────────────────────────────────

function MapaDeIdeas({ mapa, idBase }) {
  const [rama, setRama] = useState(0);
  const n = mapa.ramas.length;
  const y = ((rama + 0.5) / n) * 100;
  return (
    <div className="c-mp" style={{ '--a': `${Math.min(y, 50)}%`, '--b': `${100 - Math.max(y, 50)}%` }}>
      <b><Rico>{mapa.centro}</Rico></b>
      <div role="group" aria-label="Ramas del mapa">
        {mapa.ramas.map((r, i) => (
          <span key={r.titulo} className="c-rm">
            <button type="button" className={i === rama ? 'on' : undefined} aria-pressed={i === rama} aria-controls={`${idBase}-rama-${i}`} onClick={() => setRama(i)}>
              <Rico>{r.titulo}</Rico>
            </button>
          </span>
        ))}
      </div>
      <div className="c-nd" aria-live="polite">
        {mapa.ramas.map((r, i) => (
          <ul key={r.titulo} id={`${idBase}-rama-${i}`} hidden={i !== rama} aria-label={r.titulo}>
            {r.nodos.map((t, j) => <li key={j}><span><Rico>{t}</Rico></span></li>)}
          </ul>
        ))}
      </div>
    </div>
  );
}

// ── Pasos, con práctica de orden ─────────────────────────────

function barajar(n, semilla) {
  const orden = Array.from({ length: n }, (_, i) => i);
  let s = semilla;
  for (let i = n - 1; i > 0; i -= 1) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [orden[i], orden[j]] = [orden[j], orden[i]];
  }
  // Nunca empezar ya ordenado.
  return orden.every((v, i) => v === i) ? [...orden.slice(1), orden[0]] : orden;
}

function PracticarOrden({ pasos, onPracticado, onVolver }) {
  const [semilla, setSemilla] = useState(18);
  const desorden = useMemo(() => barajar(pasos.length, semilla), [pasos.length, semilla]);
  const [elegidos, setElegidos] = useState([]);
  const [revisado, setRevisado] = useState(false);
  const reiniciar = () => { setElegidos([]); setRevisado(false); setSemilla((s) => s + 11); };
  const aciertos = elegidos.filter((v, i) => v === i).length;
  const completo = elegidos.length === pasos.length;

  useEffect(() => {
    if (revisado && aciertos === pasos.length) onPracticado?.();
  }, [revisado, aciertos, pasos.length, onPracticado]);

  return (
    <div className="c-or">
      <p>Toca los pasos en el orden en que se ejecutan. Si te equivocas, deshaz el último.</p>
      <div className="c-or2">
        <ul aria-label="Pasos sin ordenar">
          {desorden.filter((i) => !elegidos.includes(i)).map((i) => (
            <li key={i}><button type="button" onClick={() => setElegidos((e) => [...e, i])}><Rico>{pasos[i].titulo}</Rico></button></li>
          ))}
          {completo && <li>Ya ubicaste todos los pasos.</li>}
        </ul>
        <ol aria-label="Tu orden">
          {elegidos.map((v, pos) => (
            <li key={v} className={revisado ? (v === pos ? 'ok' : 'no') : undefined}>
              <b>{pos + 1}</b>
              <span><Rico>{pasos[v].titulo}</Rico></span>
              {revisado && (v === pos ? <Check className="i" aria-label="en su lugar" /> : <small>va en el {v + 1}</small>)}
            </li>
          ))}
          {elegidos.length === 0 && <li className="va">Aquí se arma tu secuencia.</li>}
        </ol>
      </div>
      {revisado && (
        <p role="status" className="c-rt">
          {aciertos === pasos.length
            ? <><b>Secuencia correcta.</b> Este es el orden del proceso.</>
            : <><b>{aciertos} de {pasos.length} pasos en su lugar.</b> Vuelve a recorrer los pasos y fíjate en qué evidencia deja cada uno.</>}
        </p>
      )}
      <div className="c-ln">
        {revisado
          ? <button type="button" className="bt s" onClick={reiniciar}>Intentar otra vez<i aria-hidden="true"><RotateCcw className="i" /></i></button>
          : <button type="button" className="bt s" disabled={!completo} onClick={() => setRevisado(true)}>Revisar mi orden<i aria-hidden="true"><Check className="i" /></i></button>}
        {!revisado && elegidos.length > 0 && <button type="button" className="c-lk" onClick={() => setElegidos((e) => e.slice(0, -1))}>Deshacer</button>}
        <button type="button" className="c-lk" onClick={onVolver}>Volver a los pasos</button>
      </div>
    </div>
  );
}

function Proceso({ proceso, onPracticado }) {
  const pasos = proceso.pasos;
  const n = pasos.length;
  const [actual, setActual] = useState(0);
  const [practica, setPractica] = useState(false);
  // Hasta seis pasos van en una fila; más, en dos.
  const columnas = n <= 6 ? n : Math.ceil(n / 2);
  const ultimo = actual === n - 1;
  // En el celular los nombres largos no caben bajo su número: van en el panel.
  const estrecho = n > 5 || pasos.some((p) => p.titulo.split(/\s+/).some((t) => t.length > 11) || p.titulo.length > 24);
  return (
    <div className={`c-pr${estrecho ? ' c-angosto' : ''}`}>
      <ol style={{ '--n': columnas }}>
        {pasos.map((p, i) => (
          <li key={p.titulo} className={(i + 1) % columnas === 0 || i === n - 1 ? 'fin' : undefined}>
            <button
              type="button"
              className={i === actual ? 'on' : i < actual ? 'ok' : undefined}
              aria-current={i === actual ? 'step' : undefined}
              aria-label={`Paso ${i + 1}: ${p.titulo}`}
              onClick={() => { setPractica(false); setActual(i); }}
            >
              <b aria-hidden="true">{i + 1}</b>
              <em><Rico>{p.titulo}</Rico></em>
            </button>
          </li>
        ))}
      </ol>
      {practica ? (
        <PracticarOrden pasos={pasos} onPracticado={onPracticado} onVolver={() => setPractica(false)} />
      ) : (
        <div aria-live="polite">
          {pasos.map((p, i) => (
            <div key={p.titulo} hidden={i !== actual}>
              <b className="c-pt"><Rico>{p.titulo}</Rico></b>
              <p className={largo(p.detalle, 80)}><Rico>{p.detalle}</Rico></p>
              {p.evidencia && <small>Evidencia: <Rico>{p.evidencia}</Rico></small>}
            </div>
          ))}
          <div className="c-ln">
            <button type="button" className="bt s" onClick={() => setActual(ultimo ? 0 : actual + 1)}>
              {ultimo ? 'Volver al primero' : 'Siguiente paso'}
              <i aria-hidden="true">{ultimo ? <RotateCcw className="i" /> : <ArrowRight className="i" />}</i>
            </button>
            {n > 2 && <button type="button" className="c-lk" onClick={() => setPractica(true)}>Practicar el orden</button>}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Tarjetas de repaso ───────────────────────────────────────

function Tarjetas({ items, onCambio }) {
  const [abiertas, setAbiertas] = useState(() => new Set());
  const [vistas, setVistas] = useState(() => new Set());
  useEffect(() => { onCambio?.(vistas.size); }, [vistas, onCambio]);
  const voltear = (i) => {
    setAbiertas((v) => { const n = new Set(v); if (n.has(i)) n.delete(i); else n.add(i); return n; });
    setVistas((v) => (v.has(i) ? v : new Set(v).add(i)));
  };
  return (
    <div className="c-fl" style={{ '--n': items.length === 1 ? 1 : items.length % 3 === 0 || items.length > 4 ? 3 : 2 }}>
      {items.map((c, i) => {
        const abierta = abiertas.has(i);
        return (
          <button key={c.pregunta} type="button" className={abierta ? 'on' : undefined} aria-pressed={abierta} onClick={() => voltear(i)}>
            <em hidden={abierta} className={largo(c.pregunta, 75)}><Rico>{c.pregunta}</Rico></em>
            <em hidden={!abierta} className={largo(c.respuesta, 60)}><Rico>{c.respuesta}</Rico></em>
            <small>{abierta ? 'Ver la pregunta' : 'Voltear'}</small>
          </button>
        );
      })}
    </div>
  );
}

// ── La clase completa ────────────────────────────────────────

const dominio = (url) => { try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return 'Ver la fuente'; } };

function MaterialEnLectura({ dato: a, permitirDescarga }) {
  if (a.tipo === 'pausa') return (
    <aside className="my-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-slate-900">
      <strong>Haz una pausa</strong><p><Rico>{a.titulo}</Rico></p>
      <details><summary className="cursor-pointer font-semibold">Ver explicación</summary><p><Rico>{a.respuesta}</Rico></p></details>
    </aside>
  );
  const drive = a.tipo === 'drive';
  const enlace = drive ? a.url : a.fileId ? fileUrl(a.fileId) : '';
  const pagina = a.tipo === 'pdf' ? `#page=${a.pagina}` : '';
  return (
    <figure className="my-6 overflow-hidden rounded-xl border border-[var(--aula-border)] p-4">
      <strong className="mb-3 block"><Rico>{a.titulo}</Rico></strong>
      {a.tipo === 'tabla' && (
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={a.titulo}>
          <table className="w-full border-collapse text-left text-sm">
            <thead><tr>{a.filas[0].map((v, j) => <th className="border bg-slate-100 p-3 text-slate-900" scope="col" key={j}>{v}</th>)}</tr></thead>
            <tbody>{a.filas.slice(1).map((f, i) => <tr key={i}>{f.map((v, j) => <td className="border p-3" key={j}><Rico>{v}</Rico></td>)}</tr>)}</tbody>
          </table>
        </div>
      )}
      {a.tipo === 'imagen' && <a href={enlace} target="_blank" rel="noopener noreferrer" aria-label={`Ampliar ${a.titulo}`}>
        <img src={enlace} alt={a.alt} loading="lazy" className="mx-auto h-auto max-w-full rounded-lg" />
      </a>}
      {a.tipo === 'pdf' && <details className="my-2">
        <summary className="cursor-pointer font-semibold">Vista previa · Página {a.pagina}</summary>
        <iframe title={a.titulo} loading="lazy" src={enlace + pagina} className="mt-3 w-full rounded border" style={{ height: 'min(65vh, 620px)' }} />
      </details>}
      {drive && /^https:\/\/drive\.google\.com\/file\/d\/[\w-]+\/(?:view|preview)(?:[?#]|$)/.test(enlace) && (
        <iframe title={`Vista previa · ${a.titulo}`} loading="lazy" referrerPolicy="no-referrer"
          src={enlace.replace(/\/view(?=[?#]|$)/, '/preview')}
          className="mt-3 w-full rounded-lg border" style={{ height: 'clamp(340px, 65vh, 690px)' }} />
      )}
      <figcaption className="mt-3 text-sm"><Rico>{a.fuente}</Rico></figcaption>
      {enlace && <div className="mt-3 flex flex-wrap gap-5 text-sm font-semibold">
        <a href={enlace + pagina} target="_blank" rel="noopener noreferrer" className="underline">
          {drive ? 'Abrir en Drive para ampliar o descargar' : a.tipo === 'pdf' ? 'Abrir PDF' : 'Ampliar imagen'}
        </a>
        {permitirDescarga && !drive && <a className="underline" href={fileUrl(a.fileId, { download: true })}>Descargar</a>}
      </div>}
    </figure>
  );
}

// Elementos conocidos de ProseMirror. El texto sigue pasando por Rico para las citas.
export function DocumentoEnLectura({ documento, seccion, permitirDescarga }) {
  const etiquetas = { heading: 'h3', blockquote: 'blockquote', orderedList: 'ol', bulletList: 'ul', listItem: 'li', paragraph: 'p' };
  const estilos = { bold: 'strong', italic: 'em', underline: 'u', strike: 's' };
  function render(n, key, voz) {
    if (n.type === 'material') return <MaterialEnLectura key={key} dato={n.attrs} permitirDescarga={permitirDescarga} />;
    if (n.type === 'hardBreak') return <br key={key} />;
    if (n.type === 'text') {
      const parte = (n.marks || []).reduce((contenido, marca) => {
        if (marca.type === 'link' && /^https?:\/\//i.test(marca.attrs?.href)) {
          return <a href={marca.attrs.href} target="_blank" rel="noopener noreferrer" className="underline">{contenido}</a>;
        }
        const Tipo = estilos[marca.type];
        return Tipo ? <Tipo>{contenido}</Tipo> : contenido;
      }, <Rico>{n.text}</Rico>);
      return <span key={key}>{parte}</span>;
    }
    const Tag = etiquetas[n.type];
    if (!Tag) return null;
    return <Tag key={key} data-voz={voz} start={n.type === 'orderedList' ? n.attrs?.start : undefined}>
      {(n.content || []).map((v, k) => render(v, k))}
    </Tag>;
  }
  let posicion = 0;
  const tieneTexto = n => Boolean(n.text?.trim() || n.content?.some(tieneTexto));
  return documento.content.map((n, k) => render(n, k, tieneTexto(n) ? `s${seccion}.${posicion++}` : undefined));
}

export default function ExperienciaDeClase({ data, permitirDescarga = false, modoAutoria = false, idBase = 'exp', onAvance = null }) {
  const d = data || {};
  const [avance, setAvance] = useState({ objetivos: 0, tarjetas: 0, caso: false, practica: false, orden: false });
  const marcar = useMemo(() => {
    const poner = (k, v) => setAvance((a) => (a[k] === v ? a : { ...a, [k]: v }));
    return {
      objetivos: (n) => poner('objetivos', n),
      tarjetas: (n) => poner('tarjetas', n),
      caso: () => poner('caso', true),
      practica: () => poner('practica', true),
      orden: () => poner('orden', true),
    };
  }, []);
  useEffect(() => { onAvance?.(avance); }, [avance, onAvance]);
  const citas = useMemo(() => ({ idBase, vancouver: d.estiloCitas === 'vancouver' }), [idBase, d.estiloCitas]);

  if (!d.gancho) return null;
  const { vancouver } = citas;
  const ancla = (s) => `${idBase}-${s}`;
  const titulo = (s) => `${ancla(s)}-t`;
  // Las figuras se numeran en el orden en que se leen; los recuadros clave no llevan número.
  const figuras = d.secciones.flatMap((_, i) => (d.figuras || []).filter((f) => f.despuesDe === i + 1));
  const numeradas = figuras.filter((f) => f.tipo !== 'clave');
  const imagenesDe = (n) => (d.ilustraciones || []).filter((m) => m.despuesDe === n).map((m) => <div key={m.src} data-voz={n ? `i${d.ilustraciones.indexOf(m)}` : undefined}><Ilustracion imagen={m} /></div>);
  const accionesDe = (n) => (d.acciones || []).filter((a) => a.despuesDe === n).map((a) => <Accion key={a.ruta + a.titulo} accion={a} />);
  const imagenesPorRuta = Object.fromEntries((d.ilustraciones || []).map((m) => [m.src, m]));
  const fuentesPorNumero = Object.fromEntries((d.referencias || []).map((r, i) => [i + 1, r]));
  const presentacionesDe = (n) => (d.presentaciones || []).filter((p) => p.despuesDe === n).map((p) => (
    <Presentacion key={p.titulo} presentacion={p} imagenes={imagenesPorRuta} figuras={d.figuras} mapa={d.mapa} referencias={fuentesPorNumero} idBase={idBase} />
  ));
  const dialogosDe = (n) => (d.dialogos || []).filter((g) => g.despuesDe === n).map((g) => <Dialogo key={g.titulo} dialogo={g} />);

  const situacion = (
    <section id={ancla('situacion')} aria-labelledby={titulo('situacion')}>
      {d.bienvenida && <p className="c-abre">Empecemos</p>}
      <h2 id={titulo('situacion')}><Rico>{d.gancho.titulo}</Rico></h2>
      <p className="lead" data-voz="situacion"><Rico>{d.gancho.texto}</Rico></p>
      {!d.bienvenida && imagenesDe(0)}
    </section>
  );
  const antes = d.activacion?.length > 0 && (
    <section id={ancla('antes')} aria-labelledby={titulo('antes')}>
      <h2 id={titulo('antes')}>Antes de {d.bienvenida ? 'seguir' : 'empezar'}, ¿qué responderías hoy?</h2>
      <Activacion preguntas={d.activacion} />
    </section>
  );
  const mapa = d.mapa && (
    <section id={ancla('mapa')} aria-labelledby={titulo('mapa')}>
      <h2 id={titulo('mapa')}>Cómo se conectan las ideas</h2>
      <MapaDeIdeas mapa={d.mapa} idBase={idBase} />
    </section>
  );

  return (
    <Citas.Provider value={citas}>
      <div className="pg c-ex" data-sin-revelado>
        {/* Bienvenida → Objetivo → Empecemos. Las clases anteriores abren con la situación. */}
        {d.bienvenida ? (
          <>
            <section id={ancla('bienvenida')} aria-labelledby={titulo('bienvenida')}>
              <h2 id={titulo('bienvenida')}>{d.bienvenida.titulo || 'Bienvenida al curso'}</h2>
              <p className="lead" data-voz="bienvenida"><Rico>{d.bienvenida.texto}</Rico></p>
              {imagenesDe(0)}
            </section>
            <section id={ancla('objetivos')} aria-labelledby={titulo('objetivos')}>
              <h2 id={titulo('objetivos')}>Objetivo</h2>
              {d.objetivo && <p className="lead" data-voz="objetivo"><Rico>{d.objetivo}</Rico></p>}
              <div data-voz="objetivos">
                <h3 className="c-sub">Al terminar podrás</h3>
                <Objetivos items={d.objetivos} onCambio={marcar.objetivos} />
              </div>
            </section>
            {situacion}
            {antes}
          </>
        ) : (
          <>
            {situacion}
            {antes}
            {d.objetivos?.length > 0 && (
              <section id={ancla('objetivos')} data-voz="objetivos" aria-labelledby={titulo('objetivos')}>
                <h2 id={titulo('objetivos')}>Al terminar podrás</h2>
                <Objetivos items={d.objetivos} onCambio={marcar.objetivos} />
              </section>
            )}
          </>
        )}
        {presentacionesDe(0)}
        {dialogosDe(0)}

        {d.conceptos?.length > 0 && (
          <section id={ancla('conceptos')} aria-labelledby={titulo('conceptos')}>
            <h2 id={titulo('conceptos')}>Conceptos clave</h2>
            <dl className="c-dl">
              {d.conceptos.map((c) => (
                <div key={c.termino}>
                  <dt className={largo(c.termino, 24)}><Rico>{c.termino}</Rico></dt>
                  <dd><Rico>{c.definicion}</Rico></dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {!d.bienvenida && mapa}

        {d.secciones.map((s, i) => (
          <section key={s.titulo} id={anclaDeLectura(idBase, i)} aria-labelledby={`${anclaDeLectura(idBase, i)}-t`}>
            <h2 id={`${anclaDeLectura(idBase, i)}-t`}><Rico>{s.titulo}</Rico></h2>
            {s.documento
              ? <DocumentoEnLectura documento={s.documento} seccion={i + 1} permitirDescarga={permitirDescarga} />
              : s.parrafos.map((p, j) => <p key={j} data-voz={`s${i + 1}.${j}`}><Rico>{p}</Rico></p>)}
            {imagenesDe(i + 1)}
            {figuras.filter((f) => f.despuesDe === i + 1).map((f) => <div key={f.titulo} data-voz={`f${d.figuras.indexOf(f)}`}><Figura figura={f} numero={numeradas.indexOf(f) + 1} /></div>)}
            {presentacionesDe(i + 1)}
            {dialogosDe(i + 1)}
            {(d.pausas || []).filter((p) => p.despuesDe === i + 1).map((p) => <Pausa key={p.pregunta} pausa={p} />)}
            {accionesDe(i + 1)}
          </section>
        ))}

        {d.ejemploResuelto && (
          <section id={ancla('ejemplo')} aria-labelledby={titulo('ejemplo')}>
            <h2 id={titulo('ejemplo')}>Ejemplo resuelto: <Rico>{d.ejemploResuelto.titulo}</Rico></h2>
            <EjemploResuelto ejemplo={d.ejemploResuelto} />
          </section>
        )}

        {d.practica && (
          <section id={ancla('practica')} aria-labelledby={titulo('practica')}>
            <h2 id={titulo('practica')}>Ahora tú: <Rico>{d.practica.titulo}</Rico></h2>
            <Practica practica={d.practica} onResuelta={marcar.practica} />
          </section>
        )}

        {d.proceso && (
          <section id={ancla('proceso')} aria-labelledby={titulo('proceso')}>
            <h2 id={titulo('proceso')}><Rico>{d.proceso.titulo}</Rico></h2>
            {d.proceso.intro && <p className="c-in"><Rico>{d.proceso.intro}</Rico></p>}
            <Proceso proceso={d.proceso} onPracticado={marcar.orden} />
          </section>
        )}

        {d.recursos?.length > 0 && (
          <section id={ancla('recursos')} aria-labelledby={titulo('recursos')}>
            <h2 id={titulo('recursos')}>Formatos para tu trabajo</h2>
            {d.recursos.map((r) => <Recurso key={r.archivo} recurso={r} />)}
          </section>
        )}

        {d.caso && (
          <section id={ancla('caso')} aria-labelledby={titulo('caso')}>
            <div className="c-cs">
              <small>Caso para decidir</small>
              <h2 id={titulo('caso')}><Rico>{d.caso.titulo}</Rico></h2>
              <p><Rico>{d.caso.contexto}</Rico></p>
              <p><b><Rico>{d.caso.pregunta}</Rico></b></p>
              <Decision item={d.caso} onRespondido={marcar.caso} />
            </div>
          </section>
        )}

        {d.errores?.length > 0 && (
          <section id={ancla('errores')} aria-labelledby={titulo('errores')}>
            <h2 id={titulo('errores')}>Errores frecuentes y cómo evitarlos</h2>
            <ul className="c-er">
              {d.errores.map((e) => (
                <li key={e.error}>
                  <b className={largo(e.error, 46)}><i aria-hidden="true"><X className="i" /></i><span><span className="sr-only">Error: </span><Rico>{e.error}</Rico></span></b>
                  <p><span className="sr-only">Cómo se corrige: </span><Rico>{e.correccion}</Rico></p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {d.comprueba?.length > 0 && (
          <section id={ancla('repaso')} aria-labelledby={titulo('repaso')}>
            <h2 id={titulo('repaso')}>Comprueba lo que aprendiste</h2>
            <p>Piensa la respuesta antes de voltear la tarjeta. No califica.</p>
            <Tarjetas items={d.comprueba} onCambio={marcar.tarjetas} />
          </section>
        )}

        {d.bienvenida && mapa}

        {presentacionesDe(null)}
        {dialogosDe(null)}

        <section id={ancla('resumen')} aria-labelledby={titulo('resumen')}>
          {d.resumen?.length > 0 && (
            <>
              <h2 id={titulo('resumen')}>En resumen</h2>
              <ul className="c-rs" data-voz="resumen">{d.resumen.map((r, i) => <li key={i} className={largo(r, 62)}><Rico>{r}</Rico></li>)}</ul>
            </>
          )}
          {accionesDe(null)}
          {d.referencias?.length > 0 && (
            <div className="exp-referencias">
              <details open>
                <summary><h3 id={titulo('referencias')}>Referencias</h3></summary>
                <ol className="c-rf">
                  {d.referencias.map((r, i) => (
                    <li key={r.cita} id={`${idBase}-ref-${i + 1}`} tabIndex={-1}>
                      <Rico>{r.cita}</Rico>{' '}
                      {r.url && <a href={r.url} target="_blank" rel="noopener noreferrer">{dominio(r.url)}</a>}
                      {vancouver && <button type="button" className="exp-referencias__volver" onClick={() => volverAlTexto(idBase, i + 1)} aria-label={`Volver al texto donde se cita la referencia ${i + 1}`}>Volver al texto</button>}
                    </li>
                  ))}
                </ol>
              </details>
            </div>
          )}
        </section>

        {/* Sugerencias de imagen: solo en autoría */}
        {modoAutoria && d.imagenes?.length > 0 && (
          <section aria-label="Sugerencias de imagen para autoría">
            <h3>Sugerencias de imagen (solo autoría, no se publican)</h3>
            <ul className="c-im">
              {d.imagenes.map((m) => (
                <li key={m.descripcion}>
                  <b>{m.ubicacion}</b>
                  <p>{m.descripcion}</p>
                  <p>Texto alternativo: {m.alt}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </Citas.Provider>
  );
}
