/**
 * Escuchar · Leer · Ver — la misma clase de tres formas (22-dic-2026).
 *
 * Pensado primero para el celular: debajo del título se elige cómo estudiar y,
 * al bajar, la elección queda al alcance del pulgar. La idea central es que
 * cambiar de forma no hace perder el hilo: lo que se estaba leyendo se
 * escucha desde ahí, y al revés. Recuerda dónde quedó cada clase.
 *
 * «Escuchar» solo aparece si la clase tiene audio grabado. Nada se reproduce
 * solo ni se descarga antes de pedirlo.
 */
import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronUp, FileText, GalleryHorizontalEnd, Headphones, Pause, Play } from 'lucide-react';
import { capitulosDeClase, minutosDeLectura, partesDeClase } from '../../../../api/lib/partes-de-clase.js';
import { trackEvent } from '../../../utils/analytics';
import { irALaLectura, lecturaGuardada, parteALaVista, useRecordarLectura } from './lectura';
import { pantallasDeClase } from './pantallas';
import { alternar, estadoDeVoz, inicioDe, parteActual, pausar, prepararVoz, reloj, soltarVoz, tocar, useVoz } from './voz';
import './edvanta-modos.css';

const HojaDeAudio = lazy(() => import('./HojaDeAudio'));
const VerClase = lazy(() => import('./VerClase'));

/** Resalta en la lectura el párrafo que suena y lo acompaña si está a la vista. */
function useSeguirLaVoz(activa) {
  const parte = useVoz((e) => (e.fase === 'sonando' ? parteActual(e) : null));
  const anterior = useRef(null);
  useEffect(() => {
    if (!parte) return undefined;
    const el = document.querySelector(`[data-voz="${parte}"]`);
    if (!el) return undefined;
    el.classList.add('m-suena');
    // Solo acompaña a quien venía leyendo ese texto: no le quita la página a nadie.
    const previo = anterior.current;
    const r = previo?.getBoundingClientRect();
    // Tampoco a quien mira las láminas, que ya siguen la voz en su sitio.
    const laminas = document.querySelector('.c-dk[data-sigue]')?.getBoundingClientRect();
    const mirando = laminas && laminas.bottom > 120 && laminas.top < window.innerHeight - 120;
    if (activa && !mirando && r && r.bottom > 0 && r.top < window.innerHeight) {
      const n = el.getBoundingClientRect();
      if (n.top < 80 || n.bottom > window.innerHeight - 110) {
        window.scrollTo({ top: n.top + window.scrollY - window.innerHeight * 0.24, behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      }
    }
    anterior.current = el;
    return () => el.classList.remove('m-suena');
  }, [parte, activa]);
}

export default function ModosDeClase({ d, clave, titulo, curso, marca = null, siguiente = null, onVideo = null }) {
  const partes = useMemo(() => partesDeClase(d), [d]);
  const capitulos = useMemo(() => capitulosDeClase(partes), [partes]);
  const nPantallas = useMemo(() => pantallasDeClase(d).length, [d]);
  const portada = d.ilustraciones?.find((m) => m.despuesDe === 0) || null;
  const audio = d.audio || null;
  const [abierto, setAbierto] = useState(null); // 'escuchar' | { ver: parte }
  const [fuera, setFuera] = useState(false); // las tarjetas no se ven: van en la barra
  const [guardada, setGuardada] = useState(null);
  const tarjetas = useRef(null);
  const { search, pathname } = useLocation();
  const navigate = useNavigate();

  const empezada = useVoz((e) => e.empezada);
  const fase = useVoz((e) => e.fase);
  const quedo = useVoz((e) => (e.clave && !e.empezada ? Math.floor(e.t) : 0));
  const parte = useVoz(parteActual);
  const suena = fase === 'sonando' || fase === 'cargando';

  useRecordarLectura(clave, !abierto);
  useSeguirLaVoz(!abierto);

  useEffect(() => {
    if (!audio) return undefined;
    prepararVoz(clave, { ...audio, titulo, curso, imagen: portada?.src });
    return soltarVoz;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clave, audio?.url]);

  useEffect(() => { setGuardada(partes.find((p) => p.id === lecturaGuardada(clave)) || null); }, [clave, partes]);

  // La forma de estudiar elegida pasa a la clase siguiente (?modo=…): se abre
  // lista, sin empezar a sonar.
  useEffect(() => {
    const modo = new URLSearchParams(search).get('modo');
    if (!modo) return;
    if (modo === 'escuchar' && audio) setAbierto('escuchar');
    if (modo === 'ver') setAbierto({ ver: null });
    navigate(pathname, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  useEffect(() => {
    const el = tarjetas.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const o = new IntersectionObserver(([x]) => setFuera(!x.isIntersecting));
    o.observe(el);
    return () => o.disconnect();
  }, []);

  // Con una ventana abierta, el fondo no se mueve.
  useEffect(() => {
    if (!abierto) return undefined;
    const antes = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => { document.documentElement.style.overflow = antes; };
  }, [abierto]);

  const medir = (modo, origen) => trackEvent('clase_modo', { modo, origen, clase: clave });

  const escuchar = (origen) => {
    medir('escuchar', origen);
    // Desde la barra, quien viene leyendo escucha desde ese párrafo.
    const vista = origen === 'barra' && !estadoDeVoz().empezada ? inicioDe(estadoDeVoz().pista, parteALaVista()) : null;
    tocar(vista);
    setAbierto('escuchar');
  };
  const ver = (origen, desde = null) => { medir('ver', origen); setAbierto({ ver: desde }); };
  const leer = useCallback((id) => {
    setAbierto(null);
    // Un cuadro después: la ventana ya se cerró y la página vuelve a moverse.
    requestAnimationFrame(() => requestAnimationFrame(() => irALaLectura(id)));
  }, []);
  const cerrarVer = useCallback((id) => { if (id && id !== partes[0].id) leer(id); else setAbierto(null); }, [leer, partes]);

  if (partes.length < 4) return null;
  const minutosAudio = audio ? Math.max(1, Math.round(audio.segundos / 60)) : 0;
  const temaActual = partes.find((p) => p.id === parte)?.capitulo;

  return (
    <>
      <section className="pg m-modos" aria-labelledby="titulo-modos" ref={tarjetas}>
        <div className="c-w">
          <h2 id="titulo-modos">Estudia esta clase a tu manera</h2>
          <div className="m-tar" data-n={audio ? 3 : 2}>
            {audio && (
              <button type="button" className="m-t m-esc" onClick={() => (empezada && suena ? setAbierto('escuchar') : escuchar('tarjeta'))}>
                <i aria-hidden="true"><Headphones className="i" /></i>
                <span><b>Escuchar</b><small>{quedo ? `Sigue en ${reloj(quedo)}` : `${minutosAudio} min`}</small></span>
              </button>
            )}
            <button type="button" className="m-t" onClick={() => { medir('leer', 'tarjeta'); leer(guardada?.id || 'situacion'); }}>
              <i aria-hidden="true"><FileText className="i" /></i>
              <span><b>Leer</b><small>{guardada ? 'Sigue donde ibas' : `${minutosDeLectura(partes)} min`}</small></span>
            </button>
            <button type="button" className="m-t" onClick={() => ver('tarjeta')}>
              <i aria-hidden="true"><GalleryHorizontalEnd className="i" /></i>
              <span><b>Ver</b><small>{nPantallas} pantallas</small></span>
            </button>
          </div>
          <p className="m-nota">
            {guardada ? <>Ibas en «{guardada.capitulo}». </> : null}
            {audio ? 'Cambia cuando quieras: sigues en el mismo punto. ' : 'Cambia cuando quieras. '}
            {audio && 'Voz generada con inteligencia artificial.'}
          </p>
        </div>
      </section>

      {(fuera || empezada) && !abierto && (
        <div className={`m-barra${empezada ? ' m-con' : ''}`} role="region" aria-label="Formas de estudiar la clase">
          {empezada ? (
            <>
              <button type="button" className="m-play" onClick={alternar} aria-label={suena ? 'Pausar' : 'Reproducir'} data-carga={fase === 'cargando' || undefined}>
                {suena ? <Pause className="i" aria-hidden="true" /> : <Play className="i" aria-hidden="true" />}
              </button>
              <button type="button" className="m-tema" onClick={() => setAbierto('escuchar')} aria-label={`Abrir el reproductor. Suena: ${temaActual}`}>
                <span><b>{fase === 'error' ? 'No se pudo cargar el audio' : fase === 'fin' ? 'Terminaste de escuchar' : temaActual}</b><Tiempo /></span>
                <ChevronUp className="i" aria-hidden="true" />
              </button>
              <button type="button" className="m-ic" onClick={() => ver('barra', parte)} aria-label="Ver en pantallas"><GalleryHorizontalEnd className="i" aria-hidden="true" /></button>
            </>
          ) : (
            <>
              {audio && <button type="button" onClick={() => escuchar('barra')}><Headphones className="i" aria-hidden="true" />Escuchar</button>}
              <span aria-current="true"><FileText className="i" aria-hidden="true" />Leer</span>
              <button type="button" onClick={() => ver('barra', parteALaVista())}><GalleryHorizontalEnd className="i" aria-hidden="true" />Ver</button>
            </>
          )}
        </div>
      )}

      {abierto && (
        <Suspense fallback={<div className="m-velo" role="status" aria-label="Abriendo" />}>
          {abierto === 'escuchar' ? (
            <HojaDeAudio
              d={d} partes={partes} capitulos={capitulos} titulo={titulo} imagen={portada} marca={marca} siguiente={siguiente}
              onCerrar={() => setAbierto(null)} onLeer={leer} onVer={(id) => ver('audio', id)}
            />
          ) : (
            <VerClase
              d={d} titulo={titulo} desde={abierto.ver} conAudio={Boolean(audio)} marca={marca} siguiente={siguiente}
              onCerrar={cerrarVer} onLeer={leer}
              onVideo={onVideo && (() => { pausar(); setAbierto(null); onVideo(); })}
            />
          )}
        </Suspense>
      )}
    </>
  );
}

function Tiempo() {
  const t = useVoz((e) => Math.floor(e.t));
  const dur = useVoz((e) => Math.floor(e.dur));
  return <small style={{ '--p': `${dur ? (t / dur) * 100 : 0}%` }}>{reloj(t)} de {reloj(dur)}</small>;
}
