/**
 * Piezas del diseño nuevo del aula que se repiten en Mi aula, el perfil,
 * el muro y las salas. Los estilos están en ../aula-nueva.css.
 */
import { useEffect, useId, useRef, useState } from 'react';
import { AlertTriangle, Check, UserRound } from 'lucide-react';
import { fileUrl } from '../api';

/** Áreas del muro y de las salas (las mismas que acepta el servidor). */
export const AREAS = [
  ['farmacia-clinica', 'Farmacia clínica'],
  ['calidad', 'Calidad'],
  ['regulatorio', 'Regulatorio'],
  ['empleabilidad', 'Empleabilidad'],
  ['habilidades-blandas', 'Habilidades blandas'],
];

export const CARRERAS = [
  ['farmacia-clinica', 'Farmacia clínica', '/rutas'],
  ['calidad', 'Calidad', '/rutas/aseguramiento-de-calidad-desde-cero'],
  ['asuntos-regulatorios', 'Asuntos regulatorios', '/rutas/asuntos-regulatorios'],
  ['farmacovigilancia', 'Farmacovigilancia', '/rutas/farmacovigilancia'],
];
export const carreraDe = (clave) => CARRERAS.find(([c]) => c === clave) || null;

/** El tercer elemento de una opción se dibuja solo si es un ícono (un
    componente). CARRERAS lleva ahí la ruta, un texto: dibujarlo tumbaba
    el perfil propio. */
const esIcono = (x) => Boolean(x) && typeof x !== 'string';

export const cx = (...partes) => partes.filter(Boolean).join(' ') || undefined;

/** Círculo de una persona: sus iniciales, o un ícono si no se sabe quién es. */
export function Avatar({ iniciales, foto = null, tam = 48, disponible = false }) {
  // Si la foto deja de estar disponible (foto cambiada, cuenta cerrada), vuelven las iniciales.
  const [fallo, setFallo] = useState(null);
  const conFoto = foto && fallo !== foto;
  return (
    <span className={cx('yo', conFoto && 'yo-f', disponible && 'yo-d')} style={{ width: tam, height: tam, fontSize: Math.round(tam * 0.34) }} aria-hidden="true">
      {conFoto
        ? <img src={fileUrl(foto)} alt="" width={tam} height={tam} loading="lazy" decoding="async" onError={() => setFallo(foto)} />
        : iniciales ? <b className="ini">{iniciales}</b> : <UserRound className="i" />}
    </span>
  );
}

export const inicialesDe = (user) => `${user?.firstName?.[0] || ''}${user?.lastName?.[0] || ''}`.toUpperCase();

/** Barra de avance de 0 a 100. */
export function Barra({ valor, etiqueta }) {
  const v = Math.max(0, Math.min(100, Number(valor) || 0));
  return (
    <svg className="pb" viewBox="0 0 100 6" preserveAspectRatio="none" role="progressbar" aria-label={etiqueta} aria-valuenow={Math.round(v)} aria-valuemin={0} aria-valuemax={100}>
      <path d="M0 3H100" />
      <path d={`M0 3H${v}`} />
    </svg>
  );
}

/** Anillo de la semana. */
export function Anillo({ hechas, total }) {
  const largo = 2 * Math.PI * 35;
  const parte = total ? hechas / total : 0;
  return (
    <svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true">
      <circle cx="42" cy="42" r="35" fill="none" stroke="#e8e6f3" strokeWidth="9" />
      <circle
        cx="42" cy="42" r="35" fill="none" stroke="#27747b" strokeWidth="9" strokeLinecap="round"
        strokeDasharray={`${largo * parte} ${largo}`} transform="rotate(-90 42 42)"
      />
      <text x="42" y="48" textAnchor="middle" fontSize="18" fontWeight="700" fontFamily="Manrope, sans-serif" fill="#152d60">
        {hechas}/{total}
      </text>
    </svg>
  );
}

/** Puntos de avance (●●○○). `texto` se lee en voz alta. */
export function Puntos({ hechos, total = 6, texto, mini }) {
  return (
    <span className={cx('evd', mini && 'mini')} role="img" aria-label={texto || `${hechos} de ${total}`}>
      {Array.from({ length: total }, (_, i) => <i key={i} className={i < hechos ? 'on' : undefined} />)}
    </span>
  );
}

/**
 * Pestañas. Con flechas se pasa de una a otra, como espera quien usa
 * teclado o lector de pantalla.
 */
export function Pestanas({ etiqueta, items, activa, alCambiar, className }) {
  const refs = useRef([]);
  // En el celular la fila se desliza: la pestaña abierta siempre queda a la vista.
  useEffect(() => {
    const el = refs.current[items.findIndex(([c]) => c === activa)];
    const fila = el?.parentNode;
    if (fila && fila.scrollWidth > fila.clientWidth) fila.scrollLeft = el.offsetLeft - (fila.clientWidth - el.offsetWidth) / 2;
  }, [activa, items]);
  const mover = (e, i) => {
    const paso = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!paso) return;
    e.preventDefault();
    const j = (i + paso + items.length) % items.length;
    alCambiar(items[j][0]);
    refs.current[j]?.focus();
  };
  return (
    <div className={cx('tbs', className)} role="tablist" aria-label={etiqueta}>
      {items.map(([clave, texto, Icono], i) => (
        <button
          key={clave} type="button" role="tab" ref={(el) => { refs.current[i] = el; }}
          className={cx('tt', activa === clave && 'on')} aria-selected={activa === clave}
          tabIndex={activa === clave ? 0 : -1} onClick={() => alCambiar(clave)} onKeyDown={(e) => mover(e, i)}
        >
          {esIcono(Icono) && <Icono className="i" aria-hidden="true" />}{texto}
        </button>
      ))}
    </div>
  );
}

/** Botones redondos de una sola opción (filtros, área, tipo). */
export function Opciones({ etiqueta, items, valor, alCambiar, disabled }) {
  return (
    <div className="chs" role="group" aria-label={etiqueta}>
      {items.map(([clave, texto, Icono]) => (
        <button
          key={clave || 'todo'} type="button" className={cx('ch', valor === clave && 'on')}
          aria-pressed={valor === clave} disabled={disabled} onClick={() => alCambiar(clave)}
        >
          {esIcono(Icono) && <Icono className="i" aria-hidden="true" />}{texto}
        </button>
      ))}
    </div>
  );
}

/** Casilla grande de una lista de verificación. */
export function Casilla({ marcada, alCambiar, disabled, children }) {
  return (
    <button type="button" role="checkbox" aria-checked={marcada} className={marcada ? 'on' : undefined} disabled={disabled} onClick={() => alCambiar(!marcada)}>
      <i><Check className="i" aria-hidden="true" /></i>{children}
    </button>
  );
}

/** Interruptor con título y detalle. */
export function Interruptor({ activo, alCambiar, titulo, detalle, disabled }) {
  return (
    <button type="button" role="switch" className={cx('sw2', activo && 'on')} aria-checked={activo} disabled={disabled} onClick={() => alCambiar(!activo)}>
      <span><b>{titulo}</b><small>{detalle}</small></span><i />
    </button>
  );
}

/** Aviso de error junto a un formulario. */
export const Falla = ({ children }) => (children ? <p className="er" role="alert">{children}</p> : null);

/** Espera, error con reintento, o el contenido. */
export function Carga({ estado, etiqueta = 'Cargando', filas = 3, children }) {
  if (estado.data !== undefined) return children(estado.data);
  if (estado.error) {
    return (
      <section className="cd vacio" role="alert">
        <AlertTriangle className="i" aria-hidden="true" />
        <h2>No pudimos cargar esta parte</h2>
        <p>{estado.error.message}</p>
        <button type="button" className="btn o" onClick={estado.reload}>Intentar de nuevo</button>
      </section>
    );
  }
  return (
    <div className="espera" role="status">
      <span className="sr-only">{etiqueta}</span>
      {Array.from({ length: filas }, (_, i) => <span key={i} />)}
    </div>
  );
}

/** Un lugar que todavía no tiene contenido, con el paso que sigue. */
export function Vacio({ icono: Icono, titulo, children, accion }) {
  return (
    <section className="cd vacio">
      {Icono && <Icono className="i" aria-hidden="true" />}
      <h2>{titulo}</h2>
      {children && <p>{children}</p>}
      {accion}
    </section>
  );
}

/** Campo con etiqueta visible, ayuda y error. */
export function Campo({ etiqueta, ayuda, error, multilinea, rows = 3, ...props }) {
  const id = useId();
  const comunes = { id, 'aria-invalid': error ? true : undefined, 'aria-describedby': ayuda || error ? `${id}-a` : undefined, ...props };
  return (
    <div className="campo">
      <label htmlFor={id}>{etiqueta}</label>
      {multilinea
        ? <textarea className="xt" rows={rows} {...comunes} />
        : <div className="fld"><input {...comunes} /></div>}
      {(error || ayuda) && <small id={`${id}-a`} className={error ? 'er' : undefined}>{error || ayuda}</small>}
    </div>
  );
}

/** Una acción que espera al servidor: deshabilita el botón y guarda el error. */
export function useAccion() {
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState('');
  const correr = async (fn) => {
    if (ocupado) return undefined;
    setOcupado(true);
    setError('');
    try { return await fn(); } catch (e) { setError(e.message || 'No se pudo completar. Intenta de nuevo.'); return undefined; } finally { setOcupado(false); }
  };
  return { ocupado, error, setError, correr };
}

/* ── Fechas en hora de Colombia ───────────────────────────── */
const ZONA = { timeZone: 'America/Bogota' };
const f = (opciones) => new Intl.DateTimeFormat('es-CO', { ...ZONA, ...opciones });
const DIA = f({ weekday: 'short' });
const HORA = f({ hour: 'numeric', minute: '2-digit' });
const CORTA = f({ day: 'numeric', month: 'short' });
const LARGA = f({ day: 'numeric', month: 'long', year: 'numeric' });

export const diaCorto = (v) => { const d = DIA.format(new Date(v)).replace('.', ''); return d[0].toUpperCase() + d.slice(1); };
export const hora = (v) => HORA.format(new Date(v));
/** «2026-12-24» es un día, no un instante: se lee al mediodía de Colombia. */
const instante = (v) => new Date(/^\d{4}-\d{2}-\d{2}$/.test(v) ? `${v}T12:00:00-05:00` : v);
export const fechaCorta = (v) => CORTA.format(instante(v)).replace('.', '');
export const fechaLarga = (v) => LARGA.format(instante(v));

/** «hace 5 min», «hace 3 h», «ayer» o la fecha. */
export function haceCuanto(v, ahora = Date.now()) {
  const min = Math.floor((ahora - new Date(v).getTime()) / 60000);
  if (min < 1) return 'ahora';
  if (min < 60) return `hace ${min} min`;
  if (min < 1440) return `hace ${Math.floor(min / 60)} h`;
  if (min < 2880) return 'ayer';
  return fechaCorta(v);
}

/** Vuelve direcciones https dentro de un texto en enlaces, sin HTML. */
export function ConEnlaces({ texto }) {
  return String(texto || '').split(/(https:\/\/[^\s<>"']+)/g).map((t, i) => {
    if (i % 2 === 0) return t;
    const limpia = t.replace(/[.,;:!?)\]]+$/, '');
    return (
      <span key={i}>
        <a className="enlace" href={limpia} target="_blank" rel="noopener noreferrer nofollow">{limpia.replace(/^https:\/\/(www\.)?/, '')}</a>
        {t.slice(limpia.length)}
      </span>
    );
  });
}
