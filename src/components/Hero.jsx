/**
 * ============================================================
 *  Hero.jsx — El carrusel del inicio: seis láminas
 *
 *  Textos, enlaces e imágenes: src/data/edvanta/heroInicio.js. El build
 *  escribe este mismo HTML en inicio.html (scripts/lib/enlaces-del-inicio.mjs)
 *  y una prueba compara los dos: si cambias la estructura aquí, cámbiala allá.
 *
 *  - Avanza cada 7 segundos. Se detiene al pasar de lámina a mano, con el
 *    botón «Pausar», con el puntero o el foco en el texto, con la pestaña oculta,
 *    con el menú o el buscador abiertos y con «reducir movimiento».
 *  - Las láminas 2 a 6 traen su texto desde el comienzo; sus imágenes se
 *    piden después de cargar la página, para no competir con la primera.
 * ============================================================
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Award, BadgeCheck, BookMarked, Briefcase, ChevronLeft, ChevronRight, GraduationCap, Heart,
  MessagesSquare, MonitorPlay, Pause, Play, Route, Users, Zap,
} from 'lucide-react';
import { LAMINAS, MEDIA_MOVIL, TRAZO } from '../data/edvanta/heroInicio';
import { trackEvent } from '../utils/analytics';

const ICONOS = {
  Award, BadgeCheck, BookMarked, Briefcase, GraduationCap, Heart, MessagesSquare, MonitorPlay, Route, Users, Zap,
};
const CADA_MS = 7000;

const alPulsar = (lamina, destino) => () => trackEvent('hero_cta_clicked', { cta: destino, origen: `lamina-${lamina.id}` });

function Lamina({ lamina, activa, primera, conImagen }) {
  const { imagen: im } = lamina;
  const Titulo = primera ? 'h1' : 'h2';
  const IconoAnte = ICONOS[lamina.antetitulo[0]];
  const IconoFicha = ICONOS[lamina.ficha[0]];
  const [antes, lavanda, subrayada] = lamina.titulo;
  return (
    <div className={activa ? 'sl on' : 'sl'} aria-hidden={activa ? undefined : 'true'}>
      <div className={`ha ${lamina.fondo}`}>
        {conImagen ? (
          <picture>
            <source media={MEDIA_MOVIL} srcSet={im.movil} width="1000" height="815" />
            <img
              className="ph"
              src={im.src}
              srcSet={im.srcSet}
              sizes={im.sizes}
              width={im.ancho}
              height={im.alto}
              alt={im.alt}
              fetchpriority={primera ? 'high' : undefined}
              decoding={primera ? undefined : 'async'}
            />
          </picture>
        ) : <picture><span className="ph" /></picture>}
        <div className="wrap">
          <div className="tx">
            <span className="ey"><IconoAnte className="i" aria-hidden="true" />{lamina.antetitulo[1]}</span>
            <Titulo className="h1">
              {antes}
              <em>
                {lavanda}
                <span className="sw">
                  {subrayada}
                  <svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d={TRAZO} /></svg>
                </span>
              </em>
            </Titulo>
            <p className="ld">{lamina.texto}</p>
            <div className="act">
              {lamina.botones.map(([texto, to], i) => (
                <Link key={to} className={`bt ${i ? 's' : 'p'}`} to={to} tabIndex={activa ? undefined : -1} onClick={alPulsar(lamina, to)}>
                  {texto}<i><ArrowRight className="i" aria-hidden="true" /></i>
                </Link>
              ))}
            </div>
          </div>
          <Link className="fl" to={lamina.ficha[3]} tabIndex={activa ? undefined : -1} onClick={alPulsar(lamina, lamina.ficha[3])}>
            <IconoFicha className="i" aria-hidden="true" />
            <span><small>{lamina.ficha[1]}</small><strong>{lamina.ficha[2]}</strong></span>
            <ArrowRight className="i go2" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

const total = LAMINAS.length;

export default function Hero() {
  const [actual, setActual] = useState(0);
  const [andando, setAndando] = useState(true);
  const [imagenes, setImagenes] = useState(false);
  const raiz = useRef(null);
  const encima = useRef(false);

  // Con «reducir movimiento» no avanza solo.
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return undefined;
    const revisar = () => { if (mq.matches) setAndando(false); };
    revisar();
    mq.addEventListener?.('change', revisar);
    return () => mq.removeEventListener?.('change', revisar);
  }, []);

  // Las otras cinco imágenes, cuando la página ya cargó.
  useEffect(() => {
    let espera;
    const pedir = () => { espera = setTimeout(() => setImagenes(true), 2500); };
    if (document.readyState === 'complete') pedir();
    else window.addEventListener('load', pedir, { once: true });
    return () => { clearTimeout(espera); window.removeEventListener('load', pedir); };
  }, []);

  useEffect(() => {
    if (!andando) return undefined;
    const t = setInterval(() => {
      if (document.hidden || encima.current || raiz.current?.querySelector('.sl.on')?.contains(document.activeElement)) return;
      // El menú Explorar y el buscador dejan este velo mientras están abiertos.
      if (document.querySelector('.encabezado .veil')) return;
      setActual((n) => (n + 1) % total);
    }, CADA_MS);
    return () => clearInterval(t);
  }, [andando]);

  const ir = useCallback((n) => {
    setImagenes(true);
    setAndando(false);
    setActual((n + total) % total);
  }, []);

  const conTeclas = (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); ir(actual - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); ir(actual + 1); }
  };

  return (
    <section
      ref={raiz}
      id="inicio"
      className="hs"
      aria-roledescription="carrusel"
      aria-label="Portadas de Edvanta"
      data-sin-revelado=""
      onMouseOver={(e) => { encima.current = Boolean(e.target.closest('.tx, .fl')); }}
      onMouseLeave={() => { encima.current = false; }}
    >
      {LAMINAS.map((l, i) => (
        <Lamina key={l.id} lamina={l} activa={i === actual} primera={i === 0} conImagen={i === 0 || imagenes} />
      ))}
      <div className="ctl" role="group" aria-label="Controles de las portadas" onKeyDown={conTeclas}>
        <button className="ar" type="button" aria-label="Portada anterior" onClick={() => ir(actual - 1)}><ChevronLeft className="i" aria-hidden="true" /></button>
        {LAMINAS.map((l, i) => (
          <button key={l.id} className={i === actual ? 'dt on' : 'dt'} type="button" aria-label={`Portada ${i + 1} de ${total}`} aria-current={i === actual ? 'true' : undefined} onClick={() => ir(i)} />
        ))}
        <button className="ar" type="button" aria-label="Portada siguiente" onClick={() => ir(actual + 1)}><ChevronRight className="i" aria-hidden="true" /></button>
        <button className="ar" type="button" aria-label={andando ? 'Pausar las portadas' : 'Reproducir las portadas'} onClick={() => { setImagenes(true); setAndando((v) => !v); }}>
          {andando ? <Pause className="i" aria-hidden="true" /> : <Play className="i" aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}
