/**
 * ============================================================
 *  PiezasInicio.jsx — Secciones de la página principal
 *
 *  Héroe, beneficios, cursos destacados, escuelas, preguntas
 *  frecuentes, pie y el diálogo «Cómo funciona», con el diseño
 *  aprobado el 20-dic-2026. Los cursos salen de la API con su portada
 *  de siempre; horas y clases son las reales de cada curso.
 * ============================================================
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { trackEvent } from '../../utils/analytics';
import { EDVANTA_EMAIL, EDVANTA_WHATSAPP_URL } from '../../config/links';
import {
  AREA_VISIBLE, BENEFICIOS, DESTACADOS, ESCUELAS_INICIO, PASOS_COMO_FUNCIONA, PREGUNTAS_INICIO,
} from '../../data/edvanta/inicio';
import Icono from './Icono';

const HEROE = '/img/inicio/heroe-quimica-farmaceutica.webp';
const HEROE_900 = '/img/inicio/heroe-quimica-farmaceutica-900.webp';

/** Enlace interno o ancla de la misma página. */
const Enlace = ({ to, children, ...props }) => (to.startsWith('#')
  ? <a href={to} {...props}>{children}</a>
  : <Link to={to} {...props}>{children}</Link>);

export function HeroInicio({ alVerComoFunciona }) {
  return (
    <section className="ini-hero" aria-labelledby="ini-titulo">
      <div className="ini-visual">
        <img
          src={HEROE}
          srcSet={`${HEROE_900} 900w, ${HEROE} 1600w`}
          sizes="100vw"
          width="1600"
          height="667"
          alt="Química farmacéutica sonriente consulta un curso online en su tableta"
          fetchpriority="high"
          decoding="async"
        />
      </div>
      <div className="ini-wrap">
        <h1 id="ini-titulo">Impulsa tu carrera<br /><em>farmacéutica.</em></h1>
        <p>Cursos online para químicos farmacéuticos, regentes y auxiliares de farmacia. Aprende a tu ritmo y obtén un certificado verificable.</p>
        <div className="ini-actions">
          <a href="#cursos" className="ini-btn" onClick={() => trackEvent('hero_cta_clicked', { cta: 'cursos', origen: 'inicio' })}>Explorar cursos</a>
          <button type="button" onClick={alVerComoFunciona}><Icono nombre="play" />Cómo funciona</button>
        </div>
      </div>
    </section>
  );
}

export function Beneficios() {
  return (
    <section className="ini-benefits" aria-label="Ventajas de los cursos de Edvanta">
      <ul className="ini-wrap">
        {BENEFICIOS.map((b) => {
          const cuerpo = (<><Icono nombre={b.icono} /><div><b>{b.titulo}</b><span>{b.texto}</span></div></>);
          return (
            <li key={b.titulo}>
              {b.to ? <Link className="ini-item" to={b.to}>{cuerpo}</Link> : <div className="ini-item">{cuerpo}</div>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Destacados primero (en su orden), luego lo más reciente. Doce en total. */
export function ordenarDestacados(cursos, max = 12) {
  const porRuta = new Map(cursos.map((c) => [c.to, c]));
  const primeros = DESTACADOS.map((to) => porRuta.get(to)).filter(Boolean);
  const resto = cursos.filter((c) => !DESTACADOS.includes(c.to)).sort((a, b) => (b.numero || 0) - (a.numero || 0));
  return [...primeros, ...resto].slice(0, max);
}

function TarjetaDestacada({ curso, posicion }) {
  return (
    <Link
      to={curso.to}
      className="ini-card"
      onClick={() => trackEvent('select_item', { item_list_id: 'inicio-destacados', item_id: curso.to, index: posicion })}
    >
      <div className="ini-thumb">
        <img src={curso.portada} alt="" loading={posicion < 4 ? 'eager' : 'lazy'} decoding="async" width="640" height="354" />
      </div>
      <div className="ini-cardbody">
        <span>{AREA_VISIBLE[curso.area] || 'Curso Edvanta'}</span>
        <h3>{curso.titulo}</h3>
        <div className="ini-meta">
          {curso.horas && curso.clases ? (
            <>
              <span><Icono nombre="clock" />{curso.horas} {curso.horas === 1 ? 'hora' : 'horas'}</span>
              <span><Icono nombre="book" />{curso.clases} clases</span>
            </>
          ) : <span><Icono nombre="medal" />Con certificado</span>}
        </div>
      </div>
    </Link>
  );
}

export function CursosDestacados({ cursos, cargando }) {
  const lista = useMemo(() => ordenarDestacados(cursos), [cursos]);
  const ref = useRef(null);
  const [bordes, setBordes] = useState({ antes: false, despues: false });

  const medir = useCallback(() => {
    const el = ref.current;
    if (el) setBordes({ antes: el.scrollLeft > 8, despues: el.scrollLeft + el.clientWidth < el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    medir();
    const el = ref.current;
    if (!el) return undefined;
    el.addEventListener('scroll', medir, { passive: true });
    window.addEventListener('resize', medir);
    return () => { el.removeEventListener('scroll', medir); window.removeEventListener('resize', medir); };
  }, [medir, lista.length, cargando]);

  const mover = (dir) => {
    const el = ref.current;
    if (!el) return;
    const reducir = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: reducir ? 'auto' : 'smooth' });
  };

  if (!cargando && !lista.length) return null;

  return (
    <section id="cursos" className="ini-wrap ini-block ini-cursos" aria-labelledby="ini-cursos-titulo">
      <div className="ini-sectionhead">
        <h2 id="ini-cursos-titulo">Cursos destacados</h2>
        <div className="ini-controls">
          <Link to="/cursos" className="ini-link">Ver todos los cursos</Link>
          <button type="button" className="ini-round ini-prev" aria-label="Cursos anteriores" disabled={!bordes.antes} onClick={() => mover(-1)}>
            <Icono nombre="down" />
          </button>
          <button type="button" className="ini-round ini-next" aria-label="Cursos siguientes" disabled={!bordes.despues} onClick={() => mover(1)}>
            <Icono nombre="down" />
          </button>
        </div>
      </div>
      <ul ref={ref} className="ini-carousel" aria-label="Cursos destacados" aria-busy={cargando || undefined}>
        {cargando
          ? [0, 1, 2, 3].map((i) => <li key={i}><div className="ini-skeleton w-full" /></li>)
          : lista.map((c, i) => <li key={c.id}><TarjetaDestacada curso={c} posicion={i} /></li>)}
      </ul>
      <Link to="/cursos" className="ini-link">Ver todos los cursos</Link>
    </section>
  );
}

export function EscuelasInicio() {
  const [abierta, setAbierta] = useState(null);
  return (
    <section className="ini-schools" aria-labelledby="ini-escuelas-titulo">
      <div className="ini-wrap ini-block ini-split">
        <div>
          <div className="ini-kicker">Escuelas Edvanta</div>
          <h2 id="ini-escuelas-titulo">Elige tu área de formación</h2>
          <p>Encuentra cursos según el trabajo que haces hoy o el área en la que quieres especializarte.</p>
          <Link className="ini-btn" to="/rutas">Ver rutas de aprendizaje</Link>
        </div>
        <div>
          {ESCUELAS_INICIO.map((e) => (
            <details
              key={e.slug}
              open={abierta === e.slug}
              onToggle={(ev) => {
                const open = ev.currentTarget.open;
                setAbierta((cur) => (open ? e.slug : cur === e.slug ? null : cur));
              }}
            >
              <summary>{e.nombre}<Icono nombre="plus" /></summary>
              <p>{e.texto}</p>
              <Link className="ini-link" to={`/escuelas/${e.slug}`}>Explorar escuela</Link>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const Respuesta = ({ partes }) => (
  <p>
    {partes.map((p, i) => (Array.isArray(p)
      ? <Enlace key={i} className="ini-link" to={p[1]}>{p[0]}</Enlace>
      : <span key={i}>{p}</span>))}
  </p>
);

export function PreguntasFrecuentes() {
  return (
    <section className="ini-wrap ini-block ini-split ini-faq" aria-labelledby="ini-faq-titulo">
      <div>
        <h2 id="ini-faq-titulo">Preguntas frecuentes</h2>
        <p>¿Tienes otra pregunta?</p>
        <Link className="ini-link" to="/contacto">Hablar con Edvanta</Link>
      </div>
      <div>
        {PREGUNTAS_INICIO.map((q) => (
          <details key={q.pregunta}>
            <summary>{q.pregunta}<Icono nombre="plus" /></summary>
            <Respuesta partes={q.partes} />
          </details>
        ))}
      </div>
    </section>
  );
}

export function PieInicio() {
  const columnas = [
    ['Formación', [['Cursos online', '/cursos'], ['Escuelas', '/escuelas'], ['Verificar certificado', '/certificados'], ['Aula virtual', '/aula']]],
    ['Recursos', [['Vademécum', '/vademecum'], ['Casos clínicos', '/casos-clinicos'], ['Exámenes', '/examenes'], ['Guías prácticas', '/guias']]],
    ['Edvanta', [['Sobre Edvanta', '/sobre-edvanta'], ['Pacientes', '/contigo'], ['Instituciones', '/instituciones'], ['Contacto', '/contacto']]],
  ];
  return (
    <footer className="ini-pie">
      <div className="ini-wrap">
        <div className="ini-footnav">
          <div>
            <Link to="/" aria-label="Edvanta, inicio"><img src="/img/logo-edvanta.svg" alt="Edvanta" width="118" height="64" loading="lazy" /></Link>
            <div className="ini-footcontact">
              <a href={EDVANTA_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_click', { origen: 'pie-inicio' })}>WhatsApp</a>
              <a href={`mailto:${EDVANTA_EMAIL}`}>{EDVANTA_EMAIL}</a>
            </div>
          </div>
          {columnas.map(([titulo, enlaces]) => (
            <nav key={titulo} aria-label={titulo}>
              <b>{titulo}</b>
              {enlaces.map(([texto, to]) => <Link key={to} to={to}>{texto}</Link>)}
            </nav>
          ))}
        </div>
        <div className="ini-legal">
          <span>© {new Date().getFullYear()} Edvanta S.A.S.</span>
          <Link to="/privacidad">Privacidad</Link>
          <Link to="/terminos">Términos y condiciones</Link>
          <Link to="/reembolsos">Reembolsos</Link>
          <small>Algunos enlaces pueden corresponder a cursos afiliados de otras plataformas educativas. Sus condiciones, certificados y precios los define cada plataforma.</small>
        </div>
      </div>
    </footer>
  );
}

export function ComoFunciona({ abierto, alCerrar }) {
  const ref = useRef(null);
  const [paso, setPaso] = useState(0);
  const finRef = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (abierto && !d.open) { setPaso(0); d.showModal?.(); }
    if (!abierto && d.open) d.close();
  }, [abierto]);

  useEffect(() => {
    const d = ref.current;
    if (!abierto || !d) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [abierto]);

  const ultimo = paso === PASOS_COMO_FUNCIONA.length - 1;
  const { titulo, texto } = PASOS_COMO_FUNCIONA[paso];

  return (
    <dialog
      ref={ref}
      className="ini-dialog"
      aria-labelledby="ini-guia-titulo"
      onClose={alCerrar}
      onClick={(e) => { if (e.target === ref.current) ref.current.close(); }}
    >
      <button type="button" className="ini-round ini-exit" aria-label="Cerrar presentación" onClick={() => ref.current?.close()}>
        <Icono nombre="close" />
      </button>
      <div className="ini-guidepic" style={{ backgroundImage: `url(${HEROE_900})` }} />
      <div className="ini-guidebody">
        <div className="ini-kicker">Cómo funciona Edvanta</div>
        <h2 id="ini-guia-titulo">{titulo}</h2>
        <p aria-live="polite">{texto}</p>
        <div className="ini-guidecontrols">
          <div className="ini-steps">
            {PASOS_COMO_FUNCIONA.map((p, i) => (
              <button key={p.titulo} type="button" aria-label={p.titulo} aria-current={i === paso} onClick={() => setPaso(i)} />
            ))}
          </div>
          {ultimo ? (
            <a ref={finRef} className="ini-btn" href="#cursos" onClick={() => ref.current?.close()}>Ver cursos</a>
          ) : (
            <button type="button" className="ini-btn" onClick={() => { const n = paso + 1; setPaso(n); if (n === PASOS_COMO_FUNCIONA.length - 1) setTimeout(() => finRef.current?.focus(), 0); }}>
              Siguiente
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}
