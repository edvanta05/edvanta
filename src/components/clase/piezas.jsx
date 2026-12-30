/**
 * Piezas de la página de clase (diseño «Curso y clase», diciembre de 2026).
 *
 * Las comparten la clase abierta (pages/ClasePublica.jsx) y el reproductor
 * del aula (aula/player/CoursePlayer.jsx): barra, escenario con su panel,
 * título, índice «En esta clase», certificado y paso a la clase siguiente.
 * No piden datos: cada página les pasa los suyos.
 *
 * Van dentro de un contenedor .c-raiz; estilos en styles/edvanta-clase.css.
 */
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Lock, Play, Plus, X } from 'lucide-react';
import { useDialogoModal } from '../../hooks/useDialogoModal';
import '../../styles/edvanta-curso.css';
import '../../styles/edvanta-clase.css';

/** «8 min», «1 h 17 min». */
export function enMinutos(minutos) {
  const m = Number(minutos) || 0;
  if (m <= 0) return '';
  if (m < 60) return `${m} min`;
  return m % 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m / 60} h`;
}

const cuantosMinutos = (m) => (Number(m) < 60 ? `${m} ${Number(m) === 1 ? 'minuto' : 'minutos'}` : enMinutos(m));

/** Una unidad sin el «Unidad N.» que algunos cursos traen en el título. */
const sinNumero = (t = '') => String(t).replace(/^\s*unidad\s+\d+\s*[.:·\-–—]\s*/i, '').trim() || String(t);

// ── Barra de arriba ──────────────────────────────────────────

/**
 * `avance`: { hechas, total }. `enlaces`: [{ to, texto }]. `children`: el botón.
 * `saltar`: el texto del enlace para saltar al contenido (#clase).
 */
export function BarraDeClase({ volver, avance = null, enlaces = [], saltar = 'Ir a la clase', children }) {
  return (
    <header className="c-tp">
      <a className="c-sa" href="#clase">{saltar}</a>
      <div className="c-w">
        <Link className="logo" to="/" aria-label="Edvanta, ir al inicio"><img src="/img/logo-edvanta.svg" alt="" width="104" height="56" /></Link>
        <Link className="c-bk" to={volver.to} aria-label={`Volver a ${volver.label}`} title={volver.label}><ArrowLeft className="i" aria-hidden="true" /><span>{volver.label}</span></Link>
        {avance && avance.total > 0 && (
          <div className="c-av">
            <span>{avance.hechas} de {avance.total} {avance.total === 1 ? 'clase' : 'clases'}</span>
            <i aria-hidden="true"><b style={{ width: `${(avance.hechas / avance.total) * 100}%` }} /></i>
          </div>
        )}
        {enlaces.length > 0 && <nav className="c-hx" aria-label="Del curso">{enlaces.map((e) => <Link key={e.to} to={e.to}>{e.texto}</Link>)}</nav>}
        {children}
      </div>
    </header>
  );
}

// ── Escenario ────────────────────────────────────────────────

/** Video de YouTube todavía sin cargar: su imagen, y el reproductor al tocarla. */
export function PosterDeVideo({ videoId, titulo, canal, onReproducir }) {
  // hq720 es la imagen grande; los videos viejos solo tienen hqdefault.
  const [calidad, setCalidad] = useState('hq720');
  useEffect(() => { setCalidad('hq720'); }, [videoId]);
  return (
    <button type="button" className="c-po" onClick={() => { window.dispatchEvent(new Event('edvanta:video')); onReproducir(); }} aria-label={`Reproducir el video: ${titulo}`}>
      {calidad
        ? <img src={`https://i.ytimg.com/vi/${videoId}/${calidad}.jpg`} alt="" width="1280" height="720" decoding="async" onError={() => setCalidad((c) => (c === 'hq720' ? 'hqdefault' : null))} />
        : <span className="c-si" />}
      <span className="k-pl"><Play className="i" aria-hidden="true" /></span>
      <b>{titulo}<small>{canal ? `${canal} en YouTube` : 'En YouTube'}</small></b>
    </button>
  );
}

/** Sin video: la portada del curso, sin botón de reproducir. Sin portada, su nombre. */
/** Lleva al video de la clase y lo empieza: solo se llama desde un botón. */
export function irAlVideo() {
  window.scrollTo({ top: 0, behavior: 'instant' });
  requestAnimationFrame(() => {
    const propio = document.querySelector('.c-st video');
    if (propio) propio.play(); else document.querySelector('.c-st .c-po')?.click();
  });
}

export function PortadaDeClase({ portada, curso }) {
  const [falla, setFalla] = useState(false);
  useEffect(() => { setFalla(false); }, [portada]);
  return (
    <figure className="c-vd">
      {portada && !falla
        ? <img src={portada} alt="" width="1280" height="720" onError={() => setFalla(true)} />
        : <div className="c-si"><b>{curso}</b></div>}
    </figure>
  );
}

export function Escenario({ children, panel }) {
  return (
    <section className="c-st" aria-label="Video y panel de estudio">
      <div className="c-w c-g">
        <div>{children}</div>
        {panel}
      </div>
    </section>
  );
}

// ── Panel de estudio ─────────────────────────────────────────

const PESTANAS = [['contenido', 'Contenido'], ['actividades', 'Actividades'], ['apuntes', 'Apuntes']];

/**
 * `clave` identifica la clase: al cambiar, el temario se acomoda para que
 * la clase actual quede a la vista. `apuntes` se monta solo al abrir su
 * pestaña, para no pedir los de cada clase que alguien apenas hojea.
 */
export function PanelDeEstudio({ clave, visitante = false, contenido, actividades, apuntes }) {
  const [pestana, setPestana] = useState('contenido');
  const cuerpo = useRef(null);
  const id = useId();
  useEffect(() => {
    const caja = cuerpo.current;
    const actual = caja?.querySelector('[aria-current="page"]');
    if (!caja || !actual || pestana !== 'contenido') return;
    const dy = actual.getBoundingClientRect().top - caja.getBoundingClientRect().top;
    if (dy + actual.offsetHeight > caja.clientHeight) caja.scrollTop += dy - caja.clientHeight / 2;
  }, [clave, pestana]);
  return (
    <aside className="c-pn" aria-label="Panel de estudio">
      <div className="c-tb" role="group" aria-label="Panel de estudio">
        {PESTANAS.map(([k, nombre]) => (
          <button key={k} type="button" className={pestana === k ? 'on' : undefined} aria-pressed={pestana === k} aria-controls={`${id}-${k}`} onClick={() => setPestana(k)}>{nombre}</button>
        ))}
      </div>
      <div id={`${id}-contenido`} ref={cuerpo} className={`c-bd c-tm${visitante ? ' vi' : ''}`} hidden={pestana !== 'contenido'}>{contenido}</div>
      <div id={`${id}-actividades`} className="c-bd c-ac" hidden={pestana !== 'actividades'}>{actividades}</div>
      <div id={`${id}-apuntes`} className="c-bd c-no" hidden={pestana !== 'apuntes'}>{pestana === 'apuntes' && apuntes}</div>
    </aside>
  );
}

/**
 * El temario del panel.
 * unidades: [{ clave, numero, titulo, etiqueta, actual, extra, clases }]
 * clases:   [{ clave, ruta, numero, titulo, nota, minutos, estado, actual, motivo }]
 * estado:   'completado' | 'en_progreso' | 'pendiente' | 'bloqueado'
 */
export function Temario({ unidades }) {
  return (
    <nav aria-label="Clases del curso">
      {unidades.map((u) => (
        <details key={u.clave} open={u.actual || undefined}>
          <summary>
            <span>
              {u.numero && <small>Unidad {u.numero}{u.etiqueta && <span className="pago">{u.etiqueta}</span>}</small>}
              {sinNumero(u.titulo)}
            </span>
            <ChevronDown className="i" aria-hidden="true" />
          </summary>
          <ol>{u.clases.map((c) => <li key={c.clave}><FilaDeClase c={c} /></li>)}</ol>
          {u.extra}
        </details>
      ))}
    </nav>
  );
}

function FilaDeClase({ c }) {
  const hecha = c.estado === 'completado';
  const cerrada = c.estado === 'bloqueado';
  const interior = (
    <>
      <i aria-hidden="true">
        {c.actual ? <Play className="i" /> : cerrada ? <Lock className="i" /> : hecha ? <Check className="i" /> : c.numero}
      </i>
      <span>
        {c.titulo}
        {(c.nota || (cerrada && c.motivo)) && <small>{cerrada ? c.motivo || 'Bloqueada' : c.nota}</small>}
        {hecha && <span className="sr-only"> (completada)</span>}
        {cerrada && <span className="sr-only"> (bloqueada)</span>}
      </span>
      {Number(c.minutos) > 0 && <time dateTime={`PT${c.minutos}M`}>{enMinutos(c.minutos)}</time>}
    </>
  );
  if (cerrada) return <span className="blq">{interior}</span>;
  return <Link to={c.ruta} className={c.actual ? 'on' : hecha ? 'ok' : undefined} aria-current={c.actual ? 'page' : undefined}>{interior}</Link>;
}

/** Pestaña «Actividades»: lo que se hace leyendo la clase y, si hay, lo del curso. */
export function Actividades({ items = [], titulo = 'Del curso', recursos = [] }) {
  return (
    <>
      <p>{items.length ? 'Se completan mientras lees la clase.' : 'Esta clase no trae actividades para marcar.'}</p>
      {items.length > 0 && (
        <ul>
          {items.map((a) => (
            <li key={a.id}>
              <a href={`#${a.id}`} className={a.hecha ? 'ok' : undefined}>
                <i aria-hidden="true"><Check className="i" /></i>
                <span><b>{a.titulo}</b><small>{a.estado}</small></span>
              </a>
            </li>
          ))}
        </ul>
      )}
      {recursos.length > 0 && (
        <>
          <h3>{titulo}</h3>
          <ul>
            {recursos.map((r) => (
              <li key={r.clave}>
                <Link to={r.ruta} className={r.hecha ? 'ok' : undefined}>
                  <i aria-hidden="true"><Check className="i" /></i>
                  <span><b>{r.titulo}</b>{r.estado && <small>{r.estado}</small>}</span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

/** Apuntes guardados en este navegador, para quien estudia sin cuenta. */
export function ApuntesLocales({ clave, children }) {
  const llave = `edvanta-apunte-${clave}`;
  const [texto, setTexto] = useState('');
  const [aviso, setAviso] = useState(null);
  const id = useId();
  useEffect(() => {
    try { setTexto(window.localStorage.getItem(llave) || ''); } catch { setTexto(''); }
    setAviso(null);
  }, [llave]);
  const guardar = (valor) => {
    try {
      if (valor.trim()) window.localStorage.setItem(llave, valor); else window.localStorage.removeItem(llave);
      return true;
    } catch { return false; }
  };
  return (
    <>
      <label htmlFor={id}>Tus apuntes de esta clase</label>
      <textarea id={id} rows="6" placeholder="Escribe un apunte de esta clase" value={texto} onChange={(e) => { setTexto(e.target.value); setAviso(guardar(e.target.value) ? null : 'mal'); }} />
      <button type="button" className="bt s" onClick={() => setAviso(guardar(texto) ? 'ok' : 'mal')}>Guardar apunte<i aria-hidden="true"><Plus className="i" /></i></button>
      <span role="status" className={`st${aviso === 'mal' ? ' mal' : ''}`}>{aviso === 'ok' ? 'Guardado' : aviso === 'mal' ? 'Este navegador no deja guardar.' : ''}</span>
      <p className="va">{children}</p>
    </>
  );
}

// ── Título de la clase ───────────────────────────────────────

/**
 * `marca`: { hecha, texto, onClick, inactiva, ocupada } del botón de
 * completar, o null si no va. `aviso` es lo que se dice debajo.
 */
export function TituloDeClase({ sobre, titulo, subtitulo, datos = [], marca, aviso, avisoMal = false, siguiente }) {
  return (
    <section className="c-ti" aria-labelledby="titulo-de-clase">
      <div className="c-w">
        <div>
          <p>{sobre}</p>
          <h1 id="titulo-de-clase">{titulo}</h1>
          {subtitulo && <p className="c-sub">{subtitulo}</p>}
          <ul>{datos.filter(Boolean).map((d, i) => <li key={i}>{d}</li>)}</ul>
        </div>
        <div className="c-bs">
          {marca && (
            <button
              type="button"
              className={`c-ok${marca.hecha ? ' on' : ''}`}
              aria-pressed={Boolean(marca.hecha)}
              aria-disabled={marca.inactiva || marca.ocupada || undefined}
              onClick={() => { if (!marca.inactiva && !marca.ocupada) marca.onClick?.(); }}
            >
              <i aria-hidden="true"><Check className="i" /></i>
              <span>{marca.texto || (marca.hecha ? 'Clase completada' : 'Marcar como completada')}</span>
            </button>
          )}
          {siguiente && <Link to={siguiente.ruta} rel="next" className="bt p">Clase siguiente<i aria-hidden="true"><ArrowRight className="i" /></i></Link>}
          <div role={avisoMal ? 'alert' : undefined}>{aviso && <p className={`c-av2${avisoMal ? ' mal' : ''}`}>{aviso}</p>}</div>
        </div>
      </div>
    </section>
  );
}

// ── «En esta clase» ──────────────────────────────────────────

const LLAVE_TEXTO = 'edvanta-clase-texto';

/** Tamaño de la letra de las clases. Se recuerda en este navegador. */
export function useTamanoDelTexto() {
  const [grande, setGrande] = useState(() => {
    try { return window.localStorage.getItem(LLAVE_TEXTO) === 'grande'; } catch { return false; }
  });
  const cambiar = useCallback((v) => {
    setGrande(v);
    try { window.localStorage.setItem(LLAVE_TEXTO, v ? 'grande' : 'normal'); } catch { /* sin almacenamiento */ }
  }, []);
  return [grande, cambiar];
}

/** Índice de la clase: marca la sección que se está leyendo. */
export function EnEstaClase({ secciones, grande, onTamano }) {
  const [activa, setActiva] = useState(null);
  const lista = useRef(null);
  const llave = secciones.map((s) => s.id).join('|');

  useEffect(() => {
    const ids = llave ? llave.split('|') : [];
    let cuadro = 0;
    const medir = () => {
      cuadro = 0;
      const tope = window.innerHeight * 0.32;
      let ultima = ids[0] || null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= tope) ultima = id; else break;
      }
      setActiva(ultima);
    };
    const pedir = () => { if (!cuadro) cuadro = requestAnimationFrame(medir); };
    pedir();
    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir);
    return () => {
      window.removeEventListener('scroll', pedir);
      window.removeEventListener('resize', pedir);
      if (cuadro) cancelAnimationFrame(cuadro);
    };
  }, [llave]);

  // En tableta y celular el índice es una fila: la sección actual queda a la vista.
  useEffect(() => {
    const ol = lista.current;
    const el = ol?.querySelector('[aria-current]');
    if (!el || ol.scrollWidth <= ol.clientWidth) return;
    ol.scrollLeft = el.offsetLeft - (ol.clientWidth - el.offsetWidth) / 2;
  }, [activa]);

  if (!secciones.length) return <div className="pg c-ra" />;
  return (
    <nav className="pg c-ra" aria-label="En esta clase">
      <div>
        <b>En esta clase</b>
        <ol ref={lista}>
          {secciones.map((s) => <li key={s.id}><a href={`#${s.id}`} aria-current={activa === s.id ? 'location' : undefined}>{s.nombre}</a></li>)}
        </ol>
        <div className="c-sz" role="group" aria-label="Tamaño del texto">
          <button type="button" aria-pressed={!grande} aria-label="Texto normal" onClick={() => onTamano(false)}>A</button>
          <button type="button" aria-pressed={grande} aria-label="Texto grande" onClick={() => onTamano(true)}>A</button>
          <span aria-hidden="true">Tamaño del texto</span>
        </div>
      </div>
    </nav>
  );
}

// ── Anterior y siguiente ─────────────────────────────────────

/** `siguiente.motivo`: la clase que sigue está bloqueada y por qué. */
export function PasoDeClase({ anterior, siguiente }) {
  if (!anterior && !siguiente) return null;
  return (
    <nav className="c-fn" aria-label="Otras clases">
      <div className="c-w">
        {anterior && (
          <Link className="c-an" to={anterior.ruta} rel="prev"><ArrowLeft className="i" aria-hidden="true" /><span><small>Clase anterior</small>{anterior.titulo}</span></Link>
        )}
        {siguiente && (siguiente.motivo ? (
          <p className="blq"><Lock className="i" aria-hidden="true" /><span>{siguiente.motivo}</span></p>
        ) : (
          <Link className="c-sg" to={siguiente.ruta} rel="next">
            <span><small>Clase siguiente{Number(siguiente.minutos) > 0 ? `, ${cuantosMinutos(siguiente.minutos)}` : ''}</small><b>{siguiente.titulo}</b></span>
            <i aria-hidden="true"><ArrowRight className="i" /></i>
          </Link>
        ))}
      </div>
    </nav>
  );
}

// ── Ventana ──────────────────────────────────────────────────

export function Ventana({ titulo, onCerrar, children }) {
  // La ventana se desmonta al cerrar: el foco vuelve aquí al botón que la abrió.
  const [abridor] = useState(() => document.activeElement);
  useEffect(() => () => {
    requestAnimationFrame(() => {
      const activo = document.activeElement;
      if (abridor?.isConnected && (!activo || activo === document.body)) abridor.focus?.({ preventScroll: true });
    });
  }, [abridor]);
  const panel = useDialogoModal(true);
  const id = useId();
  useEffect(() => {
    const alTeclear = (e) => { if (e.key === 'Escape') onCerrar(); };
    document.addEventListener('keydown', alTeclear);
    return () => document.removeEventListener('keydown', alTeclear);
  }, [onCerrar]);
  return (
    <div className="pg">
      <div className="dl">
        <button type="button" className="dl-v" tabIndex={-1} aria-hidden="true" onClick={onCerrar} />
        <div className="dl-c" ref={panel} role="dialog" aria-modal="true" aria-labelledby={id} tabIndex={-1}>
          <button type="button" className="dl-x" aria-label="Cerrar" onClick={onCerrar}><X className="i" aria-hidden="true" /></button>
          <h2 id={id}>{titulo}</h2>
          {children}
        </div>
      </div>
    </div>
  );
}
