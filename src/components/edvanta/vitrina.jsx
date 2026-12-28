/**
 * ============================================================
 *  vitrina.jsx — Rutas y competencias como páginas de venta
 *
 *   HeroeDeVitrina    héroe oscuro con el arco del logo y el curso
 *                     recomendado, con «Estudiar gratis» a la mano.
 *   Vitrina           cursos nuevos, todos los cursos por clasificación,
 *                     guías nuevas, todas las guías y servicios. Cada
 *                     fila se desliza.
 *   CierreDeVitrina   la última invitación: el curso recomendado.
 *   useVitrina        los cursos de la página, ya ordenados.
 *
 *  «Estudiar gratis» inscribe en la primera unidad, que es gratis en
 *  todos los cursos de Edvanta; «Comprar con certificado» deja el curso
 *  en el carrito, donde se ve el precio. Un curso de Edutin lo dice y
 *  lleva a su ficha. Qué va en cada página: data/edvanta/vitrinaDeRutas.js.
 * ============================================================
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, Award, BookOpen, Clock, MonitorPlay, Pause, Play, ShoppingCart, Sparkles,
} from 'lucide-react';
import {
  CLASIFICACIONES, catalogoDeCursos, cursosDeVitrina, cursosNuevos, enlaceDeCompra, enlaceGratis, nombreDeClasificacion, vitrinaDe,
} from '../../data/edvanta/vitrinaDeRutas';
import { formatoPrecio } from '../../data/edvanta/productos';
import { srcsetDe } from '../../data/imagenesResponsivas';
import { trackEvent } from '../../utils/analytics';
import { enlaceWhatsApp } from './embudo';
import { Boton, Migas } from './instituciones';
import LogoWhatsApp from './LogoWhatsApp';
import { CargandoTarjetas, cuantos, duracion, useCursos } from './piezasCatalogo';
import '../../styles/edvanta-vitrina.css';

const medir = (fila, datos) => () => trackEvent('catalogo_click', { fila, ...datos });

/** Los cursos de una ruta o competencia. `direcciones`: lo que relacionó la API. */
export function useVitrina(tipo, slug, direcciones = []) {
  const { cargando, cursos: deLaApi, error, recargar } = useCursos();
  const llave = direcciones.join('|');
  const tema = useMemo(() => vitrinaDe(tipo, slug, llave ? llave.split('|') : []), [tipo, slug, llave]);
  return useMemo(() => {
    const catalogo = catalogoDeCursos(deLaApi);
    const cursos = cursosDeVitrina(catalogo, tema.cursos);
    // Solo un curso propio puede ser el recomendado: es el que se vende aquí.
    const recomendado = cursos.find((c) => c.origen === 'edvanta') || null;
    return { tema, catalogo, cursos, recomendado, cargando, error, recargar };
  }, [deLaApi, tema, cargando, error, recargar]);
}

/* ── Carrusel ──────────────────────────────────────────────── */

const TANDA = 12;
const quieto = () => typeof window.matchMedia !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Una fila que se desliza con el dedo, la rueda, el teclado o las flechas.
 * Pinta por tandas: con todo el catálogo no crea cien tarjetas de una vez.
 * `solo` la hace avanzar por su cuenta; se detiene al tocarla y con pausa.
 */
export function Carrusel({ nombre, items, render, forma = 'curso', solo = false }) {
  const pista = useRef(null);
  const [puede, setPuede] = useState({ atras: false, adelante: false });
  const [cuantas, setCuantas] = useState(TANDA);
  const [avance, setAvance] = useState(0);
  const [pausa, setPausa] = useState(false);
  const [encima, setEncima] = useState(false);
  const total = items.length;

  const revisar = useCallback(() => {
    const el = pista.current;
    if (!el) return;
    const resto = el.scrollWidth - el.clientWidth - el.scrollLeft;
    const atras = el.scrollLeft > 4;
    setCuantas((n) => (n < total && resto < el.clientWidth * 1.5 ? Math.min(total, n + TANDA) : n));
    setPuede((p) => (p.atras === atras && p.adelante === resto > 4 ? p : { atras, adelante: resto > 4 }));
    const ficha = el.firstElementChild?.offsetWidth || 1;
    const salto = ficha + (parseFloat(getComputedStyle(el).columnGap) || 0);
    setAvance(total ? Math.min(1, (el.scrollLeft + el.clientWidth) / (salto * total)) : 0);
  }, [total]);

  // Otra clasificación: desde el principio.
  useEffect(() => {
    if (pista.current) pista.current.scrollLeft = 0;
    setCuantas(TANDA);
  }, [items]);

  useEffect(() => {
    const el = pista.current;
    if (!el || typeof ResizeObserver !== 'function') { revisar(); return undefined; }
    const ro = new ResizeObserver(revisar);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    return () => ro.disconnect();
  }, [revisar, items, cuantas]);

  const mover = (dir) => {
    const el = pista.current;
    el?.scrollBy({ left: dir * el.clientWidth * 0.86, behavior: quieto() ? 'auto' : 'smooth' });
  };

  const seMueve = solo && !pausa && !encima;
  useEffect(() => {
    if (!seMueve || quieto()) return undefined;
    const t = setInterval(() => {
      const el = pista.current;
      if (!el || document.hidden) return;
      const { top, bottom } = el.getBoundingClientRect();
      if (bottom < 0 || top > window.innerHeight) return;
      const paso = (el.children[1]?.offsetLeft || 0) - (el.children[0]?.offsetLeft || 0);
      const alFinal = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
      if (alFinal) el.scrollTo({ left: 0, behavior: 'smooth' });
      else el.scrollBy({ left: paso, behavior: 'smooth' });
    }, 4200);
    return () => clearInterval(t);
  }, [seMueve]);

  if (!total) return null;
  const detener = () => setEncima(true);
  const seguir = () => setEncima(false);
  return (
    <div className="vt-car" onMouseEnter={detener} onMouseLeave={seguir} onFocus={detener} onBlur={seguir} onTouchStart={() => setPausa(true)}>
      <ul ref={pista} className={`vt-pista vt-${forma}`} onScroll={revisar} aria-label={nombre}>
        {items.slice(0, cuantas).map((item) => <li key={item.id}>{render(item)}</li>)}
      </ul>
      <div className="vt-mando">
        <span className="vt-linea" aria-hidden="true"><i style={{ transform: `scaleX(${avance})` }} /></span>
        {solo && (
          <button type="button" onClick={() => setPausa((p) => !p)} aria-label={pausa ? `Reanudar el movimiento: ${nombre}` : `Pausar el movimiento: ${nombre}`}>
            {pausa ? <Play className="i" aria-hidden="true" /> : <Pause className="i" aria-hidden="true" />}
          </button>
        )}
        <button type="button" onClick={() => mover(-1)} disabled={!puede.atras} aria-label={`Ver anteriores: ${nombre}`}><ArrowLeft className="i" aria-hidden="true" /></button>
        <button type="button" onClick={() => mover(1)} disabled={!puede.adelante} aria-label={`Ver más: ${nombre}`}><ArrowRight className="i" aria-hidden="true" /></button>
      </div>
    </div>
  );
}

/* ── Tarjetas ──────────────────────────────────────────────── */

function FotoDeCurso({ curso, sizes = '(max-width: 640px) 82vw, (max-width: 1080px) 44vw, 410px', ...rest }) {
  const [src, setSrc] = useState(curso.portada);
  const srcSet = srcsetDe(src);
  return (
    <img
      src={src} srcSet={srcSet} sizes={srcSet ? sizes : undefined} width="1440" height="810" alt="" loading="lazy" decoding="async"
      onError={() => { if (curso.respaldo && src !== curso.respaldo) setSrc(curso.respaldo); }}
      {...rest}
    />
  );
}

function TarjetaDeCurso({ curso, fila }) {
  const compra = enlaceDeCompra(curso);
  const dura = duracion(curso.minutos);
  const clasificacion = nombreDeClasificacion(curso.area);
  return (
    <article className="vt-tar">
      <Link to={curso.to} className="vt-foto" tabIndex={-1} aria-hidden="true" onClick={medir(fila, { curso: curso.id })}><FotoDeCurso curso={curso} /></Link>
      <div>
        {clasificacion && <small>{clasificacion}</small>}
        <h3><Link to={curso.to} onClick={medir(fila, { curso: curso.id })}>{curso.titulo}</Link></h3>
        <ul className="mt">
          {dura && <li><Clock className="i" aria-hidden="true" />{dura}</li>}
          {curso.clases > 0 && <li><BookOpen className="i" aria-hidden="true" />{cuantos(curso.clases, 'clase', 'clases')}</li>}
          {curso.origen === 'edutin' && <li><MonitorPlay className="i" aria-hidden="true" />Curso en Edutin</li>}
        </ul>
        <div className="vt-bot">
          <Link className="vt-b vt-b--p" to={enlaceGratis(curso)} aria-label={`Estudiar gratis: ${curso.titulo}`} onClick={medir(fila, { curso: curso.id, accion: 'gratis' })}>Estudiar gratis</Link>
          {compra && (
            <Link className="vt-b" to={compra} aria-label={`Comprar con certificado: ${curso.titulo}`} onClick={medir(fila, { curso: curso.id, accion: 'comprar' })}>
              <ShoppingCart className="i" aria-hidden="true" />Comprar
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

function TarjetaDeGuia({ guia, fila }) {
  return (
    <Link className="vt-lib" to={guia.to} onClick={medir(fila, { guia: guia.id })}>
      <span><img src={guia.portada} width="400" height="600" alt="" loading="lazy" decoding="async" /></span>
      <small>{guia.sello}</small>
      <b>{guia.titulo}</b>
      {guia.precio > 0 && <em>{formatoPrecio(guia.precio)}</em>}
      <strong>{guia.accion}<ArrowRight className="i" aria-hidden="true" /></strong>
    </Link>
  );
}

function TarjetaDeServicio({ servicio }) {
  return (
    <Link className="vt-ser" to={servicio.to} onClick={medir('ruta-servicios', { servicio: servicio.id })}>
      {/* Las portadas de ruta traen un título pintado: se muestra solo a la persona. */}
      <span className="vt-foto"><img className={servicio.imagen.startsWith('/img/rutas/') ? 'vt-persona' : undefined} src={servicio.imagen} srcSet={srcsetDe(servicio.imagen)} sizes={srcsetDe(servicio.imagen) ? '800px' : undefined} width="800" height="533" alt="" loading="lazy" decoding="async" /></span>
      <div>
        <small>{servicio.sello}</small>
        <h3>{servicio.titulo}</h3>
        <p>{servicio.texto}</p>
        <strong>Pedir propuesta<ArrowRight className="i" aria-hidden="true" /></strong>
      </div>
    </Link>
  );
}

/* ── Filas con clasificación ───────────────────────────────── */

function Filtros({ etiqueta, opciones, activa, onCambio }) {
  return (
    <div className="vt-fil" role="group" aria-label={etiqueta}>
      {opciones.map((o) => (
        <button key={o.id} type="button" aria-pressed={activa === o.id} onClick={() => onCambio(o.id)}>{o.nombre}<em>{o.n}</em></button>
      ))}
    </div>
  );
}

function FilaClasificada({ id, titulo, desc, todo, etiqueta, propias, items, clases, campo, nombrePropias, render, forma }) {
  const [activa, setActiva] = useState('ruta');
  const opciones = useMemo(() => [
    { id: 'ruta', nombre: nombrePropias, n: propias.length },
    { id: 'todos', nombre: 'Todo el catálogo', n: items.length },
    ...clases.map((k) => ({ ...k, n: items.filter((x) => x[campo] === k.id).length })),
  ].filter((o) => o.n > 0), [propias, items, clases, campo, nombrePropias]);
  const lista = useMemo(() => {
    if (activa === 'ruta') return propias;
    return activa === 'todos' ? items : items.filter((x) => x[campo] === activa);
  }, [activa, propias, items, campo]);
  const elegir = (k) => { setActiva(k); trackEvent('catalogo_filtro', { fila: id, area: k }); };
  return (
    <section className="vt-sec" id={id} data-sin-revelado="">
      <div className="wrap">
        <div className="vt-cab"><div><h2>{titulo}</h2><p>{desc}</p></div>{todo}</div>
        <Filtros etiqueta={etiqueta} opciones={opciones} activa={activa} onCambio={elegir} />
        <p className="cat-oculto" role="status">{`${lista.length} en ${opciones.find((o) => o.id === activa)?.nombre || titulo}`}</p>
        <Carrusel nombre={titulo} items={lista} forma={forma} render={render} />
      </div>
    </section>
  );
}

const verMas = (to, texto) => <Link className="lk" to={to}>{texto}<ArrowRight className="i" aria-hidden="true" /></Link>;

/** Las guías y los servicios se piden cuando la página ya está pintada. */
function useGuiasYServicios(tema) {
  const [datos, setDatos] = useState(null);
  useEffect(() => {
    let vivo = true;
    import('../../data/edvanta/vitrinaGuiasYServicios')
      .then((m) => { if (vivo) setDatos({ guias: m.guiasDeVitrina(tema), servicios: m.serviciosDeVitrina(tema), tipos: m.TIPOS_DE_GUIA }); })
      .catch(() => {});
    return () => { vivo = false; };
  }, [tema]);
  return datos;
}

/**
 * Cursos, guías y servicios de la página.
 * `que`: «ruta» o «competencia», para los textos.
 */
export function Vitrina({ vitrina, nombre, que = 'ruta' }) {
  const { tema, catalogo, cursos, cargando, error, recargar } = vitrina;
  const nuevos = useMemo(() => cursosNuevos(cursos), [cursos]);
  const datos = useGuiasYServicios(tema);
  const propia = `Para esta ${que}`;

  return (
    <>
      <section className="vt-sec vt-sec--nue" id="cursos" data-sin-revelado="">
        <div className="wrap">
          <div className="vt-cab"><div><h2>Cursos nuevos</h2><p>Lo más reciente de Edvanta para esta {que}. La primera unidad de cada curso es gratis.</p></div></div>
          {cargando && <CargandoTarjetas n={3} />}
          {error && (
            <div className="no0 cat-vacio" role="alert">
              <p>No pudimos cargar los cursos de Edvanta. Revisa tu conexión.</p>
              <button type="button" onClick={recargar}>Reintentar</button>
            </div>
          )}
          {!cargando && <Carrusel nombre="Cursos nuevos" items={nuevos} solo render={(c) => <TarjetaDeCurso curso={c} fila="ruta-cursos-nuevos" />} />}
        </div>
      </section>

      {!cargando && (
        <FilaClasificada
          id="todos-los-cursos"
          titulo="Todos los cursos"
          desc="Desliza para recorrer el catálogo o elige una clasificación."
          todo={verMas('/cursos', 'Buscar en el catálogo')}
          etiqueta="Clasificar los cursos"
          propias={cursos}
          items={catalogo}
          clases={CLASIFICACIONES}
          campo="area"
          nombrePropias={propia}
          render={(c) => <TarjetaDeCurso curso={c} fila="ruta-cursos" />}
        />
      )}

      {datos?.guias.nuevas.length > 0 && (
        <section className="vt-sec vt-sec--gui" id="guias" data-sin-revelado="">
          <div className="wrap">
            <div className="vt-cab"><div><h2>Guías nuevas</h2><p>Ebooks para estudiar, repasar y tener a la mano en el trabajo.</p></div>{verMas('/ebooks', 'Ver los ebooks')}</div>
            <Carrusel nombre="Guías nuevas" items={datos.guias.nuevas} forma="libro" solo render={(g) => <TarjetaDeGuia guia={g} fila="ruta-guias-nuevas" />} />
          </div>
        </section>
      )}

      {datos && (
        <FilaClasificada
          id="todas-las-guias"
          titulo="Todas las guías"
          desc="Ebooks, guías digitales y kits editables para profesionales y estudiantes."
          todo={verMas('/guias', 'Ver las guías y los kits')}
          etiqueta="Clasificar las guías"
          propias={datos.guias.ruta}
          items={datos.guias.todas}
          clases={datos.tipos}
          campo="tipo"
          nombrePropias={propia}
          forma="libro"
          render={(g) => <TarjetaDeGuia guia={g} fila="ruta-guias" />}
        />
      )}

      {datos && (
        <section className="vt-sec vt-sec--ser" id="servicios" data-sin-revelado="">
          <div className="wrap">
            <div className="vt-con">
              <div>
                <h2>Consultoría y servicios para tu empresa</h2>
                <p>Cuéntanos qué necesitas resolver: {tema.consultoria}. Acordamos por escrito el alcance y el valor antes de empezar.</p>
              </div>
              <a
                className="vt-wa"
                href={enlaceWhatsApp(`Hola, equipo Edvanta. Vi la página de ${nombre} y quiero una propuesta de consultoría para mi empresa.`)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { origen: 'ruta-consultoria', ruta: window.location.pathname })}
              >
                <LogoWhatsApp />Pedir consultoría
              </a>
            </div>
            <Carrusel nombre="Servicios" items={datos.servicios} forma="servicio" render={(s) => <TarjetaDeServicio servicio={s} />} />
          </div>
        </section>
      )}
    </>
  );
}

/* ── Héroe y cierre ────────────────────────────────────────── */

/** Los dos botones del curso recomendado. */
function AccionesDeVenta({ curso, origen }) {
  return (
    <>
      <Boton tono="w" to={enlaceGratis(curso)} aria-label={`Estudiar gratis: ${curso.titulo}`} onClick={medir(origen, { curso: curso.id, accion: 'gratis' })}>Estudiar gratis</Boton>
      <Link className="vt-b vt-b--c" to={enlaceDeCompra(curso)} onClick={medir(origen, { curso: curso.id, accion: 'comprar' })}>
        <ShoppingCart className="i" aria-hidden="true" />Comprar con certificado
      </Link>
    </>
  );
}

/**
 * `foto`: { src, srcSet, alt, ancho, alto, deRuta }. Las portadas de ruta
 * traen el título pintado a la izquierda: `deRuta` muestra solo la persona.
 */
export function HeroeDeVitrina({ migas, etiqueta, titulo, lead, foto, vitrina, enlaces = [] }) {
  const { recomendado, cursos, cargando } = vitrina;
  return (
    <section className="vt-h in-h">
      <Migas items={migas} />
      <div className="wrap">
        <div className="tx">
          {etiqueta && <p className="vt-eti">{etiqueta}</p>}
          <h1 className="h1 md">{titulo}</h1>
          <p className="ld">{lead}</p>
          <div className="act">
            {recomendado ? <AccionesDeVenta curso={recomendado} origen="ruta-heroe" /> : <Boton tono="w" href="#cursos">Estudiar gratis</Boton>}
          </div>
          <ul className="vt-dat">
            <li><Sparkles className="i" aria-hidden="true" />Primera unidad gratis</li>
            <li><Award className="i" aria-hidden="true" />Certificado verificable en el curso completo</li>
            {!cargando && cursos.length > 0 && <li><BookOpen className="i" aria-hidden="true" />{cuantos(cursos.length, 'curso relacionado', 'cursos relacionados')}</li>}
          </ul>
        </div>
        <div className="vt-arco">
          <span aria-hidden="true" />
          <div className="vt-marco">
            <img className={foto.deRuta ? 'vt-persona' : undefined} src={foto.src} srcSet={foto.srcSet} sizes={foto.deRuta ? '(max-width: 900px) 200vw, 960px' : '(max-width: 900px) 80vw, 460px'} width={foto.ancho} height={foto.alto} alt={foto.alt} decoding="async" fetchpriority="high" />
          </div>
          {recomendado && (
            <Link className="vt-rec" to={recomendado.to} onClick={medir('ruta-heroe', { curso: recomendado.id, accion: 'ficha' })}>
              <FotoDeCurso curso={recomendado} sizes="128px" loading="eager" />
              <span><small>Empieza con</small><b>{recomendado.titulo}</b></span>
            </Link>
          )}
        </div>
      </div>
      <nav className="vt-sal" aria-label="En esta página">
        <div className="wrap">
          {[['#cursos', 'Cursos nuevos'], ['#todos-los-cursos', 'Todos los cursos'], ['#guias', 'Guías'], ['#servicios', 'Servicios'], ...enlaces].map(([href, texto]) => <a key={href} href={href}>{texto}</a>)}
        </div>
      </nav>
    </section>
  );
}

export function CierreDeVitrina({ vitrina }) {
  const curso = vitrina.recomendado;
  if (!curso) return null;
  return (
    <section className="vt-cie">
      <div className="wrap">
        <Link to={curso.to} tabIndex={-1} aria-hidden="true"><FotoDeCurso curso={curso} sizes="(max-width: 900px) 90vw, 560px" /></Link>
        <div>
          <h2>Tu primer paso: {curso.titulo}</h2>
          <p>Entra hoy a la primera unidad sin pagar. Si el curso es para ti, sigue con el curso completo y obtén tu certificado al terminarlo.</p>
          <div className="act"><AccionesDeVenta curso={curso} origen="ruta-cierre" /></div>
        </div>
      </div>
    </section>
  );
}
