/**
 * ============================================================
 *  piezasCatalogo.jsx — Piezas del catálogo y las páginas de
 *  consulta (diseño de diciembre de 2026)
 *
 *  Cursos, escuelas, rutas, competencias, certificados, prensa,
 *  autora, páginas editoriales y legales. Se suman a las piezas de
 *  instituciones.jsx. Lo que usa clases del diseño va dentro de .pg;
 *  las clases .cat-* están en styles/edvanta-catalogo.css.
 * ============================================================
 */

import { useEffect, useId, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, BookOpen, BookOpenCheck, Check, ChevronDown, Clock, FileCheck2, GraduationCap, HeartPulse, Megaphone, MessagesSquare, ShieldCheck,
} from 'lucide-react';
import { apiUrl } from '../../config/api';
import { tituloCorto } from '../../data/edvanta/catalogoInicio';
import { srcsetDe } from '../../data/imagenesResponsivas';
import { ESTADOS } from '../../data/edvanta/estados';
import { escuelaDelArea } from '../../data/edvanta/escuelas';
import { productoPorSlug } from '../../data/edvanta/productos';
import { rutaDeCurso } from '../../lib/slug';
import { BuscadorHeroe, CajaFormulario, Flecha, Migas, Titulo } from './instituciones';
import { Faq } from './ui';
import '../../styles/edvanta-sitio.css';
import '../../styles/edvanta-catalogo.css';

export const ICONOS_ESCUELA = { HeartPulse, ShieldCheck, FileCheck2, Megaphone, MessagesSquare };
export const iconoDeEscuela = (e) => ICONOS_ESCUELA[e?.icono] || GraduationCap;

/** Sin tildes ni mayúsculas, para comparar lo que se escribe con la lista. */
export const plano = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

/** ¿Están todas las palabras buscadas en el texto? */
export const contiene = (texto, busqueda) => {
  const palabras = plano(busqueda).split(/\s+/).filter(Boolean);
  if (!palabras.length) return true;
  const t = plano(texto);
  return palabras.every((p) => t.includes(p));
};

export const cuantos = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;

/** Un título en dos tonos: `violeta` es el trozo final que va en violeta. */
export function DosTonos({ texto, violeta }) {
  if (!violeta || !texto.includes(violeta)) return texto;
  const [antes, despues] = [texto.slice(0, texto.indexOf(violeta)), texto.slice(texto.indexOf(violeta) + violeta.length)];
  return <>{antes}<em>{violeta}</em>{despues}</>;
}

/** Parte un nombre largo en dos tonos: «Control de calidad» → «Control» y «de calidad». */
export function EnDosTonos({ children }) {
  const palabras = String(children || '').trim().split(/\s+/);
  if (palabras.length < 2) return palabras.join(' ');
  let corte = Math.ceil(palabras.length / 2);
  // Que el segundo tono empiece en «de», «para» o «y» si están cerca.
  const suelta = (p) => /^(de|del|para|y|en|con|a)$/i.test(p || '');
  if (corte > 1 && suelta(palabras[corte - 1])) corte -= 1;
  return <>{palabras.slice(0, corte).join(' ')} <em>{palabras.slice(corte).join(' ')}</em></>;
}

/** El texto de los héroes de este archivo. */
function TextoHeroe({ icono: Icono, etiqueta, titulo, talla = '', lead, buscador, acciones, puntos = [], children }) {
  return (
    <div className="tx">
      {etiqueta && <span className="ey">{Icono && <Icono className="i" aria-hidden="true" />}{etiqueta}</span>}
      <h1 className={`h1 ${talla}`.trim()}>{titulo}</h1>
      {lead && <p className="ld">{lead}</p>}
      {buscador && <BuscadorHeroe {...buscador} />}
      {children}
      {acciones && <div className="act">{acciones}</div>}
      {puntos.length > 0 && (
        <ul className="pf">
          {puntos.map(({ icono: P, texto }) => <li key={texto}><P className="i" aria-hidden="true" />{texto}</li>)}
        </ul>
      )}
    </div>
  );
}

/**
 * Héroe con la foto de fondo, para fotos cuya versión de celular se
 * llama «-movil» (las de /img/inicio y algunas de /img/fotos).
 */
export function HeroeFondo({ fondo = 'l', base, ancho = 1920, alto = 815, srcSet, alt, migas, ...texto }) {
  return (
    <section className={`ha in-h cat-fondo ${fondo}${texto.buscador ? ' sr' : ''}`}>
      <picture>
        <source media="(max-width: 900px)" srcSet={`${base}-movil.webp`} width="1000" height="815" />
        <img className="ph" src={`${base}.webp`} srcSet={srcSet} sizes="100vw" width={ancho} height={alto} alt={alt} decoding="async" fetchpriority="high" />
      </picture>
      <div className="wrap"><TextoHeroe {...texto} /></div>
      {migas && <Migas items={migas} />}
    </section>
  );
}

export function HeroeInicio({ foto, ...rest }) {
  const base = `/img/inicio/${foto}`;
  return <HeroeFondo base={base} srcSet={`${base}-1280.webp 1280w, ${base}.webp 1920w`} {...rest} />;
}

/**
 * Héroe a dos columnas con una imagen suelta (la de una escuela, una
 * ruta o una persona), que no tiene versión de 640 px en su carpeta.
 * forma: «retrato» para fotos verticales; «portada», para no recortarla.
 */
export function HeroeImagen({ imagen, alt, ancho = 1200, alto = 800, srcSet, ficha, forma = '', migas, ...texto }) {
  const F = ficha?.icono;
  return (
    <section className={`hb in-h${forma ? ` cat-${forma}` : ''}`}>
      {migas && <Migas items={migas} />}
      <div className="wrap">
        <TextoHeroe {...texto} />
        <div className="bx">
          <img src={imagen} srcSet={srcSet} sizes="(max-width: 900px) 88vw, 580px" width={ancho} height={alto} alt={alt} decoding="async" fetchpriority="high" />
          {ficha && <div className="fl"><F className="i" aria-hidden="true" /><span><small>{ficha.linea}</small><strong>{ficha.destacado}</strong></span></div>}
        </div>
      </div>
    </section>
  );
}

/** Héroe corto sin foto: documentos, avisos y páginas de consulta. */
export function HeroeTexto({ migas, ...texto }) {
  return (
    <section className="cat-ht in-h">
      {migas && <Migas items={migas} />}
      <div className="wrap"><TextoHeroe talla="md" {...texto} /></div>
    </section>
  );
}

export function BotonMas({ onClick, children = 'Mostrar más' }) {
  return (
    <button type="button" className="bt s cat-mas" onClick={onClick}>
      {children}<i aria-hidden="true"><ChevronDown className="i" /></i>
    </button>
  );
}

/** Lo que se ve cuando un filtro o una búsqueda no encuentra nada. */
export function SinResultados({ que, busqueda, onTodo, todo = 'Ver todo', children }) {
  return (
    <div className="no0 cat-vacio">
      <h3>No encontramos {que}{busqueda ? ` con «${busqueda}»` : ' con esos filtros'}</h3>
      <p>Prueba con otra palabra o vuelve a la lista completa.</p>
      <button type="button" className="ul" onClick={onTodo}>{todo}</button>
      {children}
    </div>
  );
}

export function NoCargo({ que, onReintentar }) {
  return (
    <div className="no0 cat-vacio" role="alert">
      <h3>No pudimos cargar {que}</h3>
      <p>Revisa tu conexión e inténtalo de nuevo.</p>
      <button type="button" className="ul" onClick={onReintentar}>Reintentar</button>
    </div>
  );
}

/** Filtro de pestañas con conteo: [{ id, nombre, n }]. */
export function Pestanas({ etiqueta, opciones, activa, onCambio }) {
  return (
    <div className="tb2 cat-tabs" role="group" aria-label={etiqueta}>
      {opciones.map(({ id, nombre, n }) => (
        <button key={id || 'todas'} type="button" className={activa === id ? 'on' : ''} aria-pressed={activa === id} onClick={() => onCambio(id)}>
          {nombre}<em>{n}</em>
        </button>
      ))}
    </div>
  );
}

/** El estado de un área u oferta, con el vocabulario de estados.js. */
export function Estado({ de }) {
  const e = ESTADOS[de];
  return e ? <span className={`cat-est cat-est--${de}`}>{e.etiqueta}</span> : null;
}

/** «3 h» o «45 min», según la duración que declara el curso. */
export const duracion = (min) => {
  if (!min) return null;
  return min < 60 ? `${min} min` : `${Math.round(min / 60)} horas`;
};

/** Los cursos propios publicados, tal como los entrega la API. */
export function useCursos({ activo = true } = {}) {
  const [estado, setEstado] = useState({ cargando: activo, cursos: [], error: false });
  const [vez, setVez] = useState(0);
  useEffect(() => {
    if (!activo) return undefined;
    let vivo = true;
    setEstado((e) => ({ ...e, cargando: true, error: false }));
    // Solo los profesionales: el curso para pacientes vive en /pacientes.
    fetch(apiUrl('/api/cursos-edvanta?limit=400&publico=profesionales'))
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((j) => { if (vivo) setEstado({ cargando: false, cursos: j?.data || [], error: false }); })
      .catch(() => { if (vivo) setEstado({ cargando: false, cursos: [], error: true }); });
    return () => { vivo = false; };
  }, [activo, vez]);
  return { ...estado, recargar: () => setVez((v) => v + 1) };
}

/** Un curso propio. Sin portada publicada se ve el ícono de su escuela. */
export function TarjetaCurso({ curso, etiqueta, nivel: Nivel = 'h3', ...rest }) {
  const Icono = iconoDeEscuela(escuelaDelArea(curso.area));
  const dura = duracion(curso.durationMinutes);
  const srcSet = srcsetDe(curso.coverUrl);
  const [sinFoto, setSinFoto] = useState(!curso.coverUrl);
  return (
    <li className="cd tl cat-cur" {...rest}>
      {!sinFoto
        ? <img src={curso.coverUrl} srcSet={srcSet} sizes={srcSet ? '(max-width: 640px) 90vw, (max-width: 1080px) 45vw, 420px' : undefined} width="1440" height="810" alt="" onError={() => setSinFoto(true)} loading="lazy" decoding="async" />
        : <span className="cat-sin" aria-hidden="true"><Icono className="i" /></span>}
      <div>
        {etiqueta && <span className="lb">{etiqueta}</span>}
        <Nivel><Link to={curso.to} className="cat-todo">{tituloCorto(curso.title)}</Link></Nivel>
        <ul className="mt">
          {dura && <li><Clock className="i" aria-hidden="true" />{dura}</li>}
          {curso.lessons > 0 && <li><BookOpen className="i" aria-hidden="true" />{cuantos(curso.lessons, 'clase', 'clases')}</li>}
        </ul>
        <span className="lk" aria-hidden="true">Ver el curso<ArrowRight className="i" /></span>
      </div>
    </li>
  );
}

/** Espacio de las tarjetas mientras llega la lista. */
export function CargandoTarjetas({ n = 6, texto = 'Cargando los cursos' }) {
  return (
    <div role="status">
      <span className="cat-oculto">{texto}</span>
      <div className="cat-gr" aria-hidden="true">
        {Array.from({ length: n }, (_, i) => <div key={i} className="cat-esp"><i /><b /><b /></div>)}
      </div>
    </div>
  );
}

/** Un desplegable con su nombre encima. opciones: [[valor, texto]]. */
export function Lista({ etiqueta, valor, onCambio, todas, opciones }) {
  const id = useId();
  return (
    <div className="cat-campo">
      <label htmlFor={id}>{etiqueta}</label>
      <select id={id} value={valor} onChange={(e) => onCambio(e.target.value)}>
        <option value="">{todas}</option>
        {opciones.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    </div>
  );
}

/** Las áreas de una escuela, cada una con su estado real. */
export function ListaAreas({ areas }) {
  return (
    <ul className="cat-areas">
      {areas.map((a) => {
        // El producto lleva su dirección pública (/curso-de-…) en `to`.
        const destino = a.producto ? (productoPorSlug(a.producto)?.to || a.to) : a.to;
        const dentro = (
          <>
            <span><b>{a.nombre}</b>{a.nota && <em>{a.nota}</em>}</span>
            <Estado de={a.estado} />
            {destino && <Flecha />}
          </>
        );
        return <li key={a.nombre}>{destino ? <Link to={destino}>{dentro}</Link> : <div>{dentro}</div>}</li>;
      })}
    </ul>
  );
}

/** Lista con chulitos (fuera de .pg o dentro, da igual). */
export function Puntos({ items, dos = false }) {
  return (
    <ul className={`in-lista${dos ? ' in-lista--dos' : ''}`}>
      {items.map((t) => <li key={t}><Check aria-hidden="true" /><span>{t}</span></li>)}
    </ul>
  );
}

/** Página de detalle mientras carga. */
export function CargandoPagina({ texto }) {
  return (
    <div className="in-sec" role="status">
      <div className="in-wrap">
        <span className="cat-oculto">{texto}</span>
        <div className="cat-esp cat-esp--pagina" aria-hidden="true"><b /><b /><b /></div>
      </div>
    </div>
  );
}

/** Página de detalle que no existe o no se pudo cargar. */
export function NoAbre({ titulo, detalle, onReintentar, volver, volverTexto }) {
  return (
    <div className="pg">
      <section className="cat-ht">
        <div className="wrap">
          <div className="tx">
            <h1 className="h1 md">{titulo}</h1>
            <p className="ld" role="alert">{detalle}</p>
            <div className="act">
              <button type="button" className="bt p" onClick={onReintentar}>Reintentar<i aria-hidden="true"><ArrowRight className="i" /></i></button>
              <Link to={volver} className="bt s">{volverTexto}<i aria-hidden="true"><ArrowRight className="i" /></i></Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const PLATAFORMAS = { edutin: 'Edutin', coursera: 'Coursera', udemy: 'Udemy', edvanta: 'Edvanta' };

/** Un curso relacionado, en una fila que abre su ficha. Va dentro de .pg. */
export function FilaCurso({ curso }) {
  const [sinFoto, setSinFoto] = useState(!curso.image_url);
  const plataforma = PLATAFORMAS[curso.provider] || curso.provider;
  return (
    <Link to={rutaDeCurso(curso)} className="cat-paso-cur">
      {sinFoto
        ? <span className="ci"><BookOpenCheck className="i" aria-hidden="true" /></span>
        : <img src={curso.image_url} alt="" width="640" height="360" loading="lazy" decoding="async" onError={() => setSinFoto(true)} />}
      <span><small>Curso de {plataforma}{curso.duration && `, ${curso.duration}`}</small><b>{curso.title}</b></span>
      <Flecha />
    </Link>
  );
}

/** Lista de documentos hermanos, al lado de un texto largo. */
export function MenuDocumentos({ titulo, items, actual }) {
  return (
    <nav aria-label={titulo} className="cat-menu">
      <p>{titulo}</p>
      <ul>
        {items.map(({ to, label }) => (
          <li key={to}><Link to={to} aria-current={to === actual ? 'page' : undefined}>{label}</Link></li>
        ))}
      </ul>
    </nav>
  );
}

/** Un proceso numerado, en línea. Cada paso: { titulo, texto, sale }. Va dentro de .pg. */
export function Pasos({ id, titulo, desc, pasos, pie }) {
  return (
    <section className={`s2 pt${pasos.length > 4 ? ' in-cinco' : ''}`} id={id} style={{ '--n': pasos.length }}>
      <div className="wrap">
        <div className="s2h"><h2>{titulo}</h2>{desc && <p>{desc}</p>}</div>
        <ol>
          {pasos.map((p, i) => (
            <li key={p.titulo}>
              <div>
                <i aria-hidden="true">{i + 1}</i>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
                {p.sale && <span className="in-sale">Entrega: {p.sale}</span>}
              </div>
            </li>
          ))}
        </ol>
        {pie && <p className="in-pie">{pie}</p>}
      </div>
    </section>
  );
}

/** Preguntas frecuentes, con el título al lado. Va fuera de .pg. */
export function Preguntas({ titulo, desc, items, children }) {
  return (
    <section className="in-sec">
      <div className="in-wrap in-dcol">
        <div><Titulo desc={desc}>{titulo}</Titulo>{children}</div>
        <div className="in-faq"><Faq items={items} /></div>
      </div>
    </section>
  );
}

/** Texto a la izquierda y formulario a la derecha. Va fuera de .pg. */
export function Solicitud({ id = 'solicitar-propuesta', titulo, desc, nota, caja, cajaDesc, formulario, children }) {
  return (
    <section id={id} className="in-sec in-sec--teal">
      <div className="in-wrap in-dcol">
        <div>
          <Titulo desc={desc}>{titulo}</Titulo>
          {nota && <p className="in-nota cat-nota0">{nota}</p>}
          {children}
        </div>
        <CajaFormulario nivel="h3" titulo={caja} desc={cajaDesc}>{formulario}</CajaFormulario>
      </div>
    </section>
  );
}

/** Enlaces con texto, en dos columnas. Cada uno: { to, icono, titulo, desc }. Va dentro de .pg. */
export function Enlaces({ id, titulo, desc, items, boton, tono = '' }) {
  return (
    <section className={`s2 dr7 cat-enl ${tono}`.trim()} id={id}>
      <div className="wrap">
        <div className="s2h"><h2>{titulo}</h2>{desc && <p>{desc}</p>}{boton}</div>
        <ul>
          {items.map(({ to, icono: Icono, titulo: t, desc: d }) => (
            <li key={to}>
              <Link to={to}>
                <span className="ci"><Icono className="i" aria-hidden="true" /></span>
                <b>{t}</b>
                <em>{d}</em>
                <Flecha />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
