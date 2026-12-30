/**
 * Presentación dentro de la clase en texto (pieza `presentaciones` de
 * api/lib/experiencia-piezas.js).
 *
 *   · se desliza con el dedo (desplazamiento con imán), se arrastra con el
 *     ratón y se pasa con las flechas del teclado o los botones;
 *   · «Abrir» la lleva a /presentacion en otra pestaña, más grande;
 *   · «Pantalla completa» usa la del navegador; donde no existe (iPhone),
 *     la presentación cubre la ventana y Escape o el botón la cierran.
 *
 *   · con el audio de la clase, las láminas siguen la voz: cada una entra
 *     con su parte (`voz`) y, al pasar una a mano, la voz va con ella.
 *
 * La pestaña aparte no vuelve a pedir la clase: recibe la presentación por
 * localStorage (con sus imágenes y fuentes) y la guarda una semana.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Headphones, Maximize2, Minimize2, Pause } from 'lucide-react';
import { TIPOS_DE_PRESENTACION } from '../../../api/lib/experiencia-piezas.js';
import { estadoDeVoz, inicioDe, pausar, tocar, useVoz } from '../clase/modos/voz';
import Lamina, { CreditoDeImagen } from './Lamina';
import { Rico } from './texto';
import './presentacion.css';

const PREFIJO = 'edvanta.presentacion.';
const UNA_SEMANA = 7 * 24 * 60 * 60 * 1000;

/** Clave corta y estable para una presentación (misma presentación, misma clave). */
function huella(texto) {
  let h = 5381;
  for (let i = 0; i < texto.length; i += 1) h = ((h * 33) ^ texto.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

/** Deja la presentación lista para la pestaña aparte; devuelve su clave. */
export function guardarParaAbrir(paquete) {
  const json = JSON.stringify(paquete);
  const clave = huella(json);
  try {
    const ahora = Date.now();
    for (let i = localStorage.length - 1; i >= 0; i -= 1) {
      const k = localStorage.key(i);
      if (!k?.startsWith(PREFIJO)) continue;
      const guardado = JSON.parse(localStorage.getItem(k) || '{}');
      if (!(ahora - (guardado.t || 0) < UNA_SEMANA)) localStorage.removeItem(k);
    }
    localStorage.setItem(PREFIJO + clave, JSON.stringify({ t: ahora, p: paquete }));
  } catch {
    return null;
  }
  return clave;
}

export function leerParaAbrir(clave) {
  if (!/^[a-z0-9]{1,13}$/.test(String(clave || ''))) return null;
  try {
    const guardado = JSON.parse(localStorage.getItem(PREFIJO + clave) || 'null');
    return guardado?.p?.diapositivas?.length ? guardado.p : null;
  } catch {
    return null;
  }
}

const sinMovimiento = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function Fuentes({ numeros, referencias, idBase }) {
  if (!numeros?.length) return null;
  // En la clase, cada número lleva a su referencia; aparte, se escribe la cita.
  if (idBase) {
    return (
      <p className="c-dk-fu">
        Fuente{numeros.length > 1 ? 's' : ''}:{' '}
        {numeros.map((n, i) => (
          <span key={n}>{i ? ', ' : ''}<a href={`#${idBase}-ref-${n}`} aria-label={`Referencia ${n}`}>[{n}]</a></span>
        ))}
      </p>
    );
  }
  return (
    <ol className="c-dk-fu c-dk-fl">
      {numeros.map((n) => {
        const r = referencias?.[n];
        return <li key={n} value={n}>{r ? <><Rico>{r.cita}</Rico>{r.url && <> <a href={r.url} target="_blank" rel="noopener noreferrer">Abrir la fuente</a></>}</> : `Referencia ${n}`}</li>;
      })}
    </ol>
  );
}

// El número no se separa de su unidad al partir la línea: «3,8 %», «30 °C», «1,8 mg».
const UNIDAD = /(\d) (?=(?:%|°C|mg|mL|kg)(?![\p{L}\d]))/gu;
const pegado = (t) => (typeof t === 'string' ? t.replace(UNIDAD, '$1\u00a0') : t);

function Diapositiva({ s, n, total, imagen, figura, mapa, lamina, rotulo, referencias, idBase, activa }) {
  return (
    <article
      className={`c-dk-s c-dk-${s.tono}`}
      aria-roledescription="diapositiva"
      aria-label={`${n} de ${total}: ${s.titulo.replaceAll('**', '')}`}
      aria-hidden={activa ? undefined : true}
      inert={activa ? undefined : ''}
    >
      {lamina ? (
        <div className="c-dk-in c-dk-lm">
          <Lamina s={s} rotulo={`Lámina ${n} de ${total}`} imagen={imagen} figura={figura} mapa={mapa} />
          <Fuentes numeros={s.fuentes} referencias={referencias} idBase={idBase} />
        </div>
      ) : (
      <div className="c-dk-in">
        <p className="c-dk-n" aria-hidden="true">{String(n).padStart(2, '0')}<small> / {String(total).padStart(2, '0')}</small></p>
        <h3><Rico>{s.titulo}</Rico></h3>
        <div className={imagen ? 'c-dk-cu con-imagen' : 'c-dk-cu'}>
          <div>
            {s.dato && <p className="c-dk-dt"><b><Rico>{pegado(s.dato.valor)}</Rico></b><span><Rico>{pegado(s.dato.texto)}</Rico></span></p>}
            {s.puntos.length > 0 && <ul>{s.puntos.map((t) => <li key={t}><Rico>{pegado(t)}</Rico></li>)}</ul>}
            {s.nota && <p className="c-dk-no"><Rico>{pegado(s.nota)}</Rico></p>}
          </div>
          {imagen && (
            <figure>
              <img src={imagen.src} alt={imagen.alt} width={imagen.ancho} height={imagen.alto} loading="lazy" decoding="async" draggable={false} />
              {imagen.credito && (
                <figcaption>
                  <CreditoDeImagen credito={imagen.credito} />
                </figcaption>
              )}
            </figure>
          )}
        </div>
        <Fuentes numeros={s.fuentes} referencias={referencias} idBase={idBase} />
      </div>
      )}
    </article>
  );
}

/**
 * `presentacion`: la pieza validada. `imagenes`: src → imagen de la clase.
 * `figuras` y `mapa`: los de la clase, para las láminas que los nombran.
 * `referencias`: n → { cita, url } (solo en la pestaña aparte).
 * `idBase`: el de la clase, para enlazar las fuentes; sin él, se escriben.
 */
export default function Presentacion({ presentacion: p, imagenes = {}, figuras = [], mapa = null, referencias = null, idBase = null, aparte = false, inicio = 0 }) {
  const raiz = useRef(null);
  const pista = useRef(null);
  const arrastre = useRef(null);
  const total = p.diapositivas.length;
  const [actual, setActual] = useState(() => Math.min(Math.max(0, inicio), total - 1));
  const [nativa, setNativa] = useState(false);
  const [cubre, setCubre] = useState(false);
  const completa = nativa || cubre;
  const rotulo = TIPOS_DE_PRESENTACION[p.tipo] || 'Presentación';

  // La diapositiva actual, el ancho de la pista y el destino de un paso
  // animado, sin esperar a que React vuelva a pintar.
  const lamina = p.estilo === 'lamina';
  const actualRef = useRef(actual);
  actualRef.current = actual;
  const ancho = useRef(0);
  const destino = useRef(null);

  const ir = useCallback((i, { suave = true } = {}) => {
    const n = Math.min(Math.max(0, i), total - 1);
    actualRef.current = n;
    setActual(n);
    const el = pista.current;
    if (!el?.scrollTo) return;
    const animado = suave && !sinMovimiento();
    // Mientras se desliza hasta n, las diapositivas intermedias no cuentan.
    destino.current = animado ? { n, hasta: Date.now() + 1200 } : null;
    el.scrollTo({ left: n * el.clientWidth, behavior: animado ? 'smooth' : 'auto' });
  }, [total]);

  // La voz de la clase: el segundo en que entra cada lámina.
  const audio = useVoz((e) => e.pista);
  const inicios = useMemo(() => {
    const s = audio && lamina ? p.diapositivas.map((x) => (x.voz ? inicioDe(audio, x.voz) : null)) : [];
    return s.length && s.every((x) => x !== null) ? s : null;
  }, [audio, lamina, p]);
  const sonando = useVoz((e) => e.fase === 'sonando' || e.fase === 'cargando');
  const enVoz = useVoz((e) => (inicios && e.empezada ? inicios.filter((s) => s <= e.t + 0.05).length - 1 : -1));

  // La voz manda mientras suena.
  useEffect(() => {
    if (sonando && enVoz >= 0 && enVoz !== actualRef.current) ir(enVoz);
  }, [sonando, enVoz, ir]);

  /** La persona pasa a la lámina n: si la voz va sonando, sigue desde ahí. */
  const pasar = (i) => {
    const n = Math.min(Math.max(0, i), total - 1);
    ir(n);
    if (inicios && sonando) tocar(inicios[n]);
  };
  const escuchar = () => {
    if (sonando) { pausar(); return; }
    // En la misma lámina sigue donde quedó; en otra, desde su comienzo.
    tocar(enVoz === actual && estadoDeVoz().fase !== 'fin' ? null : inicios[actual]);
  };

  // Al cambiar el ancho (pantalla completa, giro del teléfono), vuelve a la
  // diapositiva actual en vez de quedarse donde cayó el desplazamiento.
  const realinear = useCallback(() => {
    const el = pista.current;
    if (!el?.clientWidth) return;
    ancho.current = el.clientWidth;
    destino.current = null;
    el.scrollLeft = actualRef.current * el.clientWidth;
  }, []);

  useEffect(() => {
    const el = pista.current;
    if (!el) return undefined;
    ancho.current = el.clientWidth;
    if (typeof ResizeObserver === 'undefined') return undefined;
    const obs = new ResizeObserver(() => { if (el.clientWidth !== ancho.current) realinear(); });
    obs.observe(el);
    return () => obs.disconnect();
  }, [realinear]);

  useEffect(() => {
    if (inicio > 0) ir(inicio, { suave: false });
    // Solo al montar.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const alDesplazar = () => {
    const el = pista.current;
    if (!el?.clientWidth || arrastre.current) return;
    // Si cambió el ancho, el desplazamiento lo movió el navegador, no la persona.
    if (el.clientWidth !== ancho.current) { realinear(); return; }
    const n = Math.round(el.scrollLeft / el.clientWidth);
    const d = destino.current;
    if (d) {
      if (n !== d.n && Date.now() < d.hasta) return;
      destino.current = null;
    }
    if (n !== actualRef.current && n >= 0 && n < total) {
      actualRef.current = n;
      setActual(n);
      if (inicios && sonando) tocar(inicios[n]);
    }
  };

  // Si la persona desliza en medio de un paso animado, manda ella.
  const soltarDestino = () => { destino.current = null; };

  // Arrastrar con el ratón; con el dedo, el navegador ya desliza con imán.
  const alBajar = (e) => {
    destino.current = null;
    if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('a,button')) return;
    arrastre.current = { x: e.clientX, izquierda: pista.current.scrollLeft, movio: false };
    pista.current.classList.add('arrastrando');
  };
  const alMover = (e) => {
    const a = arrastre.current;
    if (!a) return;
    const dx = e.clientX - a.x;
    if (Math.abs(dx) > 4) a.movio = true;
    pista.current.scrollLeft = a.izquierda - dx;
  };
  const alSoltar = (e) => {
    const a = arrastre.current;
    if (!a) return;
    arrastre.current = null;
    pista.current.classList.remove('arrastrando');
    const dx = e.clientX - a.x;
    const ancho = pista.current.clientWidth || 1;
    ir(Math.abs(dx) > ancho * 0.15 ? actual + (dx < 0 ? 1 : -1) : actual);
  };

  const alTeclado = (e) => {
    const teclas = { ArrowRight: actual + 1, PageDown: actual + 1, ArrowLeft: actual - 1, PageUp: actual - 1, Home: 0, End: total - 1 };
    if (e.key in teclas) { e.preventDefault(); pasar(teclas[e.key]); }
  };

  useEffect(() => {
    const cambio = () => setNativa(Boolean(raiz.current) && document.fullscreenElement === raiz.current);
    document.addEventListener('fullscreenchange', cambio);
    return () => document.removeEventListener('fullscreenchange', cambio);
  }, []);

  useEffect(() => {
    if (!cubre) return undefined;
    const alEscape = (e) => { if (e.key === 'Escape') setCubre(false); };
    const antes = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', alEscape);
    return () => {
      document.body.style.overflow = antes;
      document.removeEventListener('keydown', alEscape);
    };
  }, [cubre]);

  const pantallaCompleta = () => {
    if (cubre) { setCubre(false); return; }
    if (document.fullscreenElement) { document.exitFullscreen?.(); return; }
    const el = raiz.current;
    if (document.fullscreenEnabled && el?.requestFullscreen) el.requestFullscreen().catch(() => setCubre(true));
    else setCubre(true);
  };

  // Lo que necesita la pestaña aparte: las imágenes y las fuentes que se usan.
  const paquete = useMemo(() => {
    if (aparte) return null;
    const usadas = {};
    const fuentes = {};
    for (const s of p.diapositivas) {
      if (s.imagen && imagenes[s.imagen]) usadas[s.imagen] = imagenes[s.imagen];
      for (const n of s.fuentes || []) if (referencias?.[n]) fuentes[n] = referencias[n];
    }
    return {
      ...p,
      imagenes: usadas,
      referencias: fuentes,
      ...(p.diapositivas.some((s) => s.figura !== undefined) ? { figuras } : {}),
      ...(p.diapositivas.some((s) => s.mapa) ? { mapa } : {}),
      ...(inicios ? { audio: { clave: estadoDeVoz().clave, pista: audio } } : {}),
    };
  }, [aparte, p, imagenes, referencias, figuras, mapa, inicios, audio]);

  const abrir = () => {
    const clave = guardarParaAbrir(paquete);
    const destino = clave ? `/presentacion?p=${clave}&n=${actual + 1}` : null;
    if (destino) pausar();
    if (destino) window.open(destino, '_blank', 'noopener');
  };

  const s = p.diapositivas[actual];
  return (
    <section
      ref={raiz}
      className={`c-dk${completa ? ' completa' : ''}${cubre ? ' cubre' : ''}${aparte ? ' aparte' : ''}`}
      data-sigue={(inicios && sonando) || undefined}
      aria-roledescription="presentación"
      aria-label={`${rotulo}: ${p.titulo.replaceAll('**', '')}`}
    >
      <header className="c-dk-h">
        <div>
          <p className="c-dk-r">{rotulo} · {total} {p.estilo === 'lamina' ? 'láminas' : 'diapositivas'}</p>
          <h3 className="c-dk-t"><Rico>{p.titulo}</Rico></h3>
          {p.descripcion && !completa && <p className="c-dk-d"><Rico>{p.descripcion}</Rico></p>}
        </div>
        <div className="c-dk-b">
          {inicios && (
            <button type="button" className="c-dk-voz" onClick={escuchar} aria-label={sonando ? 'Pausar la voz' : 'Escuchar la clase con las láminas'}>
              {sonando ? <Pause className="i" aria-hidden="true" /> : <Headphones className="i" aria-hidden="true" />}<span>{sonando ? 'Pausar' : 'Escuchar con las láminas'}</span>
            </button>
          )}
          {!aparte && !completa && (
            <button type="button" onClick={abrir} aria-label="Abrir la presentación en otra pestaña">
              <ExternalLink className="i" aria-hidden="true" /><span>Abrir</span>
            </button>
          )}
          <button type="button" onClick={pantallaCompleta} aria-label={completa ? 'Salir de pantalla completa' : 'Ver en pantalla completa'}>
            {completa ? <Minimize2 className="i" aria-hidden="true" /> : <Maximize2 className="i" aria-hidden="true" />}
            <span>{completa ? 'Salir' : 'Pantalla completa'}</span>
          </button>
        </div>
      </header>

      <div
        ref={pista}
        className="c-dk-v"
        tabIndex={0}
        role="group"
        aria-label={`Diapositivas. Usa las flechas o desliza para pasar. Diapositiva ${actual + 1} de ${total}.`}
        onKeyDown={alTeclado}
        onScroll={alDesplazar}
        onTouchStart={soltarDestino}
        onWheel={soltarDestino}
        onPointerDown={alBajar}
        onPointerMove={alMover}
        onPointerUp={alSoltar}
        onPointerCancel={alSoltar}
      >
        {p.diapositivas.map((d, i) => (
          <Diapositiva
            key={d.titulo + i}
            s={d}
            n={i + 1}
            total={total}
            imagen={d.imagen ? imagenes[d.imagen] : null}
            figura={d.figura === undefined ? null : figuras[d.figura]}
            mapa={d.mapa ? mapa : null}
            lamina={lamina}
            rotulo={rotulo}
            referencias={referencias}
            idBase={idBase}
            activa={i === actual}
          />
        ))}
      </div>

      <nav className="c-dk-c" aria-label="Pasar diapositivas">
        <button type="button" onClick={() => pasar(actual - 1)} disabled={actual === 0} aria-label="Diapositiva anterior"><ChevronLeft className="i" aria-hidden="true" /></button>
        <div className="c-dk-p">
          {p.diapositivas.map((d, i) => (
            <button key={d.titulo + i} type="button" className={i === actual ? 'on' : undefined} aria-current={i === actual ? 'step' : undefined} aria-label={`Ir a la diapositiva ${i + 1}`} onClick={() => pasar(i)} />
          ))}
        </div>
        <span className="c-dk-k">{actual + 1} / {total}</span>
        <button type="button" onClick={() => pasar(actual + 1)} disabled={actual === total - 1} aria-label="Diapositiva siguiente"><ChevronRight className="i" aria-hidden="true" /></button>
      </nav>
      <p className="sr-only" aria-live="polite">{`Diapositiva ${actual + 1} de ${total}: ${s.titulo.replaceAll('**', '')}`}</p>
    </section>
  );
}
